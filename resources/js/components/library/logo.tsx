export default function Logo({ size = 40 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Library Log logo">
            <rect width="48" height="48" rx="11" fill="#4aa37a" />
            <path d="M9 14.5c6-1.6 11 .2 15 3.5v20c-4-3-9-4.6-15-3.2z" fill="#10201b" />
            <path d="M39 14.5c-6-1.6-11 .2-15 3.5v20c4-3 9-4.6 15-3.2z" fill="#e6e1d0" />
            <path d="M24 18v20" stroke="#c9a24d" strokeWidth="1.5" />
        </svg>
    );
}
