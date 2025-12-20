use crate::store::orderbook::Orderbook;
use crate::types::market_types::MarketMeta;
use fred::prelude::*;
use log::{info, warn};
use redis_client::{RedisManager, RedisRequest};
use serde_json::{json, Value};
use std::collections::HashMap;
use uuid::Uuid;

const DB_READ_REQUESTS_STREAM: &str = "db_read_requests";
const DB_READ_RESPONSES_STREAM: &str = "db_read_responses";

pub async fn sync_markets_from_db(orderbook: &Orderbook) -> Result<(), String> {
    info!("Starting market sync from database...");

    let redis_manager =
        RedisManager::global().ok_or_else(|| "Redis manager not initialized".to_string())?;

    let request_id = Uuid::new_v4().to_string();
    let request = RedisRequest::new(
        "db_worker",
        "get_all_markets_for_sync",
        "Get all markets for engine sync",
        json!({}),
    );

    let request_json = serde_json::to_string(&request)
        .map_err(|e| format!("Failed to serialize request: {}", e))?;

    redis_manager
        .stream_add(
            DB_READ_REQUESTS_STREAM,
            &[("request_id", &request_id), ("data", &request_json)],
        )
        .await
        .map_err(|e| format!("Failed to send request: {}", e))?;

    info!("Sent market sync request, waiting for response...");

    let response = wait_for_response(&redis_manager, &request_id, 30).await?;

    if response.status_code >= 400 {
        return Err(format!("DB worker returned error: {}", response.message));
    }

    let events = response
        .data
        .get("events")
        .and_then(|v| v.as_array())
        .ok_or_else(|| "Invalid response: missing events array".to_string())?;

    let mut total_markets = 0;
    let mut failed_events = Vec::new();

    for event_value in events {
        let event_id = event_value
            .get("event_id")
            .and_then(|v| v.as_u64())
            .unwrap_or(0);

        let outcomes_array = event_value
            .get("outcomes")
            .and_then(|v| v.as_array())
            .map(|arr| arr.to_vec())
            .unwrap_or_default();

        let metas: Vec<MarketMeta> = outcomes_array
            .iter()
            .filter_map(|o| {
                let outcome_id = o.get("outcome_id")?.as_u64()?;
                let yes_market_id = o.get("yes_market_id")?.as_u64()?;
                let no_market_id = o.get("no_market_id")?.as_u64()?;
                Some(MarketMeta {
                    event_id,
                    outcome_id,
                    yes_market_id,
                    no_market_id,
                })
            })
            .collect();

        if metas.is_empty() {
            continue;
        }

        let market_count = metas.len();
        match orderbook.init_markets(metas).await {
            Ok(_) => {
                total_markets += market_count;
            }
            Err(e) => {
                warn!("Failed to init markets for event {}: {}", event_id, e);
                failed_events.push(event_id);
            }
        }
    }

    if failed_events.is_empty() {
        info!("Market sync complete: {} markets initialized", total_markets);
    } else {
        warn!(
            "Market sync complete: {} markets initialized, {} events failed",
            total_markets,
            failed_events.len()
        );
    }

    Ok(())
}

async fn wait_for_response(
    redis_manager: &RedisManager,
    request_id: &str,
    timeout_secs: u64,
) -> Result<redis_client::RedisResponse<Value>, String> {
    let client = redis_manager.client();
    let start = std::time::Instant::now();
    let timeout = std::time::Duration::from_secs(timeout_secs);
    let mut last_id = "0".to_string();

    loop {
        if start.elapsed() > timeout {
            return Err("Timeout waiting for response".to_string());
        }

        let raw_result: RedisValue = client
            .xread::<RedisValue, _, _>(
                Some(10),
                Some(1000),
                vec![DB_READ_RESPONSES_STREAM],
                vec![last_id.as_str()],
            )
            .await
            .map_err(|e| format!("Failed to read response stream: {}", e))?;

        if let RedisValue::Array(streams_array) = raw_result {
            for stream_entry in streams_array {
                if let RedisValue::Array(stream_data) = stream_entry {
                    if stream_data.len() >= 2 {
                        if let RedisValue::Array(messages) = &stream_data[1] {
                            for message in messages {
                                if let RedisValue::Array(msg_data) = message {
                                    if msg_data.len() >= 2 {
                                        let msg_id = msg_data[0]
                                            .as_str()
                                            .map(|s| s.to_string())
                                            .unwrap_or_default();

                                        if !msg_id.is_empty() && msg_id > last_id {
                                            last_id = msg_id.clone();
                                        }

                                        if let RedisValue::Array(fields_array) = &msg_data[1] {
                                            let mut fields: HashMap<String, String> =
                                                HashMap::new();
                                            for i in (0..fields_array.len()).step_by(2) {
                                                if i + 1 < fields_array.len() {
                                                    let key = fields_array[i]
                                                        .as_str()
                                                        .map(|s| s.to_string())
                                                        .unwrap_or_default();
                                                    let value = fields_array[i + 1]
                                                        .as_str()
                                                        .map(|s| s.to_string())
                                                        .unwrap_or_default();
                                                    fields.insert(key, value);
                                                }
                                            }

                                            if let Some(resp_request_id) = fields.get("request_id")
                                            {
                                                if resp_request_id == request_id {
                                                    if let Some(data_str) = fields.get("data") {
                                                        let response: redis_client::RedisResponse<
                                                            Value,
                                                        > = serde_json::from_str(data_str)
                                                            .map_err(|e| {
                                                                format!(
                                                                    "Failed to parse response: {}",
                                                                    e
                                                                )
                                                            })?;
                                                        return Ok(response);
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        tokio::time::sleep(tokio::time::Duration::from_millis(100)).await;
    }
}




