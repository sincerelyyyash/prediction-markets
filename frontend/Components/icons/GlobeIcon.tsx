interface GlobeIconProps {
    className?: string;
    size?: number;
}

export default function GlobeIcon({ className, size = 20 }: GlobeIconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
            <path
                d="M2 12H22M12 2C14.5 4.5 16 8 16 12C16 16 14.5 19.5 12 22C9.5 19.5 8 16 8 12C8 8 9.5 4.5 12 2Z"
                stroke="currentColor"
                strokeWidth="1.5"
            />
        </svg>
    );
}
