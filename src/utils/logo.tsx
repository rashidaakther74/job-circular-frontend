export function Logo() {
    return (
        <div
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.65rem',
                userSelect: 'none',
            }}
        >
          
            <img
                src="/assets/logo.png"
                alt="CareerPulse Logo"
                width={28}
                height={28}
                style={{
                    width: '30px',
                    height: '30px',
                    maxWidth: '30px',
                    maxHeight: '30px',
                    objectFit: 'contain',
                    display: 'block',
                    flexShrink: 0,
                }}
            />

            {/* ব্র্যান্ড টেক্সট (ম্যাচিং ব্লু গ্রেডিয়েন্ট ও কর্পোরেট নেভি কালার) */}
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    lineHeight: 1.15,
                }}
            >
                <span
                    style={{
                        fontSize: '1.15rem',
                        fontWeight: 800,
                        letterSpacing: '-0.03em',
                        color: 'var(--text-primary)',
                    }}
                >
                    Career
                    <span
                        style={{
                            background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            fontWeight: 700,
                        }}
                    >
                        Pulse
                    </span>
                </span>
                <span
                    style={{
                        fontSize: '9px',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        color: 'var(--text-secondary)',
                        textTransform: 'uppercase',
                        marginTop: '2px',
                    }}
                >
                    Recruitment Portal
                </span>
            </div>
        </div>
    );
}