import { useEffect, useRef, useState } from "react";
import { playPageFlipSound, playSealBreakSound } from "../utils/soundEffects.js";
import "./EnvelopeCard.css";

const LINER_PATTERN_ID = "celestial-liner-pattern";

function WaxSeal({ initial, onClick, disabled, isBreaking }) {
  return (
    <button
      type="button"
      className={`wax-seal ${isBreaking ? "is-breaking" : ""}`}
      onClick={onClick}
      disabled={disabled}
      aria-label="Break the crimson wax seal to open the birthday photobook"
    >
      <span className="wax-seal-ripple" aria-hidden="true" />
      <svg viewBox="0 0 120 120" className="wax-seal-svg" aria-hidden="true">
        <defs>
          <radialGradient id="crimsonWaxOuter" cx="34%" cy="26%" r="74%">
            <stop offset="0%" stopColor="#d93842" />
            <stop offset="28%" stopColor="#ab1d29" />
            <stop offset="68%" stopColor="#75101a" />
            <stop offset="93%" stopColor="#4f0810" />
            <stop offset="100%" stopColor="#3b050b" />
          </radialGradient>
          <radialGradient id="crimsonWaxInner" cx="36%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#c42834" />
            <stop offset="46%" stopColor="#8d1420" />
            <stop offset="86%" stopColor="#5c0b13" />
            <stop offset="100%" stopColor="#42070d" />
          </radialGradient>
          <linearGradient id="crimsonRimSheen" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="rgba(255, 198, 192, 0.72)" />
            <stop offset="42%" stopColor="rgba(255, 160, 155, 0.08)" />
            <stop offset="100%" stopColor="rgba(42, 4, 8, 0.65)" />
          </linearGradient>
          <linearGradient id="sealGoldStamp" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f9e3ad" />
            <stop offset="50%" stopColor="#e2b969" />
            <stop offset="100%" stopColor="#b08238" />
          </linearGradient>
          <filter id="crimsonInnerShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="2.2" stdDeviation="2.5" floodColor="#2b0308" floodOpacity="0.65" />
          </filter>
        </defs>

        <path
          d="M60 6 C69 5, 77 9, 83 14 C90 15, 97 21, 101 28 C107 33, 112 41, 111 50 C115 58, 114 67, 110 75 C109 83, 103 91, 95 96 C90 103, 82 108, 73 109 C65 114, 55 114, 47 110 C38 110, 29 105, 23 98 C16 93, 11 85, 10 76 C5 68, 6 57, 9 48 C9 39, 14 31, 21 25 C26 18, 34 12, 43 11 C49 6, 54 6, 60 6 Z"
          fill="url(#crimsonWaxOuter)"
          stroke="url(#crimsonRimSheen)"
          strokeWidth="1.2"
        />
        <path
          d="M60 12.5 C67 12, 74 15.5, 79.5 20 C86 21.5, 92 26.5, 95.5 33 C101 38, 105 45, 105 53 C108 60, 107 69, 103 76 C101 84, 96 90, 89 94 C83 100, 75 104, 67 104 C60 108, 51 107, 44 103 C36 102, 29 97, 24 91 C17 86, 13.5 78, 14 70 C10 62, 11 53, 15 45 C16 37, 21 30, 28 25 C33 19, 41 15, 49 15 C53 12.5, 56 12.5, 60 12.5 Z"
          fill="none"
          stroke="rgba(54, 4, 10, 0.42)"
          strokeWidth="2.2"
        />
        <path
          d="M23 36 C28 24, 40 16, 54 14"
          fill="none"
          stroke="rgba(255, 206, 200, 0.46)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="60" cy="60" r="38" fill="url(#crimsonWaxInner)" filter="url(#crimsonInnerShadow)" />
        <circle cx="60" cy="60" r="35.5" fill="none" stroke="rgba(48, 4, 9, 0.65)" strokeWidth="1.5" />
        <circle
          cx="60"
          cy="60"
          r="31.5"
          fill="none"
          stroke="rgba(242, 205, 132, 0.68)"
          strokeWidth="1.3"
          strokeDasharray="1.8 4.2"
          strokeLinecap="round"
        />
        <circle cx="60" cy="60" r="28.2" fill="none" stroke="rgba(226, 184, 106, 0.34)" strokeWidth="0.85" />
        <path d="M29 60 L30.8 57.6 L32.6 60 L30.8 62.4 Z" fill="rgba(242, 205, 132, 0.72)" />
        <path d="M87.4 60 L89.2 57.6 L91 60 L89.2 62.4 Z" fill="rgba(242, 205, 132, 0.72)" />
        <path d="M34 39 A34 34 0 0 1 82 33" fill="none" stroke="rgba(255, 224, 214, 0.34)" strokeWidth="1.6" strokeLinecap="round" />

        <text x="60" y="74" textAnchor="middle" className="wax-seal-letter wax-seal-letter-shadow">
          {initial}
        </text>
        <text x="60" y="73" textAnchor="middle" fill="url(#sealGoldStamp)" className="wax-seal-letter">
          {initial}
        </text>
      </svg>
    </button>
  );
}

function CornerFiligree({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 58 L4 18 Q4 4 18 4 L58 4" strokeWidth="1.15" />
        <path d="M9 48 L9 20 Q9 9 20 9 L48 9" strokeWidth="0.75" opacity="0.65" />
        <path d="M10 10 C18 14, 22 22, 16 26 C12 20, 14 14, 10 10 Z" strokeWidth="0.85" />
        <path d="M10 10 C14 18, 22 22, 26 16 C20 12, 14 14, 10 10 Z" strokeWidth="0.85" />
        <circle cx="10" cy="10" r="1.8" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

function CardCoverArt({ card }) {
  return (
    <div className="card-cover-surface">
      <div className="card-cover-glow" aria-hidden="true" />
      <div className="card-cover-grain" aria-hidden="true" />
      <div className="card-cover-frame" aria-hidden="true" />
      <div className="card-cover-frame-inner" aria-hidden="true" />

      <CornerFiligree className="card-corner cc-tl" />
      <CornerFiligree className="card-corner cc-tr" />
      <CornerFiligree className="card-corner cc-bl" />
      <CornerFiligree className="card-corner cc-br" />

      <div className="card-cover-copy">
        <p className="card-cover-kicker">{card.kicker}</p>
        <h2 className="card-cover-title">{card.title}</h2>
        <div className="card-cover-rule" aria-hidden="true">
          <span />
          <span className="rule-star">✦</span>
          <span />
        </div>
        <p className="card-cover-subtitle">{card.subtitle}</p>
      </div>

      <svg viewBox="0 0 420 210" className="card-cover-illustration" aria-hidden="true">
        <defs>
          <radialGradient id="emeraldGemGrad" cx="38%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#8ce8cc" />
            <stop offset="30%" stopColor="#2ca686" />
            <stop offset="68%" stopColor="#12614f" />
            <stop offset="100%" stopColor="#073128" />
          </radialGradient>
          <linearGradient id="broochGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f8e5b2" />
            <stop offset="48%" stopColor="#cca14f" />
            <stop offset="100%" stopColor="#876322" />
          </linearGradient>
        </defs>

        <path
          d="M66 138 Q210 2 354 138"
          fill="none"
          stroke="url(#broochGold)"
          strokeWidth="0.9"
          strokeDasharray="3 5"
          opacity="0.5"
        />
        <ellipse
          cx="210"
          cy="94"
          rx="116"
          ry="42"
          fill="none"
          stroke="url(#broochGold)"
          strokeWidth="0.7"
          opacity="0.34"
        />

        <g stroke="url(#broochGold)" fill="none" strokeLinecap="round" opacity="0.78">
          <path d="M112 118 C134 104, 152 98, 174 96" strokeWidth="1" />
          <path d="M126 108 C122 96, 130 88, 136 98" strokeWidth="0.9" />
          <path d="M144 102 C142 90, 150 84, 155 94" strokeWidth="0.9" />
          <path d="M138 107 C140 118, 148 120, 150 110" strokeWidth="0.9" />

          <path d="M308 118 C286 104, 268 98, 246 96" strokeWidth="1" />
          <path d="M294 108 C298 96, 290 88, 284 98" strokeWidth="0.9" />
          <path d="M276 102 C278 90, 270 84, 265 94" strokeWidth="0.9" />
          <path d="M282 107 C280 118, 272 120, 270 110" strokeWidth="0.9" />
        </g>

        <g opacity="0.78">
          <g transform="translate(106 96) rotate(-18)">
            <ellipse cx="0" cy="-6" rx="4.2" ry="6" fill="#7d64ab" />
            <ellipse cx="5.5" cy="-1.5" rx="4.2" ry="5.5" transform="rotate(62 5.5 -1.5)" fill="#9076bf" />
            <ellipse cx="-5.5" cy="-1.5" rx="4.2" ry="5.5" transform="rotate(-62 -5.5 -1.5)" fill="#6e569b" />
            <ellipse cx="3.5" cy="5" rx="4" ry="5" transform="rotate(138 3.5 5)" fill="#846cb2" />
            <ellipse cx="-3.5" cy="5" rx="4" ry="5" transform="rotate(-138 -3.5 5)" fill="#755ea3" />
            <circle cx="0" cy="0.5" r="2.2" fill="#f3d98e" />
          </g>
          <g transform="translate(314 96) rotate(18) scale(0.95)">
            <ellipse cx="0" cy="-6" rx="4.2" ry="6" fill="#7d64ab" />
            <ellipse cx="5.5" cy="-1.5" rx="4.2" ry="5.5" transform="rotate(62 5.5 -1.5)" fill="#9076bf" />
            <ellipse cx="-5.5" cy="-1.5" rx="4.2" ry="5.5" transform="rotate(-62 -5.5 -1.5)" fill="#6e569b" />
            <ellipse cx="3.5" cy="5" rx="4" ry="5" transform="rotate(138 3.5 5)" fill="#846cb2" />
            <ellipse cx="-3.5" cy="5" rx="4" ry="5" transform="rotate(-138 -3.5 5)" fill="#755ea3" />
            <circle cx="0" cy="0.5" r="2.2" fill="#f3d98e" />
          </g>
        </g>

        <g transform="translate(210 92)">
          <line x1="0" y1="-48" x2="0" y2="-34" stroke="url(#broochGold)" strokeWidth="1" opacity="0.8" />
          <line x1="0" y1="34" x2="0" y2="48" stroke="url(#broochGold)" strokeWidth="1" opacity="0.8" />
          <line x1="-42" y1="0" x2="-30" y2="0" stroke="url(#broochGold)" strokeWidth="1" opacity="0.7" />
          <line x1="30" y1="0" x2="42" y2="0" stroke="url(#broochGold)" strokeWidth="1" opacity="0.7" />

          <ellipse cx="0" cy="0" rx="24" ry="30" fill="none" stroke="url(#broochGold)" strokeWidth="2.4" />
          <ellipse cx="0" cy="0" rx="28" ry="34" fill="none" stroke="url(#broochGold)" strokeWidth="0.9" strokeDasharray="2 3.5" />
          <circle cx="0" cy="-31" r="2.3" fill="#f5de9c" />
          <circle cx="0" cy="31" r="2.3" fill="#f5de9c" />
          <circle cx="-25" cy="0" r="1.8" fill="#ebd088" />
          <circle cx="25" cy="0" r="1.8" fill="#ebd088" />

          <ellipse cx="0" cy="0" rx="19" ry="25" fill="url(#emeraldGemGrad)" />
          <path d="M0 -18 L11 -6 L11 8 L0 18 L-11 8 L-11 -6 Z" fill="none" stroke="rgba(182, 248, 224, 0.45)" strokeWidth="0.9" />
          <path d="M-9 -9 L0 -18 L6 -10 L-4 -2 Z" fill="rgba(220, 255, 242, 0.32)" />
          <path d="M-11 -5 C-9 -14, -4 -19, 3 -19" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        <g className="card-stars">
          <path d="M84 68 L86 75 L93 77 L86 79 L84 86 L82 79 L75 77 L82 75 Z" fill="#f5e2ad" className="sparkle-star s1" />
          <path d="M334 60 L336 66 L342 68 L336 70 L334 76 L332 70 L326 68 L332 66 Z" fill="#faf0cf" className="sparkle-star s2" />
          <path d="M158 44 L159.4 48.5 L164 50 L159.4 51.5 L158 56 L156.6 51.5 L152 50 L156.6 48.5 Z" fill="#ebd18b" className="sparkle-star s3" />
          <path d="M268 46 L269.4 50.2 L273.6 51.6 L269.4 53 L268 57.2 L266.6 53 L262.4 51.6 L266.6 50.2 Z" fill="#f3dfaa" className="sparkle-star s4" />
          <circle cx="122" cy="56" r="1.5" fill="#f7e8bc" opacity="0.72" />
          <circle cx="298" cy="82" r="1.6" fill="#e9d091" opacity="0.65" />
          <circle cx="164" cy="152" r="1.3" fill="#f3dfaa" opacity="0.55" />
          <circle cx="256" cy="154" r="1.4" fill="#f3dfaa" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}

function CardBackCover({ card }) {
  return (
    <div className="card-cover-surface card-back-surface">
      <div className="card-cover-glow" aria-hidden="true" />
      <div className="card-cover-grain" aria-hidden="true" />
      <div className="card-cover-frame" aria-hidden="true" />
      <div className="card-cover-frame-inner" aria-hidden="true" />

      <CornerFiligree className="card-corner cc-tl" />
      <CornerFiligree className="card-corner cc-tr" />
      <CornerFiligree className="card-corner cc-bl" />
      <CornerFiligree className="card-corner cc-br" />

      <div className="card-back-inner">
        <svg viewBox="0 0 110 110" className="card-back-crest" aria-hidden="true">
          <circle cx="55" cy="55" r="40" fill="none" stroke="#d8b970" strokeWidth="0.9" strokeDasharray="2.5 4" opacity="0.65" />
          <circle cx="55" cy="55" r="32" fill="none" stroke="#d8b970" strokeWidth="1" opacity="0.45" />
          <path d="M55 18 L59.5 50.5 L92 55 L59.5 59.5 L55 92 L50.5 59.5 L18 55 L50.5 50.5 Z" fill="none" stroke="#e6c87d" strokeWidth="1.2" />
          <circle cx="55" cy="55" r="7" fill="#9e1b26" stroke="#e6c87d" strokeWidth="1.2" />
          <circle cx="55" cy="55" r="2.2" fill="#f6e3b0" />
        </svg>

        <p className="card-back-kicker">KEEPSAKE EDITION</p>
        <p className="card-back-title">{card.title}</p>
        <div className="card-cover-rule" aria-hidden="true">
          <span />
          <span className="rule-star">✦</span>
          <span />
        </div>
        <p className="card-back-note">Sealed with crimson wax &amp; warmest wishes</p>
      </div>
    </div>
  );
}

function KeepsakeFrontispiece({ card }) {
  return (
    <div className="keepsake-page">
      <div className="keepsake-frame" aria-hidden="true" />
      <CornerFiligree className="keepsake-corner kc-tl" />
      <CornerFiligree className="keepsake-corner kc-tr" />
      <CornerFiligree className="keepsake-corner kc-bl" />
      <CornerFiligree className="keepsake-corner kc-br" />
      <div className="keepsake-inner">
        <svg viewBox="0 0 96 96" className="keepsake-emblem" aria-hidden="true">
          <circle cx="48" cy="48" r="36" fill="none" stroke="#d8b970" strokeWidth="0.9" strokeDasharray="2.5 4" opacity="0.7" />
          <circle cx="48" cy="48" r="29" fill="none" stroke="#d8b970" strokeWidth="1" opacity="0.55" />
          <path d="M48 14 L52 44 L82 48 L52 52 L48 82 L44 52 L14 48 L44 44 Z" fill="none" stroke="#e6c87d" strokeWidth="1.2" />
          <circle cx="48" cy="48" r="7.5" fill="none" stroke="#e6c87d" strokeWidth="1" />
          <circle cx="48" cy="48" r="2.6" fill="#f3dd9e" />
        </svg>
        <p className="keepsake-kicker">{card.kicker}</p>
        <h3 className="keepsake-title">{card.title}</h3>
        <p className="keepsake-for">{card.subtitle}</p>
        <div className="keepsake-rule" aria-hidden="true" />
        <p className="keepsake-note">{card.keepsakeQuote}</p>
      </div>
    </div>
  );
}

function LetterPage({ card, senderName }) {
  const signature = card.signature || senderName;
  return (
    <div className="letter-paper">
      <div className="letter-border" aria-hidden="true" />
      <div className="letter-border-inner" aria-hidden="true" />
      <div className="letter-content">
        <p className="letter-date">{card.kicker}</p>
        <h3 className="letter-greeting">{card.greeting}</h3>
        <div className="letter-divider" aria-hidden="true">
          <span />
          <span className="diamond">✦</span>
          <span />
        </div>
        <div className="letter-body">
          {card.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>
        <div className="letter-signoff">
          <p className="letter-closing">{card.closing}</p>
          {signature ? (
            <p className="letter-signature">{signature}</p>
          ) : (
            <div className="letter-flourish" aria-hidden="true">
              <span className="flourish-dot" />
              <span className="flourish-wax">✦</span>
              <span className="flourish-dot" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PhotoBookPage({ item, pageLabel, previews, onFileChange, onOpenLightbox }) {
  const src = previews[item.id] || item.image;
  return (
    <div className="photobook-paper">
      <div className="letter-border" aria-hidden="true" />
      <div className="photobook-page-header">
        <span className="photobook-page-tag">{pageLabel}</span>
      </div>

      <div className="photobook-slots is-single">
        <figure className="pb-slot">
          <span className="pb-mount pb-tl" aria-hidden="true" />
          <span className="pb-mount pb-tr" aria-hidden="true" />
          <span className="pb-mount pb-bl" aria-hidden="true" />
          <span className="pb-mount pb-br" aria-hidden="true" />

          <div className="pb-photo-box">
            {src ? (
              <button
                type="button"
                className="pb-photo-btn"
                onClick={() => onOpenLightbox(item)}
                aria-label={`View photo: ${item.caption}`}
              >
                <img src={src} alt={item.caption} className="pb-photo-img" />
                <span className="pb-photo-vignette" aria-hidden="true" />
              </button>
            ) : (
              <label className="pb-empty-slot">
                <input
                  type="file"
                  accept="image/*"
                  className="pb-file-input"
                  onChange={(e) => onFileChange(item.id, e.target.files?.[0])}
                />
                <svg viewBox="0 0 64 64" className="pb-empty-icon" aria-hidden="true">
                  <rect x="8" y="14" width="48" height="36" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  <path
                    d="M14 44 L26 31 L35 40 L43 33 L50 44"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="42" cy="24" r="3" fill="currentColor" opacity="0.7" />
                </svg>
                <span className="pb-empty-label">Add photo</span>
              </label>
            )}

            {src && (
              <label className="pb-swap-btn" title="Change photo">
                <input
                  type="file"
                  accept="image/*"
                  className="pb-file-input"
                  onChange={(e) => onFileChange(item.id, e.target.files?.[0])}
                />
                Swap
              </label>
            )}
          </div>

          <figcaption className="pb-caption-wrap">
            <p className="pb-caption">{item.caption}</p>
            {item.note ? <p className="pb-note">{item.note}</p> : null}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

const SPARKLE_BURST = [
  { id: 1, x: "-250px", y: "-145px", s: 1.0, d: "0s" },
  { id: 2, x: "-190px", y: "160px", s: 0.78, d: "0.08s" },
  { id: 3, x: "245px", y: "-155px", s: 0.92, d: "0.05s" },
  { id: 4, x: "260px", y: "120px", s: 0.72, d: "0.12s" },
  { id: 5, x: "-52px", y: "-210px", s: 0.85, d: "0.04s" },
  { id: 6, x: "72px", y: "-195px", s: 0.65, d: "0.1s" },
  { id: 7, x: "-285px", y: "12px", s: 0.7, d: "0.14s" },
  { id: 8, x: "285px", y: "-15px", s: 0.88, d: "0.06s" },
];

const AMBIENT_MOTES = [
  { id: 1, left: "12%", top: "24%", delay: "0s", size: "3px" },
  { id: 2, left: "22%", top: "72%", delay: "1.4s", size: "2px" },
  { id: 3, left: "31%", top: "16%", delay: "2.8s", size: "2.5px" },
  { id: 4, left: "74%", top: "20%", delay: "0.7s", size: "3px" },
  { id: 5, left: "84%", top: "64%", delay: "2.1s", size: "2.5px" },
  { id: 6, left: "88%", top: "36%", delay: "3.3s", size: "2px" },
  { id: 7, left: "18%", top: "48%", delay: "4.1s", size: "2px" },
  { id: 8, left: "66%", top: "82%", delay: "1.9s", size: "2.5px" },
];

export default function EnvelopeCard({ config }) {
  // Opening: sealed -> breaking -> opening -> rising -> presenting -> opened
  // Closing: opened -> closing-card -> tucking -> closing-flap -> sealed
  const [phase, setPhase] = useState("sealed");
  const [flapBehind, setFlapBehind] = useState(false);

  // Desktop book spread index:
  // 0 = Closed Front Cover
  // 1 = First Open Spread (Keepsake + Letter)
  // 2..memorySpreads+1 = Memory Spreads (1 photo per page)
  // totalSpreads-1 = Closed Back Cover
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [turnState, setTurnState] = useState(null);

  // Mobile single-page index:
  // 0 = Cover, 1 = Keepsake, 2 = Letter, 3..N = 1 memory per page, N+1 = Back Cover
  const [mobilePageIndex, setMobilePageIndex] = useState(0);
  const [mobileTurnState, setMobileTurnState] = useState(null);

  // Audio state
  const [soundEnabled, setSoundEnabled] = useState(true);
  const bgmRef = useRef(null);
  const bgmStartedRef = useRef(false);

  // Local previews & lightbox
  const [previews, setPreviews] = useState({});
  const [lightboxItem, setLightboxItem] = useState(null);

  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  useEffect(() => {
    const audioEl = bgmRef.current;
    if (!audioEl || !config.audio?.backgroundMusic) return;
    audioEl.volume = config.audio.volume ?? 0.35;
    if (!soundEnabled) {
      audioEl.pause();
    } else if (bgmStartedRef.current) {
      audioEl.play().catch(() => {});
    }
  }, [soundEnabled, config.audio]);

  useEffect(() => {
    return () => {
      Object.values(previews).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previews]);

  useEffect(() => {
    if (!lightboxItem) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxItem]);

  const schedule = (fn, delay) => {
    const id = window.setTimeout(fn, delay);
    timersRef.current.push(id);
  };

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Desktop spreads:
  // 0 = Front Cover
  // 1 = Keepsake (L) + Letter (R)
  // 2.. = Pairs of memories (1 per page!)
  // last = Back Cover
  const memorySpreadCount = Math.ceil(config.memories.length / 2);
  const backCoverSpreadIdx = 2 + memorySpreadCount;
  const totalSpreads = backCoverSpreadIdx + 1;

  // Mobile single-page count
  const totalMobilePages = 4 + config.memories.length;

  const tryStartBgm = () => {
    const audioEl = bgmRef.current;
    if (!audioEl || !config.audio?.backgroundMusic) return;
    bgmStartedRef.current = true;
    if (soundEnabled && audioEl.paused) {
      audioEl.volume = config.audio.volume ?? 0.35;
      audioEl.play().catch(() => {});
    }
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => !prev);
  };

  const handleOpen = () => {
    if (phase !== "sealed") return;
    clearTimers();
    setSpreadIndex(0);
    setMobilePageIndex(0);
    setTurnState(null);
    setMobileTurnState(null);

    tryStartBgm();
    if (soundEnabled) {
      playSealBreakSound();
      window.setTimeout(() => playPageFlipSound(), 1120);
    }

    if (prefersReducedMotion()) {
      setFlapBehind(true);
      setPhase("opened");
      return;
    }

    setPhase("breaking");
    schedule(() => setPhase("opening"), 300);
    schedule(() => setFlapBehind(true), 760);
    schedule(() => setPhase("rising"), 1120);
    schedule(() => setPhase("presenting"), 2300);
    schedule(() => setPhase("opened"), 3050);
  };

  const handleReplay = () => {
    if (phase !== "opened" || turnState || mobileTurnState) return;
    clearTimers();
    setLightboxItem(null);
    setSpreadIndex(0);
    setMobilePageIndex(0);
    setTurnState(null);
    setMobileTurnState(null);

    if (soundEnabled) {
      playPageFlipSound();
    }

    if (prefersReducedMotion()) {
      setFlapBehind(false);
      setPhase("sealed");
      return;
    }

    setPhase("closing-card");
    schedule(() => setPhase("tucking"), 1000);
    schedule(() => setPhase("closing-flap"), 1800);
    schedule(() => setFlapBehind(false), 2220);
    schedule(() => setPhase("sealed"), 2700);
  };

  const handleTurnSpread = (dir) => {
    if (turnState) return;
    const nextIdx = dir === "next" ? spreadIndex + 1 : spreadIndex - 1;
    if (nextIdx < 0 || nextIdx >= totalSpreads) return;

    if (soundEnabled) {
      playPageFlipSound();
    }

    // Cover <-> Open Spread 1 uses the real cover leaf transition;
    // Last Open Spread <-> Back Cover uses the back-cover closing transition;
    // Inner Spreads use the 3D turning sheet!
    const isCoverEdge =
      (spreadIndex === 0 && nextIdx === 1) ||
      (spreadIndex === 1 && nextIdx === 0) ||
      (spreadIndex === backCoverSpreadIdx - 1 && nextIdx === backCoverSpreadIdx) ||
      (spreadIndex === backCoverSpreadIdx && nextIdx === backCoverSpreadIdx - 1);

    if (isCoverEdge || prefersReducedMotion()) {
      setSpreadIndex(nextIdx);
      return;
    }

    setTurnState({ direction: dir, from: spreadIndex, to: nextIdx });
    window.setTimeout(() => {
      setSpreadIndex(nextIdx);
      setTurnState(null);
    }, 720);
  };

  const handleTurnMobile = (dir) => {
    if (mobileTurnState) return;
    const nextIdx = dir === "next" ? mobilePageIndex + 1 : mobilePageIndex - 1;
    if (nextIdx < 0 || nextIdx >= totalMobilePages) return;

    if (soundEnabled) {
      playPageFlipSound();
    }

    if (prefersReducedMotion()) {
      setMobilePageIndex(nextIdx);
      return;
    }

    setMobileTurnState({ direction: dir, from: mobilePageIndex, to: nextIdx });
    window.setTimeout(() => {
      setMobilePageIndex(nextIdx);
      setMobileTurnState(null);
    }, 560);
  };

  const handleFileChange = (id, file) => {
    if (!file) return;
    setPreviews((prev) => {
      if (prev[id]) URL.revokeObjectURL(prev[id]);
      return { ...prev, [id]: URL.createObjectURL(file) };
    });
  };

  const isSealed = phase === "sealed";
  const isBreaking = phase === "breaking";
  const isFlapOpen =
    phase === "opening" ||
    phase === "rising" ||
    phase === "presenting" ||
    phase === "opened" ||
    phase === "closing-card" ||
    phase === "tucking";
  const isCardRising = phase === "rising";
  const isPresenting = phase === "presenting" || phase === "closing-card";
  const isOpened = phase === "opened";
  const isTucking = phase === "tucking";
  const isEnvelopeReceded =
    phase === "presenting" || phase === "opened" || phase === "closing-card";

  // Desktop book state classes
  const isBookOpen = isOpened && spreadIndex >= 1 && spreadIndex < backCoverSpreadIdx;
  const isBackCover = isOpened && spreadIndex === backCoverSpreadIdx;

  // Render desktop left page for open spreads (1 .. backCoverSpreadIdx - 1)
  const renderSpreadLeft = (idx) => {
    if (idx <= 1) {
      return <KeepsakeFrontispiece card={config.card} />;
    }
    const memIdx = (idx - 2) * 2;
    const item = config.memories[memIdx];
    if (!item) return <KeepsakeFrontispiece card={config.card} />;
    return (
      <PhotoBookPage
        item={item}
        pageLabel={`Memory ${memIdx + 1} of ${config.memories.length}`}
        previews={previews}
        onFileChange={handleFileChange}
        onOpenLightbox={setLightboxItem}
      />
    );
  };

  // Render desktop right page for open spreads (1 .. backCoverSpreadIdx - 1)
  const renderSpreadRight = (idx) => {
    if (idx <= 1) {
      return <LetterPage card={config.card} senderName={config.senderName} />;
    }
    const memIdx = (idx - 2) * 2 + 1;
    const item = config.memories[memIdx];
    if (!item) {
      return <KeepsakeFrontispiece card={config.card} />;
    }
    return (
      <PhotoBookPage
        item={item}
        pageLabel={`Memory ${memIdx + 1} of ${config.memories.length}`}
        previews={previews}
        onFileChange={handleFileChange}
        onOpenLightbox={setLightboxItem}
      />
    );
  };

  // Static pages during inner spread turns
  const activeSpreadForLeft = turnState?.direction === "prev" ? turnState.to : spreadIndex;
  const activeSpreadForRight = turnState?.direction === "next" ? turnState.to : spreadIndex;
  const turningFrontIdx = turnState?.direction === "next" ? turnState.from : turnState?.to;
  const turningBackIdx = turnState?.direction === "next" ? turnState.to : turnState?.from;

  const renderMobilePage = (idx = mobilePageIndex) => {
    if (idx === 0) return <CardCoverArt card={config.card} />;
    if (idx === 1) return <KeepsakeFrontispiece card={config.card} />;
    if (idx === 2) return <LetterPage card={config.card} senderName={config.senderName} />;
    const memIdx = idx - 3;
    if (memIdx < config.memories.length) {
      return (
        <PhotoBookPage
          item={config.memories[memIdx]}
          pageLabel={`Memory ${memIdx + 1} of ${config.memories.length}`}
          previews={previews}
          onFileChange={handleFileChange}
          onOpenLightbox={setLightboxItem}
        />
      );
    }
    return <CardBackCover card={config.card} />;
  };

  const mobileBaseIdx =
    mobileTurnState?.direction === "next" ? mobileTurnState.to : mobilePageIndex;
  const mobileFlipIdx =
    mobileTurnState?.direction === "next" ? mobileTurnState.from : mobileTurnState?.to;

  const activeLightboxSrc = lightboxItem
    ? previews[lightboxItem.id] || lightboxItem.image
    : "";

  return (
    <section
      className={`envelope-stage phase-${phase}`}
      aria-label="Birthday photobook envelope"
    >
      <div className="stage-ambient-glow" aria-hidden="true" />
      <div className="stage-vignette" aria-hidden="true" />

      <div className="ambient-motes" aria-hidden="true">
        {AMBIENT_MOTES.map((m) => (
          <span
            key={m.id}
            className="ambient-mote"
            style={{
              left: m.left,
              top: m.top,
              width: m.size,
              height: m.size,
              animationDelay: m.delay,
            }}
          />
        ))}
      </div>

      <CornerFiligree className="stage-corner sc-tl" />
      <CornerFiligree className="stage-corner sc-tr" />
      <CornerFiligree className="stage-corner sc-bl" />
      <CornerFiligree className="stage-corner sc-br" />

      {config.audio?.backgroundMusic && (
        <audio ref={bgmRef} src={config.audio.backgroundMusic} loop preload="none" />
      )}

      <button
        type="button"
        className={`sound-toggle ${soundEnabled ? "is-on" : "is-muted"}`}
        onClick={handleToggleSound}
        aria-pressed={soundEnabled}
        aria-label={soundEnabled ? "Mute sound and music" : "Unmute sound and music"}
      >
        <svg viewBox="0 0 24 24" className="sound-icon" aria-hidden="true">
          <path
            d="M11 5 L6 9 H2 V15 H6 L11 19 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {soundEnabled ? (
            <>
              <path d="M15.5 8.5 A5 5 0 0 1 15.5 15.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M18.5 5.8 A9 9 0 0 1 18.5 18.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </>
          ) : (
            <path d="M16 9 L21 15 M21 9 L16 15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          )}
        </svg>
        <span>{soundEnabled ? "Sound On" : "Muted"}</span>
      </button>

      <header className={`stage-header ${!isSealed ? "is-hidden" : ""}`}>
        <p className="stage-eyebrow">{config.eyebrow}</p>
        <h1 className="stage-recipient">{config.recipientName}</h1>
        {config.senderName ? (
          <p className="stage-sender">from {config.senderName}</p>
        ) : (
          <div className="stage-header-ornament" aria-hidden="true">
            <span />
            <span className="ornament-star">✦</span>
            <span />
          </div>
        )}
      </header>

      <div className="envelope-theater">
        <svg className="svg-defs-hidden" aria-hidden="true">
          <defs>
            <filter id="parchmentGrain" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.92" numOctaves="3" seed="11" stitchTiles="stitch" result="noise" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.42  0 0 0 0 0.34  0 0 0 0 0.22  0 0 0 0.11 0"
                in="noise"
              />
            </filter>

            <pattern id={LINER_PATTERN_ID} width="32" height="36" patternUnits="userSpaceOnUse">
              <rect width="32" height="36" fill="#201d34" />
              <path d="M16 4 L22 18 L16 32 L10 18 Z" fill="none" stroke="#cfa85e" strokeWidth="0.85" opacity="0.65" />
              <path
                d="M16 12.5 L17.3 16.7 L21.5 18 L17.3 19.3 L16 23.5 L14.7 19.3 L10.5 18 L14.7 16.7 Z"
                fill="#e2be74"
                opacity="0.52"
              />
              <circle cx="0" cy="0" r="0.9" fill="#d9b66b" opacity="0.4" />
              <circle cx="32" cy="0" r="0.9" fill="#d9b66b" opacity="0.4" />
              <circle cx="0" cy="36" r="0.9" fill="#d9b66b" opacity="0.4" />
              <circle cx="32" cy="36" r="0.9" fill="#d9b66b" opacity="0.4" />
            </pattern>

            <linearGradient id="parchmentBackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#26223c" />
              <stop offset="100%" stopColor="#161425" />
            </linearGradient>
            <linearGradient id="parchmentFlapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#f5ecda" />
              <stop offset="68%" stopColor="#ece0c5" />
              <stop offset="100%" stopColor="#dfd0ae" />
            </linearGradient>
            <linearGradient id="parchmentLeftGrad" x1="0%" y1="0%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#f0e5ce" />
              <stop offset="100%" stopColor="#e2d3b3" />
            </linearGradient>
            <linearGradient id="parchmentRightGrad" x1="100%" y1="0%" x2="0%" y2="50%">
              <stop offset="0%" stopColor="#eee2c8" />
              <stop offset="100%" stopColor="#dfd0ae" />
            </linearGradient>
            <linearGradient id="parchmentBottomGrad" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#f4ebda" />
              <stop offset="100%" stopColor="#e4d6b6" />
            </linearGradient>
            <linearGradient id="antiqueGoldLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#b98a38" />
              <stop offset="48%" stopColor="#d9b466" />
              <stop offset="100%" stopColor="#9c7029" />
            </linearGradient>
          </defs>
        </svg>

        <div
          className={`envelope ${isFlapOpen ? "is-flap-open" : ""} ${
            isEnvelopeReceded ? "is-receded" : ""
          }`}
        >
          <div className="envelope-ground-shadow" aria-hidden="true" />

          <div className="envelope-back" aria-hidden="true">
            <svg viewBox="0 0 520 336" preserveAspectRatio="none" className="envelope-svg">
              <rect x="1" y="1" width="518" height="334" rx="8" fill={`url(#${LINER_PATTERN_ID})`} />
              <rect x="1" y="1" width="518" height="334" rx="8" fill="url(#parchmentBackGrad)" opacity="0.24" />
            </svg>
          </div>

          <div
            className={`bifold-card-rig ${isCardRising ? "is-rising" : ""} ${
              isPresenting ? "is-presenting" : ""
            } ${isOpened ? "is-opened" : ""} ${isBookOpen ? "is-book-open" : ""} ${
              isBackCover ? "is-back-cover" : ""
            } ${isTucking ? "is-tucking" : ""}`}
          >
            {isOpened && (
              <div className="card-burst-sparkles" aria-hidden="true">
                {SPARKLE_BURST.map((sp) => (
                  <span
                    key={sp.id}
                    className="burst-star"
                    style={{
                      "--tx": sp.x,
                      "--ty": sp.y,
                      "--scale": sp.s,
                      animationDelay: sp.d,
                    }}
                  >
                    ✦
                  </span>
                ))}
              </div>
            )}

            <div className="bifold-book">
              {/* Desktop Book Spreads */}
              <div className="desktop-book-wrap">
                {/* Static Right Page (and Mobile Single-Page View) */}
                <div className="card-page card-page-right" aria-hidden={!isOpened}>
                  {renderSpreadRight(activeSpreadForRight)}
                </div>

                {/* Front Cover Leaf: Front = Cover Art, Back = Left Page of Open Spread */}
                <div className="card-leaf">
                  <div className="card-leaf-face card-leaf-front">
                    <CardCoverArt card={config.card} />
                  </div>
                  <div className="card-leaf-face card-leaf-back" aria-hidden={!isBookOpen}>
                    {renderSpreadLeft(activeSpreadForLeft)}
                  </div>
                </div>

                {/* Back Cover Leaf (folds over from right to left to close onto Back Cover) */}
                <div
                  className={`back-cover-leaf ${isBackCover ? "is-closed-back" : ""}`}
                  aria-hidden={!isBackCover}
                >
                  <div className="back-cover-face back-cover-front">
                    {renderSpreadRight(backCoverSpreadIdx - 1)}
                  </div>
                  <div className="back-cover-face back-cover-back">
                    <CardBackCover card={config.card} />
                  </div>
                </div>

                {/* 3D Turning Page Sheet for inner spreads */}
                {turnState && isOpened && (
                  <div
                    key={`${turnState.direction}-${turnState.from}-${turnState.to}`}
                    className={`turning-sheet is-${turnState.direction}`}
                    aria-hidden="true"
                  >
                    <div className="turning-sheet-face turning-sheet-front">
                      {renderSpreadRight(turningFrontIdx)}
                    </div>
                    <div className="turning-sheet-face turning-sheet-back">
                      {renderSpreadLeft(turningBackIdx)}
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Single-Page View */}
              <div className="mobile-book-wrap">
                <div className="card-single-page">
                  {isOpened ? renderMobilePage(mobileBaseIdx) : <CardCoverArt card={config.card} />}

                  {mobileTurnState && isOpened && (
                    <div
                      key={`m-${mobileTurnState.direction}-${mobileTurnState.from}-${mobileTurnState.to}`}
                      className={`mobile-turning-sheet is-${mobileTurnState.direction}`}
                      aria-hidden="true"
                    >
                      {renderMobilePage(mobileFlipIdx)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="envelope-pocket" aria-hidden="true">
            <svg viewBox="0 0 520 336" preserveAspectRatio="none" className="envelope-svg">
              <path
                d="M1 8 Q1 1 9 1 L262 178 Q265 180 262 183 L9 335 Q1 335 1 327 Z"
                fill="url(#parchmentLeftGrad)"
                stroke="rgba(130, 102, 58, 0.25)"
                strokeWidth="0.9"
              />
              <path
                d="M519 8 Q519 1 511 1 L258 178 Q255 180 258 183 L511 335 Q519 335 519 327 Z"
                fill="url(#parchmentRightGrad)"
                stroke="rgba(130, 102, 58, 0.25)"
                strokeWidth="0.9"
              />
              <path
                d="M0 336 L252 156 Q260 150 268 156 L520 336 Z"
                fill="rgba(72, 50, 22, 0.22)"
                transform="translate(0 -3)"
              />
              <path
                d="M3 335 Q1 335 1 332 L252 158 Q260 152 268 158 L519 332 Q519 335 517 335 Z"
                fill="url(#parchmentBottomGrad)"
                stroke="rgba(168, 134, 72, 0.42)"
                strokeWidth="1.1"
              />
              <path
                d="M1 8 Q1 1 9 1 L260 176 L511 1 Q519 1 519 8 L519 327 Q519 335 511 335 L9 335 Q1 335 1 327 Z"
                filter="url(#parchmentGrain)"
                opacity="0.85"
              />
              <path
                d="M1 8 L1 327 Q1 335 9 335 L511 335 Q519 335 519 327 L519 8"
                fill="none"
                stroke="rgba(168, 134, 72, 0.42)"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          <div
            className={`envelope-flap-wrap ${isFlapOpen ? "is-open" : ""} ${
              flapBehind ? "is-behind" : ""
            }`}
            aria-hidden="true"
          >
            <div className="envelope-flap-face envelope-flap-front">
              <svg viewBox="0 0 520 206" preserveAspectRatio="none" className="envelope-svg">
                <path
                  d="M2 8 Q2 2 10 2 L510 2 Q518 2 518 8 L272 198 Q260 206 248 198 Z"
                  fill="rgba(54, 34, 14, 0.24)"
                />
                <path
                  d="M2 8 Q2 1 10 1 L510 1 Q518 1 518 8 L272 193 Q260 201 248 193 Z"
                  fill="url(#parchmentFlapGrad)"
                  stroke="rgba(160, 125, 62, 0.42)"
                  strokeWidth="1.1"
                />
                <path
                  d="M2 8 Q2 1 10 1 L510 1 Q518 1 518 8 L272 193 Q260 201 248 193 Z"
                  filter="url(#parchmentGrain)"
                  opacity="0.88"
                />
                <path d="M14 2 L252 184 Q260 190 268 184 L506 2" fill="none" stroke="url(#antiqueGoldLine)" strokeWidth="1.35" opacity="0.9" />
                <path d="M26 2 L254 176 Q260 181 266 176 L494 2" fill="none" stroke="url(#antiqueGoldLine)" strokeWidth="0.95" opacity="0.72" />

                <g transform="translate(260 72)" stroke="url(#antiqueGoldLine)" fill="none" strokeLinecap="round">
                  <path d="M0 -24 L4.8 -4.8 L24 0 L4.8 4.8 L0 24 L-4.8 4.8 L-24 0 L-4.8 -4.8 Z" strokeWidth="1.25" />
                  <circle cx="0" cy="0" r="10.5" strokeWidth="0.95" strokeDasharray="1.8 3" />
                  <circle cx="0" cy="0" r="2.2" fill="#b98a38" stroke="none" />
                  <path d="M-28 0 Q-50 -10 -70 0 Q-54 8 -34 2" strokeWidth="1.15" />
                  <path d="M-48 -2 C-52 -10 -44 -14 -40 -6" strokeWidth="0.95" />
                  <circle cx="-75" cy="0" r="1.5" fill="#b98a38" stroke="none" />
                  <path d="M28 0 Q50 -10 70 0 Q54 8 34 2" strokeWidth="1.15" />
                  <path d="M48 -2 C52 -10 44 -14 40 -6" strokeWidth="0.95" />
                  <circle cx="75" cy="0" r="1.5" fill="#b98a38" stroke="none" />
                </g>
              </svg>
            </div>

            <div className="envelope-flap-face envelope-flap-back">
              <svg viewBox="0 0 520 206" preserveAspectRatio="none" className="envelope-svg">
                <path
                  d="M2 198 Q2 205 10 205 L510 205 Q518 205 518 198 L272 13 Q260 5 248 13 Z"
                  fill={`url(#${LINER_PATTERN_ID})`}
                  stroke="rgba(212, 174, 96, 0.55)"
                  strokeWidth="1.2"
                />
                <path
                  d="M14 204 L252 22 Q260 16 268 22 L506 204"
                  fill="none"
                  stroke="rgba(212, 174, 96, 0.48)"
                  strokeWidth="1"
                />
              </svg>
            </div>
          </div>

          {!isFlapOpen && (
            <div className="envelope-seal-anchor">
              <WaxSeal
                initial={config.sealInitial}
                onClick={handleOpen}
                disabled={!isSealed}
                isBreaking={isBreaking}
              />
            </div>
          )}
        </div>

        <div className={`stage-hint ${!isSealed ? "is-hidden" : ""}`}>
          <span className="hint-line" aria-hidden="true" />
          <button
            type="button"
            className="hint-button"
            onClick={handleOpen}
            tabIndex={isSealed ? 0 : -1}
          >
            {config.hintText}
          </button>
          <span className="hint-line" aria-hidden="true" />
        </div>
      </div>

      {/* Book Navigation & Replay */}
      <div className={`opened-actions ${isOpened ? "is-visible" : ""}`}>
        <button
          type="button"
          className="action-btn action-btn-ghost"
          onClick={handleReplay}
        >
          Seal &amp; replay
        </button>

        {/* Desktop spread navigation */}
        <div className="spread-nav desktop-only-nav">
          <button
            type="button"
            className="action-btn action-btn-ghost"
            onClick={() => handleTurnSpread("prev")}
            disabled={spreadIndex === 0 || Boolean(turnState)}
          >
            ← Previous
          </button>
          <span className="spread-indicator">
            {spreadIndex + 1} / {totalSpreads}
          </span>
          <button
            type="button"
            className="action-btn action-btn-gold"
            onClick={() => handleTurnSpread("next")}
            disabled={spreadIndex === totalSpreads - 1 || Boolean(turnState)}
          >
            {spreadIndex === 0
              ? "Open book →"
              : spreadIndex === backCoverSpreadIdx - 1
                ? "Close book →"
                : "Next page →"}
          </button>
        </div>

        {/* Mobile single-page navigation */}
        <div className="spread-nav mobile-only-nav">
          <button
            type="button"
            className="action-btn action-btn-ghost"
            onClick={() => handleTurnMobile("prev")}
            disabled={mobilePageIndex === 0 || Boolean(mobileTurnState)}
          >
            ← Prev
          </button>
          <span className="spread-indicator">
            {mobilePageIndex + 1} / {totalMobilePages}
          </span>
          <button
            type="button"
            className="action-btn action-btn-gold"
            onClick={() => handleTurnMobile("next")}
            disabled={mobilePageIndex === totalMobilePages - 1 || Boolean(mobileTurnState)}
          >
            {mobilePageIndex === 0
              ? "Open →"
              : mobilePageIndex === 2
                ? "Memories →"
                : "Next →"}
          </button>
        </div>
      </div>

      {lightboxItem && activeLightboxSrc && (
        <div
          className="memory-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.caption}
          onClick={() => setLightboxItem(null)}
        >
          <div className="memory-lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photo"
            >
              ✕
            </button>
            <img src={activeLightboxSrc} alt={lightboxItem.caption} className="lightbox-img" />
            <div className="lightbox-meta">
              <p className="lightbox-caption">{lightboxItem.caption}</p>
              {lightboxItem.note ? <p className="lightbox-note">{lightboxItem.note}</p> : null}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
