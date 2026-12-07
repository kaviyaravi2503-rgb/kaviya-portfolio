import { StudioProject } from '../data/studioData';

interface ProjectVisualProps {
  visualType: StudioProject['visualType'];
}

export function ProjectVisual({ visualType }: ProjectVisualProps) {
  switch (visualType) {
    case 'video-speech':
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="360" height="180" fill="#070c1c" />
          <rect x="20" y="24" width="128" height="84" rx="8" fill="#0f172a" stroke="#1e3a8a" />
          <polygon points="74,52 74,80 98,66" fill="#38bdf8" />
          <path d="M162 66 H194" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="4 3" />
          <rect x="204" y="24" width="136" height="84" rx="8" fill="#0f172a" stroke="#312e81" />
          <rect x="220" y="42" width="96" height="6" rx="3" fill="#60a5fa" opacity="0.8" />
          <rect x="220" y="56" width="80" height="5" rx="2.5" fill="#94a3b8" opacity="0.5" />
          <rect x="220" y="68" width="104" height="5" rx="2.5" fill="#94a3b8" opacity="0.4" />
          <rect x="220" y="80" width="64" height="5" rx="2.5" fill="#8b5cf6" opacity="0.7" />
          {/* Audio waveform bar */}
          <rect x="20" y="124" width="320" height="32" rx="6" fill="#0b132b" stroke="#1e293b" />
          {[36, 48, 60, 72, 84, 96, 108, 120, 132, 144, 156, 168, 180, 192, 204, 216, 228, 240, 252, 264, 276, 288, 300, 312, 324].map(
            (x, i) => {
              const h = 6 + ((i * 7) % 14);
              return (
                <rect
                  key={x}
                  x={x}
                  y={140 - h / 2}
                  width="4"
                  height={h}
                  rx="2"
                  fill={i % 2 === 0 ? '#38bdf8' : '#8b5cf6'}
                  opacity="0.85"
                />
              );
            },
          )}
        </svg>
      );

    case 'trading-agent':
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="360" height="180" fill="#070c1c" />
          <path d="M24 136 H336 M24 100 H336 M24 64 H336" stroke="#1e293b" strokeWidth="1" />
          <polyline
            points="28,128 68,118 104,124 148,92 188,98 228,62 272,72 324,42"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon
            points="28,128 68,118 104,124 148,92 188,98 228,62 272,72 324,42 324,148 28,148"
            fill="#38bdf8"
            opacity="0.1"
          />
          <circle cx="228" cy="62" r="4.5" fill="#8b5cf6" stroke="#e2e8f0" strokeWidth="1.5" />
          <circle cx="324" cy="42" r="5" fill="#38bdf8" stroke="#e2e8f0" strokeWidth="1.5" />
          <rect x="24" y="22" width="124" height="24" rx="5" fill="#0f172a" stroke="#1e3a8a" />
          <rect x="34" y="31" width="52" height="6" rx="3" fill="#60a5fa" />
          <rect x="96" y="31" width="40" height="6" rx="3" fill="#a855f7" />
        </svg>
      );

    case 'email-automation':
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="360" height="180" fill="#070c1c" />
          {/* 3 connected n8n workflow nodes */}
          <path d="M98 90 H144 M216 90 H262" stroke="#6366f1" strokeWidth="2" />
          <circle cx="121" cy="90" r="3" fill="#38bdf8" />
          <circle cx="239" cy="90" r="3" fill="#a855f7" />
          <rect x="24" y="56" width="74" height="68" rx="10" fill="#0f172a" stroke="#2563eb" />
          <path d="M38 76 L61 92 L84 76" stroke="#38bdf8" strokeWidth="2" />
          <rect x="38" y="74" width="46" height="32" rx="4" stroke="#38bdf8" strokeWidth="1.5" />
          <rect x="144" y="52" width="72" height="76" rx="10" fill="#111834" stroke="#7c3aed" />
          <circle cx="180" cy="82" r="12" stroke="#a855f7" strokeWidth="1.8" />
          <rect x="158" y="104" width="44" height="6" rx="3" fill="#c084fc" opacity="0.8" />
          <rect x="262" y="56" width="74" height="68" rx="10" fill="#0f172a" stroke="#38bdf8" />
          <rect x="276" y="76" width="46" height="6" rx="3" fill="#60a5fa" />
          <rect x="276" y="88" width="34" height="5" rx="2.5" fill="#94a3b8" opacity="0.6" />
          <rect x="276" y="99" width="42" height="5" rx="2.5" fill="#94a3b8" opacity="0.45" />
        </svg>
      );

    case 'voice-assistant':
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="360" height="180" fill="#070c1c" />
          <circle cx="180" cy="90" r="56" stroke="#1e3a8a" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="180" cy="90" r="38" stroke="#6366f1" strokeWidth="1.8" />
          <circle cx="180" cy="90" r="22" fill="#1d4ed8" opacity="0.35" stroke="#38bdf8" strokeWidth="1.5" />
          <rect x="174" y="78" width="12" height="20" rx="6" fill="#e0f2fe" />
          <path d="M168 92 C168 100 192 100 192 92" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
          {[56, 70, 84, 98, 262, 276, 290, 304].map((x, idx) => {
            const h = 14 + ((idx * 11) % 34);
            return (
              <rect
                key={x}
                x={x}
                y={90 - h / 2}
                width="5"
                height={h}
                rx="2.5"
                fill={idx < 4 ? '#38bdf8' : '#a855f7'}
                opacity="0.7"
              />
            );
          })}
        </svg>
      );

    case 'business-billing':
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="360" height="180" fill="#070c1c" />
          <rect x="44" y="20" width="272" height="140" rx="10" fill="#0f172a" stroke="#1e293b" />
          <rect x="64" y="38" width="90" height="8" rx="4" fill="#60a5fa" />
          <rect x="242" y="38" width="54" height="8" rx="4" fill="#334155" />
          <line x1="64" y1="60" x2="296" y2="60" stroke="#1e293b" />
          <rect x="64" y="74" width="130" height="6" rx="3" fill="#94a3b8" opacity="0.65" />
          <rect x="252" y="74" width="44" height="6" rx="3" fill="#cbd5e1" opacity="0.8" />
          <rect x="64" y="94" width="110" height="6" rx="3" fill="#94a3b8" opacity="0.5" />
          <rect x="252" y="94" width="44" height="6" rx="3" fill="#cbd5e1" opacity="0.7" />
          <rect x="64" y="114" width="142" height="6" rx="3" fill="#94a3b8" opacity="0.5" />
          <rect x="252" y="114" width="44" height="6" rx="3" fill="#cbd5e1" opacity="0.7" />
          <line x1="64" y1="130" x2="296" y2="130" stroke="#1e3a8a" />
          <rect x="210" y="139" width="86" height="9" rx="4" fill="#8b5cf6" opacity="0.85" />
        </svg>
      );

    case 'ai-saas':
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="360" height="180" fill="#070c1c" />
          <rect x="28" y="20" width="304" height="140" rx="10" fill="#0b1224" stroke="#1e293b" />
          <circle cx="44" cy="34" r="3.5" fill="#475569" />
          <circle cx="56" cy="34" r="3.5" fill="#475569" />
          <circle cx="68" cy="34" r="3.5" fill="#475569" />
          <rect x="48" y="54" width="128" height="10" rx="4" fill="#e2e8f0" opacity="0.9" />
          <rect x="48" y="72" width="104" height="6" rx="3" fill="#64748b" />
          <rect x="48" y="88" width="66" height="20" rx="5" fill="#2563eb" />
          <rect x="196" y="52" width="116" height="88" rx="8" fill="#0f172a" stroke="#6366f1" />
          <rect x="212" y="68" width="84" height="32" rx="4" fill="#1e1b4b" />
          <rect x="212" y="110" width="40" height="16" rx="4" fill="#38bdf8" opacity="0.65" />
          <rect x="258" y="110" width="38" height="16" rx="4" fill="#8b5cf6" opacity="0.65" />
        </svg>
      );

    case 'digital-agency':
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="360" height="180" fill="#070c1c" />
          <rect x="24" y="22" width="150" height="136" rx="8" fill="#0f172a" stroke="#1e293b" />
          <rect x="40" y="42" width="106" height="12" rx="4" fill="#f1f5f9" opacity="0.9" />
          <rect x="40" y="62" width="86" height="12" rx="4" fill="#60a5fa" opacity="0.85" />
          <rect x="40" y="88" width="114" height="6" rx="3" fill="#64748b" />
          <rect x="40" y="102" width="96" height="6" rx="3" fill="#64748b" />
          <rect x="188" y="22" width="148" height="62" rx="8" fill="#111834" stroke="#312e81" />
          <rect x="188" y="96" width="70" height="62" rx="8" fill="#0f172a" stroke="#1e3a8a" />
          <rect x="266" y="96" width="70" height="62" rx="8" fill="#0f172a" stroke="#4c1d95" />
        </svg>
      );

    case 'ecommerce':
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="360" height="180" fill="#070c1c" />
          <rect x="24" y="20" width="312" height="24" rx="6" fill="#0f172a" stroke="#1e293b" />
          <rect x="38" y="29" width="52" height="6" rx="3" fill="#94a3b8" />
          <rect x="292" y="27" width="30" height="10" rx="4" fill="#3b82f6" />
          {[24, 132, 240].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="56" width="96" height="102" rx="8" fill="#0f172a" stroke="#1e293b" />
              <rect
                x={x + 10}
                y="66"
                width="76"
                height="50"
                rx="5"
                fill={idx === 1 ? '#1e1b4b' : '#131d3b'}
              />
              <rect x={x + 10} y="126" width="54" height="6" rx="3" fill="#e2e8f0" opacity="0.85" />
              <rect x={x + 10} y="138" width="32" height="6" rx="3" fill="#38bdf8" opacity="0.8" />
            </g>
          ))}
        </svg>
      );
  }
}
