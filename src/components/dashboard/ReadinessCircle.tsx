
interface ReadinessCircleProps {
    score: number;
    size?: number;
    strokeWidth?: number;
}

const ReadinessCircle = ({ score, size = 180, strokeWidth = 12 }: ReadinessCircleProps) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div
            className="readiness-circle-container"
            style={{
                display: 'grid',
                placeItems: 'center',
                position: 'relative',
                width: size,
                height: size,
                margin: '0 auto'
            }}
        >
            {/* SVG Layer */}
            <div style={{ gridArea: '1/1', width: size, height: size }}>
                <svg
                    className="transform -rotate-90"
                    width={size}
                    height={size}
                    style={{ display: 'block' }}
                >
                    {/* Background Circle */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="#f1f5f9" // indigo-50 approx
                        strokeWidth={strokeWidth}
                        fill="transparent"
                    />
                    {/* Progress Circle */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="#4f46e5" // indigo-600
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference}
                        style={{
                            strokeDashoffset: offset,
                            transition: 'stroke-dashoffset 1s ease-in-out'
                        }}
                        strokeLinecap="round"
                        fill="transparent"
                    />
                </svg>
            </div>

            {/* Content Layer (Overlay) */}
            <div
                style={{
                    gridArea: '1/1',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    zIndex: 10,
                    pointerEvents: 'none',
                    width: '100%',
                    padding: '10px'
                }}
            >
                <span
                    style={{
                        fontSize: size * 0.25,
                        fontWeight: 900,
                        color: '#111827', // gray-900
                        lineHeight: 1,
                        display: 'block'
                    }}
                >
                    {score}
                </span>
                <span
                    style={{
                        fontSize: Math.max(10, size * 0.06),
                        fontWeight: 700,
                        color: '#6b7280', // gray-500
                        textTransform: 'uppercase',
                        letterSpacing: '0.025em',
                        marginTop: '4px',
                        maxWidth: '90%'
                    }}
                >
                    Readiness Score
                </span>
            </div>
        </div>
    );
};

export default ReadinessCircle;
