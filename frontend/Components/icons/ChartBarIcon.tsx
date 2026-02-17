interface ChartBarIconProps {
    className?: string;
    size?: number;
}

export default function ChartBarIcon({ className, size = 20 }: ChartBarIconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <rect x="3" y="12" width="4" height="9" rx="1" fill="currentColor" opacity="0.5" />
            <rect x="10" y="6" width="4" height="15" rx="1" fill="currentColor" opacity="0.75" />
            <rect x="17" y="3" width="4" height="18" rx="1" fill="currentColor" />
        </svg>
    );
}
