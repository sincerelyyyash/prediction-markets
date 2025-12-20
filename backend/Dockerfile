# Multi-stage build for Rust prediction market services
# Using nightly for edition 2024 support
FROM rustlang/rust:nightly-slim AS builder

# Install required dependencies
RUN apt-get update && apt-get install -y \
    pkg-config \
    libssl-dev \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy the entire workspace
COPY Cargo.toml Cargo.lock ./
COPY packages/ ./packages/
COPY services/ ./services/

# Check if .sqlx exists
RUN if [ ! -d "services/db_worker/.sqlx" ]; then \
        echo ""; \
        echo "========================================="; \
        echo "ERROR: .sqlx directory not found!"; \
        echo "========================================="; \
        echo ""; \
        echo "Generate it first by running:"; \
        echo "  docker-compose up -d postgres redis"; \
        echo "  docker-compose run --rm sqlx-prepare"; \
        echo "  docker-compose up --build"; \
        echo ""; \
        exit 1; \
    else \
        echo "✓ .sqlx directory found, using offline mode"; \
    fi

# Set SQLX_OFFLINE to true for building
ENV SQLX_OFFLINE=true

# Build all services in release mode
RUN cargo build --release

# Runtime stage - create separate images for each service
FROM debian:bookworm-slim AS runtime

# Install runtime dependencies
RUN apt-get update && apt-get install -y \
    ca-certificates \
    libssl3 \
    curl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy built binaries from builder
COPY --from=builder /app/target/release/prediction-market /app/server
COPY --from=builder /app/target/release/engine /app/engine
COPY --from=builder /app/target/release/db_worker /app/db_worker

# Server image
FROM runtime AS server
ENV RUST_LOG=info
EXPOSE 8000
CMD ["/app/server"]

# Engine image
FROM runtime AS engine
ENV RUST_LOG=info
CMD ["/app/engine"]

# DB Worker image
FROM runtime AS db-worker
ENV RUST_LOG=info
ENV SQLX_OFFLINE=true
CMD ["/app/db_worker"]
