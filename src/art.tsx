/** Hand-drawn SVG artwork for County Gas. Colours come from CSS variables so the whole site can be re-themed in index.css. */

export function FlameMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 64" aria-hidden="true">
      <path d="M25 1c3 13 20 20 20 40a21 21 0 0 1-42 0c0-9 5-15 10-20 0 7 3 11 7 12-2-12 0-22 5-32z" fill="currentColor" />
      <path d="M24 63c-6 0-11-4.5-11-10.5 0-6 5.5-9 8.5-15 1.5 5 1.8 7 3.8 8.8 1.7-1.4 2.9-3.3 3.4-5.7 2.9 3.6 6.3 7.2 6.3 11.9 0 6-5 10.5-11 10.5z" fill="var(--flame-inner, #F7C948)" />
    </svg>
  );
}

export function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function PinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 32" aria-hidden="true">
      <path d="M12 1C6 1 1.5 5.4 1.5 11c0 7.8 10.5 19.5 10.5 19.5S22.5 18.8 22.5 11C22.5 5.4 18 1 12 1z" fill="currentColor" />
      <circle cx="12" cy="11" r="4" fill="var(--pin-hole, #F7EFDC)" />
    </svg>
  );
}

/** A small stencil-style cylinder silhouette, used as a separator and as an icon. */
export function CylinderIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 40" aria-hidden="true">
      {/* hand-wheel, valve, then a body with rounded shoulders: reads as a gas bottle, not a padlock */}
      <rect x="6" y="1" width="12" height="3.2" rx="1.6" fill="currentColor" />
      <rect x="10.4" y="4" width="3.2" height="5" fill="currentColor" />
      <path d="M12 9c-5.200 0-8 3.200-8 8v19a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V17c0-4.800-2.800-8-8-8z" fill="currentColor" />
      <rect x="4" y="21" width="16" height="7" fill="var(--sep-cut, #F7EFDC)" opacity=".5" />
    </svg>
  );
}

export function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 28" aria-hidden="true">
      <path d="M12 1l10 4v8c0 7-4.5 11.5-10 14C6.5 24.500 2 20 2 13V5z" fill="currentColor" />
      <path d="M7.500 13.500l3 3 6-6.500" fill="none" stroke="var(--sep-cut, #F7EFDC)" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The star of the hero: an illustrated emerald cylinder with a brass valve and a cream label. */
export function CylinderArt({ className, label = true }: { className?: string; label?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 320 570" role="img" aria-label="A County Gas LPG cylinder">
      <defs>
        <linearGradient id="cg-body" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#06402A" />
          <stop offset=".22" stopColor="#1B8F5E" />
          <stop offset=".42" stopColor="#14754D" />
          <stop offset=".78" stopColor="#0A5336" />
          <stop offset="1" stopColor="#052E1F" />
        </linearGradient>
        <linearGradient id="cg-brass" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FFE08A" />
          <stop offset=".5" stopColor="#E3A92F" />
          <stop offset="1" stopColor="#A9741A" />
        </linearGradient>
        <linearGradient id="cg-guard" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#052E1F" />
          <stop offset=".4" stopColor="#14754D" />
          <stop offset="1" stopColor="#052E1F" />
        </linearGradient>
        <filter id="cg-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>

      <ellipse cx="160" cy="556" rx="118" ry="11" fill="#04170F" opacity=".38" filter="url(#cg-soft)" />

      {/* foot ring */}
      <path d="M66 506h188l8 40a6 6 0 0 1-6 7H64a6 6 0 0 1-6-7z" fill="#052E1F" />
      <path d="M66 506h188l2 10H64z" fill="#0A5336" />

      {/* body with rounded shoulders */}
      <path d="M58 200C58 132 104 104 130 96h60c26 8 72 36 72 104v312c0 6-4 10-10 10H68c-6 0-10-4-10-10z" fill="url(#cg-body)" />
      {/* weld seams */}
      <path d="M58 232h204M58 488h204" stroke="#031A11" strokeOpacity=".4" strokeWidth="3" fill="none" />
      {/* long highlight */}
      <path d="M88 210c0-24 14-44 20-50v318c0 6-4 10-10 10s-10-4-10-10z" fill="#fff" opacity=".2" />
      <path d="M236 214c0-14 8-26 12-30v296c0 4-3 8-6 8s-6-4-6-8z" fill="#fff" opacity=".08" />

      {/* protective guard */}
      <path d="M96 150V70c0-18 12-30 30-30h68c18 0 30 12 30 30v80" fill="none" stroke="url(#cg-guard)" strokeWidth="17" strokeLinecap="round" />
      <path d="M96 150V70c0-18 12-30 30-30h68c18 0 30 12 30 30v80" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="3" strokeLinecap="round" transform="translate(-3 -3)" />

      {/* brass valve */}
      <rect x="142" y="62" width="36" height="46" rx="6" fill="url(#cg-brass)" />
      <rect x="178" y="70" width="26" height="13" rx="3" fill="url(#cg-brass)" />
      <rect x="198" y="68" width="8" height="17" rx="2" fill="#A9741A" />
      <ellipse cx="160" cy="56" rx="30" ry="7" fill="url(#cg-brass)" />
      <rect x="156" y="46" width="8" height="12" rx="2" fill="#C98E24" />

      {label && (
        <g>
          <path d="M58 270h204v168H58z" fill="#F7EFDC" />
          <path d="M58 270h204M58 438h204" stroke="#0E3A29" strokeWidth="3" />
          <path d="M58 280h204M58 428h204" stroke="#F0663A" strokeWidth="2" />
          <g transform="translate(138 292) scale(.7)" fill="#F0663A">
            <path d="M25 1c3 13 20 20 20 40a21 21 0 0 1-42 0c0-9 5-15 10-20 0 7 3 11 7 12-2-12 0-22 5-32z" />
            <path d="M24 63c-6 0-11-4.500-11-10.500 0-6 5.500-9 8.500-15 1.500 5 1.800 7 3.800 8.800 1.700-1.400 2.900-3.300 3.400-5.700 2.900 3.600 6.300 7.200 6.300 11.900 0 6-5 10.500-11 10.500z" fill="#F7C948" />
          </g>
          <text x="160" y="368" textAnchor="middle" style={{ font: '800 38px var(--display)' }} fill="#0E3A29">County</text>
          <text x="160" y="406" textAnchor="middle" style={{ font: 'italic 800 36px var(--display)' }} fill="#F0663A">Gas.</text>
        </g>
      )}
    </svg>
  );
}

/** A stove burner seen from above: ember sun, saffron core and a ring of flame petals. It slowly turns. */
export function BurnerHalo({ className }: { className?: string }) {
  const n = 40;
  return (
    <svg className={className} viewBox="-310 -310 620 620" aria-hidden="true">
      <g className="halo-petals">
        {Array.from({ length: n }, (_, i) => (
          <path key={i} d="M0 -300C15 -268 15 -240 0 -216C-15 -240 -15 -268 0 -300Z" transform={`rotate(${(360 / n) * i})`} fill={i % 2 ? 'var(--ink)' : 'var(--paper)'} />
        ))}
      </g>
      <circle r="206" fill="var(--pink)" />
      <circle className="halo-dots" r="178" fill="none" stroke="var(--ink)" strokeOpacity=".5" strokeWidth="3" strokeDasharray="1 14" strokeLinecap="round" />
      <circle r="140" fill="var(--yellow)" />
      <circle r="140" fill="none" stroke="var(--ink)" strokeOpacity=".18" strokeWidth="2" />
      <circle r="92" fill="var(--paper)" opacity=".55" />
    </svg>
  );
}

/** Circular text that keeps turning. Real services only. */
export function SpinBadge({ text = 'REFILL • EXCHANGE • DELIVERY • ' }: { text?: string }) {
  return (
    <div className="spin-badge" aria-hidden="true">
      <svg className="spin-ring" viewBox="0 0 200 200">
        <defs><path id="spin-path" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" /></defs>
        <text><textPath href="#spin-path" textLength="458" lengthAdjust="spacing">{text}</textPath></text>
      </svg>
      <span className="spin-core"><FlameMark className="spin-flame" /></span>
    </div>
  );
}
