/* Casefile: Interrogation Noir — JSON-Driven PWA Engine */
(() => {
  'use strict';

  function injectNovelStyles() {
    if (document.getElementById('s3-novel-styles')) return;
    const style = document.createElement('style');
    style.id = 's3-novel-styles';
    style.textContent = `
      .novel-hud {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 6px;
        background: #14171c;
        border: 1px solid #2b303a;
        border-left: 3px solid #b8955a;
        border-radius: 10px;
        padding: 10px 12px;
        margin-bottom: 14px;
        font-size: 11.5px;
      }
      .novel-hud-item { display: flex; flex-direction: column; gap: 2px; }
      .novel-hud-key { color: #8c939e; font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.1em; }
      .novel-hud-val { color: #e8ecf1; font-weight: 600; }
      .novel-hud-val.danger { color: #e06c75; }
      .novel-hud-val.daylight { color: #e5c07b; }
      .map-list { display: flex; flex-direction: column; gap: 10px; }
      .map-card {
        width: 100%;
        text-align: left;
        background: #161920;
        border: 1px solid #292e38;
        border-radius: 12px;
        padding: 12px 14px;
        color: #e6e9ef;
        cursor: pointer;
        transition: border-color 0.15s ease, transform 0.1s ease;
      }
      .map-card.current { border-color: #b8955a; background: #1c1f27; }
      .map-card.locked { opacity: 0.52; cursor: not-allowed; background: #111318; }
      .map-card.patrol-hot { border-color: #a85656; }
      .map-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 4px; }
      .map-act { font-size: 10px; text-transform: uppercase; letter-spacing: 0.12em; color: #b8955a; font-weight: 600; }
      .map-badge { font-size: 9.5px; padding: 2px 7px; border-radius: 99px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; }
      .map-badge.here { background: rgba(184,149,90,0.2); color: #e5c07b; }
      .map-badge.open { background: rgba(74,222,128,0.14); color: #4ade80; }
      .map-badge.locked { background: rgba(148,163,184,0.14); color: #94a3b8; }
      .map-badge.hot { background: rgba(224,108,117,0.2); color: #e06c75; }
      .map-title { font-family: Georgia, serif; font-size: 15.5px; margin-bottom: 2px; }
      .map-sub { font-size: 12px; color: #9aa0a8; }
      .map-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }
      .doc-card {
        background: #161920;
        border: 1px solid #292e38;
        border-radius: 12px;
        padding: 13px 14px;
        margin-bottom: 10px;
      }
      .doc-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
      .doc-name { font-family: Georgia, serif; font-size: 15.5px; color: #f0f2f5; }
      .doc-spec { font-size: 11.5px; color: #9aa0a8; margin-bottom: 8px; }
      .annoy-pips { display: flex; gap: 4px; align-items: center; font-size: 10px; color: #9aa0a8; }
      .annoy-pip { width: 8px; height: 8px; border-radius: 50%; background: #2c323d; }
      .annoy-pip.lit { background: #e06c75; }
      .rec-timer-bar { height: 6px; background: #2a2f3a; border-radius: 99px; overflow: hidden; margin: 12px 0; }
      .rec-timer-fill { height: 100%; background: #e06c75; transition: width 0.25s linear; }
      .judge-verdict-card {
        background: #14171d;
        border: 1px solid #3a3123;
        border-top: 3px solid #b8955a;
        border-radius: 12px;
        padding: 16px;
        margin-top: 14px;
        margin-bottom: 14px;
      }
      .judge-court {
        font-size: 10px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #b8955a;
        font-weight: 700;
        margin-bottom: 4px;
      }
      .judge-title {
        font-family: Georgia, serif;
        font-size: 17px;
        color: #f3efe6;
        margin: 0 0 10px 0;
      }
      .judge-speech {
        font-family: Georgia, serif;
        font-style: italic;
        font-size: 13.5px;
        line-height: 1.55;
        color: #e2dfd7;
        border-left: 2px solid #b8955a;
        padding-left: 12px;
        margin: 0 0 12px 0;
      }
      .judge-orders {
        margin: 0 0 12px 0;
        padding-left: 18px;
        font-size: 12.5px;
        line-height: 1.5;
        color: #cfd5de;
      }
      .judge-orders li { margin-bottom: 6px; }
      .judge-closing {
        font-family: Georgia, serif;
        font-size: 13px;
        color: #e5c07b;
        font-weight: 600;
        margin: 0 0 4px 0;
      }
      .judge-sign {
        font-size: 11px;
        color: #9aa0a8;
        text-align: right;
        letter-spacing: 0.04em;
      }
    `;
    document.head.appendChild(style);
  }


  // Shadow Fight 2–inspired high-contrast black bust silhouettes (head to chest)
  const SILHOUETTES = {
    clara: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Elegant updo bun -->
        <circle cx="62" cy="24" r="10"/>
        <path d="M46 42 C46 25, 76 25, 76 42 C77 54, 72 64, 60 66 C48 64, 45 54, 46 42 Z"/>
        <!-- Loose hair contour -->
        <path d="M46 39 C42 46, 44 55, 48 59 C47 51, 48 45, 50 41 Z"/>
        <!-- Slender neck -->
        <path d="M54 62 L66 62 L68 78 L52 78 Z"/>
        <!-- Structured turtleneck & tailored cardigan shoulders -->
        <path d="M22 140 C24 106, 36 86, 51 80 L69 80 C84 86, 96 106, 98 140 Z"/>
        <path d="M49 77 L71 77 L73 86 L47 86 Z"/>
      </g>
    </svg>`,

    julian: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Slicked-back hair & strong jaw -->
        <path d="M44 36 C44 21, 76 20, 77 35 C79 44, 76 58, 69 64 C65 67, 55 67, 51 64 C44 58, 42 45, 44 36 Z"/>
        <path d="M43 35 C47 26, 62 21, 78 29 C74 23, 55 19, 44 29 Z"/>
        <!-- Neck -->
        <path d="M51 62 L69 62 L72 79 L48 79 Z"/>
        <!-- Broad tailored suit shoulders & upturned lapels -->
        <path d="M12 140 C15 102, 29 84, 47 78 L73 78 C91 84, 105 102, 108 140 Z"/>
        <path d="M44 76 L54 96 L48 78 Z"/>
        <path d="M76 76 L66 96 L72 78 Z"/>
      </g>
    </svg>`,

    evelyn: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Structured chin-length bob -->
        <path d="M39 46 C39 24, 81 24, 81 46 C82 59, 80 68, 74 71 L68 65 C65 68, 55 68, 52 65 L46 71 C40 68, 38 59, 39 46 Z"/>
        <!-- Subtle glasses frame edge silhouette -->
        <rect x="41" y="45" width="38" height="3.2" rx="1.5"/>
        <!-- Neck -->
        <path d="M53 64 L67 64 L69 80 L51 80 Z"/>
        <!-- High-collar physician coat -->
        <path d="M21 140 C24 106, 35 86, 50 79 L70 79 C85 86, 96 106, 99 140 Z"/>
        <path d="M46 76 L53 84 L50 88 L43 81 Z"/>
        <path d="M74 76 L67 84 L70 88 L77 81 Z"/>
      </g>
    </svg>`,

    marcus: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Short rugged hair & square jaw -->
        <path d="M44 37 C44 23, 76 23, 76 37 L77 52 C77 61, 71 67, 60 67 C49 67, 43 61, 43 52 Z"/>
        <!-- Thick neck -->
        <path d="M49 63 L71 63 L75 80 L45 80 Z"/>
        <!-- Heavy upturned work-jacket collar & broad shoulders -->
        <path d="M10 140 C13 100, 26 83, 44 77 L76 77 C94 83, 107 100, 110 140 Z"/>
        <path d="M41 72 L52 84 L44 86 L36 77 Z"/>
        <path d="M79 72 L68 84 L76 86 L84 77 Z"/>
      </g>
    </svg>`,

    leo: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Smaller youthful proportions, messy hair tuft -->
        <path d="M47 56 C47 41, 73 41, 73 56 C73 67, 68 74, 60 75 C52 74, 47 67, 47 56 Z"/>
        <path d="M48 47 C51 39, 57 38, 61 42 C64 37, 71 40, 72 47 Z"/>
        <!-- Neck -->
        <path d="M55 73 L65 73 L66 86 L54 86 Z"/>
        <!-- Collared sweater & smaller shoulders -->
        <path d="M29 140 C31 112, 40 93, 53 86 L67 86 C80 93, 89 112, 91 140 Z"/>
      </g>
    </svg>`,

    nadia: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Sharp angled bob & composed executive posture -->
        <path d="M42 42 C42 22, 78 22, 78 42 C79 54, 75 64, 69 68 L65 64 C62 66, 58 66, 55 64 L51 68 C45 64, 41 54, 42 42 Z"/>
        <path d="M54 63 L66 63 L68 79 L52 79 Z"/>
        <!-- Tailored charcoal evening jacket with sharp lapels -->
        <path d="M18 140 C21 104, 33 85, 49 79 L71 79 C87 85, 99 104, 102 140 Z"/>
        <path d="M46 77 L56 98 L49 80 Z"/>
        <path d="M74 77 L64 98 L71 80 Z"/>
      </g>
    </svg>`,

    victor: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Parted executive hair & squared jaw -->
        <path d="M43 37 C43 21, 77 21, 77 37 C78 49, 75 60, 68 65 C64 68, 56 68, 52 65 C45 60, 42 49, 43 37 Z"/>
        <path d="M42 34 C46 23, 66 19, 78 30 C71 24, 52 24, 42 34 Z"/>
        <path d="M50 63 L70 63 L73 80 L47 80 Z"/>
        <!-- Broad legal suit shoulders & tie silhouette -->
        <path d="M12 140 C15 101, 28 84, 46 78 L74 78 C92 84, 105 101, 108 140 Z"/>
      </g>
    </svg>`,

    aris: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Close-cropped military cut & angular brow -->
        <path d="M44 35 C44 21, 76 21, 76 35 L77 51 C77 60, 71 66, 60 67 C49 66, 43 60, 43 51 Z"/>
        <path d="M49 63 L71 63 L74 80 L46 80 Z"/>
        <!-- Broad imposing shoulders & high mock-neck under jacket -->
        <path d="M9 140 C12 99, 25 82, 44 76 L76 76 C95 82, 108 99, 111 140 Z"/>
        <path d="M48 73 L72 73 L74 84 L46 84 Z"/>
      </g>
    </svg>`,

    sonia: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Low sleek ponytail & subtle glasses -->
        <path d="M45 43 C45 24, 75 24, 75 43 C76 54, 71 63, 60 65 C49 63, 44 54, 45 43 Z"/>
        <path d="M72 48 C81 51, 83 62, 78 72 C74 64, 74 56, 71 52 Z"/>
        <rect x="44" y="44" width="32" height="3" rx="1.4"/>
        <path d="M54 62 L66 62 L67 79 L53 79 Z"/>
        <!-- Fitted blazer shoulders -->
        <path d="M23 140 C26 107, 37 87, 51 80 L69 80 C83 87, 94 107, 97 140 Z"/>
      </g>
    </svg>`,

    toby: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Youthful tousled hair & lean frame -->
        <path d="M46 44 C45 27, 75 26, 75 44 C75 56, 70 64, 60 66 C50 64, 46 56, 46 44 Z"/>
        <path d="M45 36 C49 25, 58 23, 63 27 C67 23, 74 27, 76 36 C71 31, 55 30, 45 36 Z"/>
        <path d="M54 63 L66 63 L67 80 L53 80 Z"/>
        <!-- Catering vest & collared shirt -->
        <path d="M22 140 C25 106, 36 86, 51 80 L69 80 C84 86, 95 106, 98 140 Z"/>
      </g>
    </svg>`,

    priya: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Sleek shoulder-length hair swept back -->
        <path d="M43 43 C43 22, 77 22, 77 43 C79 56, 77 69, 71 75 L66 66 C63 68, 57 68, 54 66 L49 75 C43 69, 41 56, 43 43 Z"/>
        <path d="M54 64 L66 64 L68 80 L52 80 Z"/>
        <!-- Structured wool coat collar & tailored shoulders -->
        <path d="M17 140 C20 104, 33 84, 49 78 L71 78 C87 84, 100 104, 103 140 Z"/>
        <path d="M44 74 L55 96 L48 79 Z"/>
        <path d="M76 74 L65 96 L72 79 Z"/>
      </g>
    </svg>`,

    darius: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Close-cropped fade & strong jawline -->
        <path d="M45 36 C45 21, 75 21, 75 36 L76 51 C76 60, 70 67, 60 67 C50 67, 44 60, 44 51 Z"/>
        <path d="M50 63 L70 63 L73 80 L47 80 Z"/>
        <!-- High turtleneck under tailored overcoat -->
        <path d="M12 140 C15 101, 28 83, 46 77 L74 77 C92 83, 105 101, 108 140 Z"/>
        <path d="M48 73 L72 73 L73 84 L47 84 Z"/>
      </g>
    </svg>`,

    elena: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- High chignon / swept executive updo -->
        <ellipse cx="60" cy="23" rx="11" ry="8"/>
        <path d="M45 43 C45 25, 75 25, 75 43 C76 55, 71 64, 60 66 C49 64, 44 55, 45 43 Z"/>
        <path d="M54 63 L66 63 L68 79 L52 79 Z"/>
        <!-- Trench coat upturned storm collar -->
        <path d="M16 140 C19 103, 32 83, 48 77 L72 77 C88 83, 101 103, 104 140 Z"/>
        <path d="M40 71 L53 86 L44 88 L35 76 Z"/>
        <path d="M80 71 L67 86 L76 88 L85 76 Z"/>
      </g>
    </svg>`,

    mireille: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Soft cropped waves & wire-rimmed reading glasses -->
        <path d="M41 44 C41 24, 79 24, 79 44 C80 55, 76 64, 68 67 L60 66 L52 67 C44 64, 40 55, 41 44 Z"/>
        <rect x="43" y="45" width="34" height="2.6" rx="1.2"/>
        <path d="M53 63 L67 63 L69 79 L51 79 Z"/>
        <!-- Draped travel shawl over knit cardigan -->
        <path d="M19 140 C22 105, 34 85, 49 79 L71 79 C86 85, 98 105, 101 140 Z"/>
        <path d="M36 84 C46 96, 74 96, 84 84 L88 94 C74 106, 46 106, 32 94 Z"/>
      </g>
    </svg>`,

    benoit: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Neat side-parted attendant hair -->
        <path d="M45 38 C45 23, 75 23, 75 38 C76 50, 72 61, 66 65 C63 67, 57 67, 54 65 C48 61, 44 50, 45 38 Z"/>
        <path d="M53 63 L67 63 L69 79 L51 79 Z"/>
        <!-- Crisp sleeper attendant uniform vest & collar -->
        <path d="M19 140 C22 105, 34 85, 50 79 L70 79 C86 85, 98 105, 101 140 Z"/>
      </g>
    </svg>`,

    sora: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M42 42 C42 22, 78 22, 78 42 C79 55, 76 66, 70 71 L65 65 C62 67, 58 67, 55 65 L50 71 C44 66, 41 55, 42 42 Z"/>
        <path d="M54 63 L66 63 L68 79 L52 79 Z"/>
        <path d="M21 140 C24 106, 35 86, 50 79 L70 79 C85 86, 96 106, 99 140 Z"/>
        <path d="M48 74 L72 74 L73 84 L47 84 Z"/>
      </g>
    </svg>`,

    gideon: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M43 36 C43 20, 77 20, 77 36 C78 48, 75 60, 68 65 C64 68, 56 68, 52 65 C45 60, 42 48, 43 36 Z"/>
        <path d="M50 63 L70 63 L73 80 L47 80 Z"/>
        <path d="M11 140 C14 100, 27 83, 45 77 L75 77 C93 83, 106 100, 109 140 Z"/>
        <path d="M44 76 L55 98 L48 79 Z"/>
        <path d="M76 76 L65 98 L72 79 Z"/>
      </g>
    </svg>`,

    camille: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <circle cx="60" cy="22" r="9"/>
        <path d="M44 43 C44 25, 76 25, 76 43 C77 55, 72 64, 60 66 C48 64, 43 55, 44 43 Z"/>
        <path d="M54 63 L66 63 L68 79 L52 79 Z"/>
        <path d="M18 140 C21 104, 34 84, 50 78 L70 78 C86 84, 99 104, 102 140 Z"/>
      </g>
    </svg>`,

    hannah: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M43 44 C43 24, 77 24, 77 44 C78 56, 74 65, 67 68 L60 66 L53 68 C46 65, 42 56, 43 44 Z"/>
        <rect x="43" y="45" width="34" height="3" rx="1.3"/>
        <path d="M53 63 L67 63 L69 79 L51 79 Z"/>
        <path d="M19 140 C22 105, 34 85, 50 79 L70 79 C86 85, 98 105, 101 140 Z"/>
      </g>
    </svg>`,

    tessa: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M44 42 C44 24, 76 24, 76 42 C76 54, 71 64, 60 66 C49 64, 44 54, 44 42 Z"/>
        <path d="M72 46 C80 49, 82 58, 77 67 C73 60, 73 53, 71 49 Z"/>
        <path d="M53 63 L67 63 L69 79 L51 79 Z"/>
        <path d="M17 140 C20 104, 32 84, 49 78 L71 78 C88 84, 100 104, 103 140 Z"/>
      </g>
    </svg>`,

    ingrid: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M43 43 C43 23, 77 23, 77 43 C78 56, 74 66, 68 70 L60 67 L52 70 C46 66, 42 56, 43 43 Z"/>
        <path d="M53 63 L67 63 L70 80 L50 80 Z"/>
        <!-- Heavy thermal parka hood collar -->
        <path d="M12 140 C15 100, 27 81, 44 74 L76 74 C93 81, 105 100, 108 140 Z"/>
        <path d="M38 72 C44 84, 76 84, 82 72 L86 84 C74 96, 46 96, 34 84 Z"/>
      </g>
    </svg>`,

    rohan: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M44 38 C44 22, 76 22, 76 38 C76 50, 72 62, 65 66 C62 68, 58 68, 55 66 C48 62, 44 50, 44 38 Z"/>
        <path d="M51 63 L69 63 L72 80 L48 80 Z"/>
        <path d="M12 140 C15 100, 27 82, 45 75 L75 75 C93 82, 105 100, 108 140 Z"/>
      </g>
    </svg>`,

    tomas: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M43 37 C43 21, 77 21, 77 37 L77 52 C77 61, 71 67, 60 67 C49 67, 43 61, 43 52 Z"/>
        <path d="M50 63 L70 63 L73 80 L47 80 Z"/>
        <path d="M11 140 C14 100, 26 82, 44 75 L76 75 C94 82, 106 100, 109 140 Z"/>
      </g>
    </svg>`,

    callum: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M44 39 C44 23, 76 23, 76 39 C76 51, 71 62, 60 66 C49 62, 44 51, 44 39 Z"/>
        <path d="M51 63 L69 63 L72 80 L48 80 Z"/>
        <path d="M16 140 C19 103, 32 84, 48 78 L72 78 C88 84, 101 103, 104 140 Z"/>
      </g>
    </svg>`,

    maeve: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M42 44 C42 24, 78 24, 78 44 C80 57, 77 68, 71 74 L65 66 C62 68, 58 68, 55 66 L49 74 C43 68, 40 57, 42 44 Z"/>
        <path d="M54 63 L66 63 L68 79 L52 79 Z"/>
        <path d="M22 140 C25 106, 36 86, 51 80 L69 80 C84 86, 95 106, 98 140 Z"/>
      </g>
    </svg>`,

    rachel: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M43 43 C43 23, 77 23, 77 43 C78 55, 74 65, 68 69 L60 66 L52 69 C46 65, 42 55, 43 43 Z"/>
        <path d="M53 63 L67 63 L69 79 L51 79 Z"/>
        <!-- Zip hoodie collar -->
        <path d="M18 140 C21 104, 33 84, 49 78 L71 78 C87 84, 99 104, 102 140 Z"/>
        <path d="M44 74 C49 85, 71 85, 76 74 L79 84 C70 93, 50 93, 41 84 Z"/>
      </g>
    </svg>`,

    devon: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M43 36 C43 20, 77 20, 77 36 C78 49, 75 60, 68 65 C64 68, 56 68, 52 65 C45 60, 42 49, 43 36 Z"/>
        <path d="M50 63 L70 63 L73 80 L47 80 Z"/>
        <path d="M12 140 C15 101, 28 84, 46 78 L74 78 C92 84, 105 101, 108 140 Z"/>
      </g>
    </svg>`,

    samira: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M41 44 C41 23, 79 23, 79 44 C81 58, 78 70, 72 76 L66 67 C63 69, 57 69, 54 67 L48 76 C42 70, 39 58, 41 44 Z"/>
        <path d="M54 63 L66 63 L68 79 L52 79 Z"/>
        <path d="M20 140 C23 105, 35 85, 50 79 L70 79 C85 85, 97 105, 100 140 Z"/>
      </g>
    </svg>`,

    walter: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M44 37 C44 22, 76 22, 76 37 L77 52 C77 61, 71 67, 60 67 C49 67, 43 61, 43 52 Z"/>
        <path d="M50 63 L70 63 L73 80 L47 80 Z"/>
        <path d="M13 140 C16 101, 29 84, 47 78 L73 78 C91 84, 104 101, 107 140 Z"/>
      </g>
    </svg>`,

    maya: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <circle cx="60" cy="24" r="8.5"/>
        <path d="M45 45 C45 27, 75 27, 75 45 C75 56, 70 64, 60 66 C50 64, 45 56, 45 45 Z"/>
        <path d="M54 63 L66 63 L67 79 L53 79 Z"/>
        <path d="M23 140 C26 107, 37 87, 51 81 L69 81 C83 87, 94 107, 97 140 Z"/>
      </g>
    </svg>`,

    noah: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M46 44 C45 26, 75 26, 75 44 C75 56, 70 64, 60 66 C50 64, 46 56, 46 44 Z"/>
        <path d="M45 36 C50 24, 62 22, 75 33 C68 29, 53 30, 45 36 Z"/>
        <path d="M54 63 L66 63 L67 79 L53 79 Z"/>
        <!-- Zip hoodie & backpack straps -->
        <path d="M21 140 C24 105, 36 86, 51 80 L69 80 C84 86, 96 105, 99 140 Z"/>
        <path d="M43 76 C49 87, 71 87, 77 76 L80 86 C70 95, 50 95, 40 86 Z"/>
      </g>
    </svg>`,

    agnes: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M41 44 C41 24, 79 24, 79 44 C80 55, 76 64, 68 67 L60 66 L52 67 C44 64, 40 55, 41 44 Z"/>
        <path d="M53 63 L67 63 L69 79 L51 79 Z"/>
        <!-- Wool coat & silk scarf -->
        <path d="M20 140 C23 106, 35 86, 50 79 L70 79 C85 86, 97 106, 100 140 Z"/>
        <path d="M42 78 C50 90, 70 90, 78 78 L82 88 C70 98, 50 98, 38 88 Z"/>
      </g>
    </svg>`,

    caleb: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M44 37 C44 22, 76 22, 76 37 L77 52 C77 61, 71 67, 60 67 C49 67, 43 61, 43 52 Z"/>
        <path d="M49 63 L71 63 L74 80 L46 80 Z"/>
        <path d="M11 140 C14 100, 27 83, 45 77 L75 77 C93 83, 106 100, 109 140 Z"/>
      </g>
    </svg>`,

    tariq: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M44 38 C44 22, 76 22, 76 38 C77 50, 72 62, 65 66 C62 68, 58 68, 55 66 C48 62, 43 50, 44 38 Z"/>
        <path d="M51 63 L69 63 L72 80 L48 80 Z"/>
        <path d="M15 140 C18 103, 30 84, 47 78 L73 78 C90 84, 102 103, 105 140 Z"/>
      </g>
    </svg>`,

    mina: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M42 44 C42 24, 78 24, 78 44 C80 57, 77 68, 71 74 L65 66 C62 68, 58 68, 55 66 L49 74 C43 68, 40 57, 42 44 Z"/>
        <path d="M54 63 L66 63 L68 79 L52 79 Z"/>
        <path d="M23 140 C26 107, 37 87, 51 81 L69 81 C83 87, 94 107, 97 140 Z"/>
      </g>
    </svg>`,

    walsh: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M43 36 C43 20, 77 20, 77 36 C78 49, 75 60, 68 65 C64 68, 56 68, 52 65 C45 60, 42 49, 43 36 Z"/>
        <path d="M50 63 L70 63 L73 80 L47 80 Z"/>
        <!-- Trench coat lapels -->
        <path d="M10 140 C13 99, 26 82, 44 76 L76 76 C94 82, 107 99, 110 140 Z"/>
        <path d="M41 72 L53 89 L45 91 L36 77 Z"/>
        <path d="M79 72 L67 89 L75 91 L84 77 Z"/>
      </g>
    </svg>`,

    pratap: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M43 36 C43 21, 77 21, 77 36 C78 49, 74 60, 67 65 C63 68, 57 68, 53 65 C46 60, 42 49, 43 36 Z"/>
        <path d="M50 63 L70 63 L73 80 L47 80 Z"/>
        <path d="M11 140 C14 100, 27 83, 45 77 L75 77 C93 83, 106 100, 109 140 Z"/>
        <path d="M44 76 L55 97 L48 79 Z"/>
        <path d="M76 76 L65 97 L72 79 Z"/>
      </g>
    </svg>`,

    farhan: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M45 41 C44 25, 76 25, 76 41 C76 53, 71 63, 60 66 C49 63, 45 53, 45 41 Z"/>
        <path d="M52 63 L68 63 L70 80 L50 80 Z"/>
        <path d="M18 140 C21 104, 33 85, 49 79 L71 79 C87 85, 99 104, 102 140 Z"/>
      </g>
    </svg>`,

    vikramaditya: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M43 36 C43 21, 77 21, 77 36 L77 52 C77 61, 71 67, 60 67 C49 67, 43 61, 43 52 Z"/>
        <path d="M49 63 L71 63 L74 80 L46 80 Z"/>
        <path d="M10 140 C13 99, 26 82, 44 76 L76 76 C94 82, 107 99, 110 140 Z"/>
      </g>
    </svg>`,

    sunita: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M42 43 C42 22, 78 22, 78 43 C80 56, 77 68, 71 74 L65 66 C62 68, 58 68, 55 66 L49 74 C43 68, 40 56, 42 43 Z"/>
        <path d="M54 63 L66 63 L68 79 L52 79 Z"/>
        <path d="M18 140 C21 104, 33 84, 49 78 L71 78 C87 84, 99 104, 102 140 Z"/>
      </g>
    </svg>`,

    nitin: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M45 39 C45 24, 75 24, 75 39 C75 51, 71 62, 60 65 C49 62, 45 51, 45 39 Z"/>
        <path d="M53 63 L67 63 L69 79 L51 79 Z"/>
        <path d="M19 140 C22 105, 34 85, 50 79 L70 79 C86 85, 98 105, 101 140 Z"/>
      </g>
    </svg>`,

    meera: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M42 44 C42 24, 78 24, 78 44 C79 55, 75 64, 67 67 L60 66 L53 67 C45 64, 41 55, 42 44 Z"/>
        <rect x="43" y="45" width="34" height="2.8" rx="1.2"/>
        <path d="M53 63 L67 63 L69 79 L51 79 Z"/>
        <path d="M19 140 C22 105, 34 85, 50 79 L70 79 C86 85, 98 105, 101 140 Z"/>
      </g>
    </svg>`,

    siddharth: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M46 42 C45 25, 75 25, 75 42 C75 54, 70 63, 60 65 C50 63, 46 54, 46 42 Z"/>
        <path d="M53 63 L67 63 L69 79 L51 79 Z"/>
        <path d="M20 140 C23 105, 35 86, 50 80 L70 80 C85 86, 97 105, 100 140 Z"/>
      </g>
    </svg>`,

    nikhil: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M44 37 C44 22, 76 22, 76 37 L77 52 C77 61, 71 67, 60 67 C49 67, 43 61, 43 52 Z"/>
        <path d="M49 63 L71 63 L74 80 L46 80 Z"/>
        <path d="M12 140 C15 100, 27 83, 45 77 L75 77 C93 83, 105 100, 108 140 Z"/>
      </g>
    </svg>`,

    devraj: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M43 36 C43 21, 77 21, 77 36 C78 49, 75 60, 68 65 C64 68, 56 68, 52 65 C45 60, 42 49, 43 36 Z"/>
        <path d="M50 63 L70 63 L73 80 L47 80 Z"/>
        <path d="M11 140 C14 100, 27 83, 45 77 L75 77 C93 83, 106 100, 109 140 Z"/>
      </g>
    </svg>`,

    kavita: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <circle cx="60" cy="23" r="9"/>
        <path d="M44 43 C44 25, 76 25, 76 43 C77 55, 72 64, 60 66 C48 64, 43 55, 44 43 Z"/>
        <rect x="44" y="45" width="32" height="2.6" rx="1.2"/>
        <path d="M53 63 L67 63 L69 79 L51 79 Z"/>
        <path d="M19 140 C22 105, 34 85, 50 79 L70 79 C86 85, 98 105, 101 140 Z"/>
      </g>
    </svg>`,

    rina: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <path d="M42 44 C42 24, 78 24, 78 44 C80 57, 77 68, 71 74 L65 66 C62 68, 58 68, 55 66 L49 74 C43 68, 40 57, 42 44 Z"/>
        <path d="M54 63 L66 63 L68 79 L52 79 Z"/>
        <path d="M19 140 C22 105, 34 85, 50 79 L70 79 C86 85, 98 105, 101 140 Z"/>
        <path d="M36 84 C46 96, 74 96, 84 84 L88 94 C74 106, 46 106, 32 94 Z"/>
      </g>
    </svg>`,

    pranabesh: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Elderly thin-haired silhouette with spectacles & Nehru vest collar -->
        <path d="M45 40 C45 25, 75 25, 75 40 C75 52, 71 62, 60 66 C49 62, 45 52, 45 40 Z"/>
        <rect x="44" y="45" width="32" height="2.6" rx="1.2"/>
        <path d="M53 63 L67 63 L69 80 L51 80 Z"/>
        <path d="M20 140 C23 106, 35 86, 50 80 L70 80 C85 86, 97 106, 100 140 Z"/>
        <path d="M49 76 L71 76 L72 84 L48 84 Z"/>
      </g>
    </svg>`,

    indranil: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Swept-back academic mane & cardigan collar -->
        <path d="M41 42 C41 21, 79 21, 79 42 C80 54, 75 64, 67 68 L60 67 L53 68 C45 64, 40 54, 41 42 Z"/>
        <path d="M52 63 L68 63 L70 80 L50 80 Z"/>
        <path d="M17 140 C20 104, 32 85, 49 79 L71 79 C88 85, 100 104, 103 140 Z"/>
      </g>
    </svg>`,

    anirban: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Neat side-parted hair, gold-rimmed glasses edge, safari suit -->
        <path d="M44 38 C44 23, 76 23, 76 38 C77 50, 72 61, 66 65 C63 67, 57 67, 54 65 C48 61, 43 50, 44 38 Z"/>
        <rect x="44" y="45" width="32" height="2.6" rx="1.2"/>
        <path d="M51 63 L69 63 L72 80 L48 80 Z"/>
        <path d="M14 140 C17 102, 29 84, 47 78 L73 78 C91 84, 103 102, 106 140 Z"/>
      </g>
    </svg>`,

    satyajit: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Upright stern jaw, cropped military/police hair, tweed jacket -->
        <path d="M44 36 C44 21, 76 21, 76 36 L77 52 C77 61, 71 67, 60 67 C49 67, 43 61, 43 52 Z"/>
        <path d="M50 63 L70 63 L73 80 L47 80 Z"/>
        <path d="M13 140 C16 101, 28 83, 46 77 L74 77 C92 83, 104 101, 107 140 Z"/>
        <path d="M44 76 L54 96 L48 79 Z"/>
        <path d="M76 76 L66 96 L72 79 Z"/>
      </g>
    </svg>`,

    rajarshi: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Crisp DCP uniform shoulders & structured collar -->
        <path d="M44 36 C44 21, 76 21, 76 36 L77 51 C77 60, 71 66, 60 67 C49 66, 43 60, 43 51 Z"/>
        <path d="M50 63 L70 63 L73 80 L47 80 Z"/>
        <path d="M10 140 C13 99, 26 82, 44 76 L76 76 C94 82, 107 99, 110 140 Z"/>
        <rect x="23" y="81" width="16" height="5" rx="1.5"/>
        <rect x="81" y="81" width="16" height="5" rx="1.5"/>
      </g>
    </svg>`,

    malati: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <!-- Traditional low bun, spectacles, draped cotton saree & shawl -->
        <circle cx="60" cy="60" r="8"/>
        <path d="M44 45 C44 27, 76 27, 76 45 C76 56, 71 64, 60 66 C49 64, 44 56, 44 45 Z"/>
        <rect x="44" y="46" width="32" height="2.4" rx="1.2"/>
        <path d="M54 63 L66 63 L68 79 L52 79 Z"/>
        <path d="M21 140 C24 106, 36 87, 51 81 L69 81 C84 87, 96 106, 99 140 Z"/>
        <path d="M35 84 C47 97, 73 97, 85 84 L89 95 C75 108, 45 108, 31 95 Z"/>
      </g>
    </svg>`,

    rhea: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M43 43 C43 23, 77 23, 77 43 C78 55, 74 65, 68 69 L60 66 L52 69 C46 65, 42 55, 43 43 Z"/><path d="M53 63 L67 63 L69 79 L51 79 Z"/><path d="M20 140 C23 105, 35 85, 50 79 L70 79 C85 85, 97 105, 100 140 Z"/></g></svg>`,
    kabir: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 38 C44 22, 76 22, 76 38 C77 50, 72 62, 65 66 C62 68, 58 68, 55 66 C48 62, 43 50, 44 38 Z"/><path d="M51 63 L69 63 L72 80 L48 80 Z"/><path d="M16 140 C19 103, 31 84, 48 78 L72 78 C89 84, 101 103, 104 140 Z"/></g></svg>`,
    vikram_m: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M43 36 C43 20, 77 20, 77 36 C78 49, 75 60, 68 65 C64 68, 56 68, 52 65 C45 60, 42 49, 43 36 Z"/><path d="M50 63 L70 63 L73 80 L47 80 Z"/><path d="M11 140 C14 100, 27 83, 45 77 L75 77 C93 83, 106 100, 109 140 Z"/><path d="M44 76 L55 96 L48 79 Z"/><path d="M76 76 L65 96 L72 79 Z"/></g></svg>`,
    ananya: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M42 44 C42 24, 78 24, 78 44 C80 57, 77 68, 71 74 L65 66 C62 68, 58 68, 55 66 L49 74 C43 68, 40 57, 42 44 Z"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M22 140 C25 106, 36 86, 51 80 L69 80 C84 86, 95 106, 98 140 Z"/></g></svg>`,
    subramanian: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M45 39 C45 24, 75 24, 75 39 C75 51, 71 62, 60 66 C49 62, 45 51, 45 39 Z"/><rect x="44" y="45" width="32" height="2.6" rx="1.2"/><path d="M52 63 L68 63 L70 80 L50 80 Z"/><path d="M18 140 C21 104, 33 85, 49 79 L71 79 C87 85, 99 104, 102 140 Z"/><path d="M49 76 L71 76 L72 84 L48 84 Z"/></g></svg>`,
    henri: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 37 C44 22, 76 22, 76 37 L77 52 C77 61, 71 67, 60 67 C49 67, 43 61, 43 52 Z"/><path d="M50 63 L70 63 L73 80 L47 80 Z"/><path d="M12 140 C15 101, 28 84, 46 78 L74 78 C92 84, 105 101, 108 140 Z"/></g></svg>`,
    elena_m: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><circle cx="60" cy="23" r="9"/><path d="M44 43 C44 25, 76 25, 76 43 C77 55, 72 64, 60 66 C48 64, 43 55, 44 43 Z"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M19 140 C22 105, 34 85, 50 79 L70 79 C86 85, 98 105, 101 140 Z"/></g></svg>`,
    lucas: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 36 C44 21, 76 21, 76 36 C77 48, 74 60, 67 65 C63 68, 57 68, 53 65 C46 60, 43 48, 44 36 Z"/><path d="M51 63 L69 63 L72 80 L48 80 Z"/><path d="M12 140 C15 101, 28 84, 46 78 L74 78 C92 84, 105 101, 108 140 Z"/><path d="M48 73 L72 73 L73 84 L47 84 Z"/></g></svg>`,
    claire_b: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M42 44 C42 24, 78 24, 78 44 C79 55, 75 64, 67 67 L60 66 L53 67 C45 64, 41 55, 42 44 Z"/><rect x="43" y="45" width="34" height="2.6" rx="1.2"/><path d="M53 63 L67 63 L69 79 L51 79 Z"/><path d="M17 140 C20 104, 32 84, 49 78 L71 78 C88 84, 100 104, 103 140 Z"/></g></svg>`,
    marta: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><circle cx="60" cy="60" r="8"/><path d="M44 45 C44 27, 76 27, 76 45 C76 56, 71 64, 60 66 C49 64, 44 56, 44 45 Z"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M21 140 C24 106, 36 87, 51 81 L69 81 C84 87, 96 106, 99 140 Z"/></g></svg>`,
    kavya: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M43 43 C43 23, 77 23, 77 43 C78 56, 75 66, 69 71 L64 65 C61 67, 59 67, 56 65 L51 71 C45 66, 42 56, 43 43 Z"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M19 140 C22 105, 34 85, 50 79 L70 79 C86 85, 98 105, 101 140 Z"/><path d="M44 74 C49 85, 71 85, 76 74 L79 84 C70 93, 50 93, 41 84 Z"/></g></svg>`,
    rohan_d: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 37 C44 22, 76 22, 76 37 L77 52 C77 61, 71 67, 60 67 C49 67, 43 61, 43 52 Z"/><path d="M50 63 L70 63 L73 80 L47 80 Z"/><path d="M13 140 C16 101, 28 84, 46 78 L74 78 C92 84, 104 101, 107 140 Z"/></g></svg>`,
    arjun: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 35 C44 21, 76 21, 76 35 L77 51 C77 60, 71 66, 60 67 C49 66, 43 60, 43 51 Z"/><path d="M49 63 L71 63 L74 80 L46 80 Z"/><path d="M9 140 C12 99, 25 82, 44 76 L76 76 C95 82, 108 99, 111 140 Z"/></g></svg>`,
    meera_i: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M42 42 C42 22, 78 22, 78 42 C79 54, 75 64, 69 68 L65 64 C62 66, 58 66, 55 64 L51 68 C45 64, 41 54, 42 42 Z"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M19 140 C22 105, 34 85, 50 79 L70 79 C86 85, 98 105, 101 140 Z"/></g></svg>`,
    devika: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 43 C44 24, 76 24, 76 43 C76 54, 71 64, 60 66 C49 64, 44 54, 44 43 Z"/><path d="M72 47 C80 50, 82 59, 77 68 C73 61, 73 54, 71 50 Z"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M21 140 C24 106, 36 86, 51 80 L69 80 C84 86, 96 106, 99 140 Z"/></g></svg>`,
    priya_nair: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><circle cx="60" cy="23" r="8.5"/><path d="M44 43 C44 25, 76 25, 76 43 C77 55, 72 64, 60 66 C48 64, 43 55, 44 43 Z"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M21 140 C24 106, 35 86, 50 80 L70 80 C85 86, 96 106, 99 140 Z"/></g></svg>`,
    vikram_d: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M45 40 C44 24, 76 24, 76 40 C76 52, 71 62, 60 66 C49 62, 45 52, 45 40 Z"/><path d="M52 63 L68 63 L70 80 L50 80 Z"/><path d="M18 140 C21 104, 33 85, 49 79 L71 79 C87 85, 99 104, 102 140 Z"/></g></svg>`,
    karan: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M45 40 C44 23, 76 23, 76 40 C76 52, 71 63, 60 66 C49 63, 45 52, 45 40 Z"/><path d="M44 34 C49 23, 62 21, 76 31 C69 27, 53 28, 44 34 Z"/><path d="M51 63 L69 63 L72 80 L48 80 Z"/><path d="M15 140 C18 102, 30 84, 47 78 L73 78 C90 84, 102 102, 105 140 Z"/></g></svg>`,
    ashok: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M43 37 C43 22, 77 22, 77 37 C78 49, 74 60, 67 65 C63 68, 57 68, 53 65 C46 60, 42 49, 43 37 Z"/><rect x="44" y="45" width="32" height="2.6" rx="1.2"/><path d="M50 63 L70 63 L73 80 L47 80 Z"/><path d="M13 140 C16 101, 28 84, 46 78 L74 78 C92 84, 104 101, 107 140 Z"/></g></svg>`,
    neha_k: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M42 43 C42 23, 78 23, 78 43 C79 55, 75 64, 67 67 L60 66 L53 67 C45 64, 41 55, 42 43 Z"/><rect x="43" y="45" width="34" height="2.6" rx="1.2"/><path d="M53 63 L67 63 L69 79 L51 79 Z"/><path d="M20 140 C23 105, 35 85, 50 79 L70 79 C85 85, 97 105, 100 140 Z"/></g></svg>`,
    rakesh: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 37 C44 22, 76 22, 76 37 L77 52 C77 61, 71 67, 60 67 C49 67, 43 61, 43 52 Z"/><path d="M50 63 L70 63 L73 80 L47 80 Z"/><path d="M13 140 C16 101, 28 84, 46 78 L74 78 C92 84, 104 101, 107 140 Z"/></g></svg>`,
    sonal: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M42 42 C42 22, 78 22, 78 42 C79 55, 76 66, 70 71 L65 65 C62 67, 58 67, 55 65 L50 71 C44 66, 41 55, 42 42 Z"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M19 140 C22 105, 34 85, 50 79 L70 79 C86 85, 98 105, 101 140 Z"/><path d="M48 74 L72 74 L73 84 L47 84 Z"/></g></svg>`,
    aditi: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M42 44 C42 24, 78 24, 78 44 C80 57, 77 68, 71 74 L65 66 C62 68, 58 68, 55 66 L49 74 C43 68, 40 57, 42 44 Z"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M21 140 C24 106, 35 86, 50 80 L70 80 C85 86, 96 106, 99 140 Z"/></g></svg>`,
    sameer: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 37 C44 22, 76 22, 76 37 L77 52 C77 61, 71 67, 60 67 C49 67, 43 61, 43 52 Z"/><path d="M50 63 L70 63 L73 80 L47 80 Z"/><path d="M14 140 C17 102, 29 84, 47 78 L73 78 C91 84, 103 102, 106 140 Z"/></g></svg>`,
    deepak: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 37 C44 22, 76 22, 76 37 L77 51 C77 60, 71 66, 60 67 C49 66, 43 60, 43 51 Z"/><path d="M50 63 L70 63 L73 80 L47 80 Z"/><path d="M12 140 C15 100, 27 83, 45 77 L75 77 C93 83, 105 100, 108 140 Z"/><rect x="23" y="81" width="15" height="4.5" rx="1.2"/><rect x="82" y="81" width="15" height="4.5" rx="1.2"/></g></svg>`,
    kunal: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 38 C44 22, 76 22, 76 38 C76 50, 71 62, 60 66 C49 62, 44 50, 44 38 Z"/><path d="M51 63 L69 63 L72 80 L48 80 Z"/><path d="M15 140 C18 103, 30 84, 47 78 L73 78 C90 84, 102 103, 105 140 Z"/><path d="M48 75 L72 75 L73 84 L47 84 Z"/></g></svg>`,
    aarohi: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><circle cx="60" cy="23" r="8"/><path d="M45 45 C45 27, 75 27, 75 45 C75 56, 70 64, 60 66 C50 64, 45 56, 45 45 Z"/><path d="M54 63 L66 63 L67 79 L53 79 Z"/><path d="M21 140 C24 106, 36 86, 51 80 L69 80 C84 86, 96 106, 99 140 Z"/><path d="M43 76 C49 87, 71 87, 77 76 L80 86 C70 95, 50 95, 40 86 Z"/></g></svg>`,
    nandini: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M41 44 C41 23, 79 23, 79 44 C81 58, 78 70, 72 76 L66 67 C63 69, 57 69, 54 67 L48 76 C42 70, 39 58, 41 44 Z"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M18 140 C21 104, 34 85, 50 79 L70 79 C86 85, 99 104, 102 140 Z"/><path d="M35 84 C47 97, 73 97, 85 84 L89 95 C75 108, 45 108, 31 95 Z"/></g></svg>`,
    raghav: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M43 36 C43 20, 77 20, 77 36 C78 49, 75 60, 68 65 C64 68, 56 68, 52 65 C45 60, 42 49, 43 36 Z"/><path d="M50 63 L70 63 L73 80 L47 80 Z"/><path d="M11 140 C14 100, 27 83, 45 77 L75 77 C93 83, 106 100, 109 140 Z"/><path d="M44 76 L55 96 L48 79 Z"/><path d="M76 76 L65 96 L72 79 Z"/></g></svg>`,
    devika_sg: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><circle cx="60" cy="60" r="8"/><path d="M44 45 C44 27, 76 27, 76 45 C76 56, 71 64, 60 66 C49 64, 44 56, 44 45 Z"/><rect x="44" y="46" width="32" height="2.4" rx="1.2"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M20 140 C23 106, 35 86, 50 80 L70 80 C85 86, 97 106, 100 140 Z"/><path d="M35 84 C47 97, 73 97, 85 84 L89 95 C75 108, 45 108, 31 95 Z"/></g></svg>`,
    roshni: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M42 43 C42 23, 78 23, 78 43 C79 56, 76 66, 70 72 L65 65 C62 67, 58 67, 55 65 L50 72 C44 66, 41 56, 42 43 Z"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M20 140 C23 105, 35 85, 50 79 L70 79 C85 85, 97 105, 100 140 Z"/></g></svg>`,
    subrata: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 38 C44 22, 76 22, 76 38 C77 50, 72 61, 65 65 C62 67, 58 67, 55 65 C48 61, 43 50, 44 38 Z"/><rect x="44" y="45" width="32" height="2.6" rx="1.2"/><path d="M51 63 L69 63 L72 80 L48 80 Z"/><path d="M13 140 C16 101, 28 84, 46 78 L74 78 C92 84, 104 101, 107 140 Z"/></g></svg>`,
    devika_n: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M42 43 C42 23, 78 23, 78 43 C79 56, 76 67, 70 72 L65 65 C62 67, 58 67, 55 65 L50 72 C44 67, 41 56, 42 43 Z"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M20 140 C23 105, 35 85, 50 79 L70 79 C85 85, 97 105, 100 140 Z"/></g></svg>`,
    pranav: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 37 C44 22, 76 22, 76 37 L77 52 C77 61, 71 67, 60 67 C49 67, 43 61, 43 52 Z"/><path d="M49 63 L71 63 L74 80 L46 80 Z"/><path d="M11 140 C14 100, 27 83, 45 77 L75 77 C93 83, 106 100, 109 140 Z"/></g></svg>`,
    raghav_m: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M43 36 C43 20, 77 20, 77 36 C78 49, 75 60, 68 65 C64 68, 56 68, 52 65 C45 60, 42 49, 43 36 Z"/><path d="M50 63 L70 63 L73 80 L47 80 Z"/><path d="M11 140 C14 100, 27 83, 45 77 L75 77 C93 83, 106 100, 109 140 Z"/><path d="M44 76 L55 96 L48 79 Z"/><path d="M76 76 L65 96 L72 79 Z"/></g></svg>`,
    sonal_k: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><circle cx="60" cy="23" r="8"/><path d="M45 45 C45 27, 75 27, 75 45 C75 56, 70 64, 60 66 C50 64, 45 56, 45 45 Z"/><path d="M54 63 L66 63 L67 79 L53 79 Z"/><path d="M20 140 C23 105, 35 86, 50 80 L70 80 C85 86, 97 105, 100 140 Z"/></g></svg>`,
    indrajit: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 39 C44 24, 76 24, 76 39 C76 51, 71 62, 60 66 C49 62, 44 51, 44 39 Z"/><rect x="44" y="45" width="32" height="2.6" rx="1.2"/><path d="M52 63 L68 63 L70 80 L50 80 Z"/><path d="M14 140 C17 102, 29 84, 47 78 L73 78 C91 84, 103 102, 106 140 Z"/></g></svg>`,
    siddharth_b: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 38 C44 22, 76 22, 76 38 C76 50, 71 62, 60 66 C49 62, 44 50, 44 38 Z"/><path d="M51 63 L69 63 L72 80 L48 80 Z"/><path d="M15 140 C18 103, 30 84, 47 78 L73 78 C90 84, 102 103, 105 140 Z"/></g></svg>`,
    vikram_desh: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M43 36 C43 21, 77 21, 77 36 C78 49, 75 60, 68 65 C64 68, 56 68, 52 65 C45 60, 42 49, 43 36 Z"/><path d="M50 63 L70 63 L73 80 L47 80 Z"/><path d="M12 140 C15 101, 28 84, 46 78 L74 78 C92 84, 105 101, 108 140 Z"/></g></svg>`,
    meera_k: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M42 44 C42 24, 78 24, 78 44 C80 57, 77 68, 71 74 L65 66 C62 68, 58 68, 55 66 L49 74 C43 68, 40 57, 42 44 Z"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M21 140 C24 106, 36 86, 51 80 L69 80 C84 86, 96 106, 99 140 Z"/></g></svg>`,
    gopal: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 37 C44 22, 76 22, 76 37 L77 52 C77 61, 71 67, 60 67 C49 67, 43 61, 43 52 Z"/><path d="M50 63 L70 63 L73 80 L47 80 Z"/><path d="M12 140 C15 101, 28 84, 46 78 L74 78 C92 84, 105 101, 108 140 Z"/></g></svg>`,
    rina_s: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 42 C44 24, 76 24, 76 42 C76 54, 71 64, 60 66 C49 64, 44 54, 44 42 Z"/><path d="M53 63 L67 63 L69 79 L51 79 Z"/><path d="M17 140 C20 104, 32 84, 49 78 L71 78 C88 84, 100 104, 103 140 Z"/><rect x="25" y="81" width="14" height="4.5" rx="1.2"/><rect x="81" y="81" width="14" height="4.5" rx="1.2"/></g></svg>`,
    meera_v: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><circle cx="60" cy="24" r="9"/><path d="M44 44 C44 26, 76 26, 76 44 C76 55, 71 64, 60 66 C49 64, 44 55, 44 44 Z"/><rect x="44" y="45" width="32" height="2.6" rx="1.2"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M20 140 C23 106, 35 86, 50 80 L70 80 C85 86, 97 106, 100 140 Z"/><path d="M35 84 C47 97, 73 97, 85 84 L89 95 C75 108, 45 108, 31 95 Z"/></g></svg>`,
    arindam: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M43 36 C43 20, 77 20, 77 36 C78 49, 75 60, 68 65 C64 68, 56 68, 52 65 C45 60, 42 49, 43 36 Z"/><path d="M50 63 L70 63 L73 80 L47 80 Z"/><path d="M12 140 C15 101, 28 84, 46 78 L74 78 C92 84, 105 101, 108 140 Z"/><path d="M48 74 L72 74 L73 84 L47 84 Z"/></g></svg>`,
    rohan_das: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M45 40 C44 24, 76 24, 76 40 C76 52, 71 62, 60 66 C49 62, 45 52, 45 40 Z"/><path d="M52 63 L68 63 L70 80 L50 80 Z"/><path d="M18 140 C21 104, 33 85, 49 79 L71 79 C87 85, 99 104, 102 140 Z"/></g></svg>`,
    kabir_s: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 37 C44 21, 76 21, 76 37 L77 52 C77 61, 71 67, 60 67 C49 67, 43 61, 43 52 Z"/><path d="M49 63 L71 63 L74 80 L46 80 Z"/><path d="M10 140 C13 99, 26 82, 44 76 L76 76 C94 82, 107 99, 110 140 Z"/><path d="M41 72 L52 86 L44 88 L36 77 Z"/><path d="M79 72 L68 86 L76 88 L84 77 Z"/></g></svg>`,
    kavita_i: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M42 43 C42 23, 78 23, 78 43 C79 55, 75 64, 67 67 L60 66 L53 67 C45 64, 41 55, 42 43 Z"/><rect x="43" y="45" width="34" height="2.6" rx="1.2"/><path d="M53 63 L67 63 L69 79 L51 79 Z"/><path d="M19 140 C22 105, 34 85, 50 79 L70 79 C86 85, 98 105, 101 140 Z"/></g></svg>`,
    suresh: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 38 C44 23, 76 23, 76 38 C77 50, 72 61, 65 65 C62 67, 58 67, 55 65 C48 61, 43 50, 44 38 Z"/><path d="M51 63 L69 63 L72 80 L48 80 Z"/><path d="M14 140 C17 102, 29 84, 47 78 L73 78 C91 84, 103 102, 106 140 Z"/></g></svg>`,
    kabir_r: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 37 C44 22, 76 22, 76 37 L77 52 C77 61, 71 67, 60 67 C49 67, 43 61, 43 52 Z"/><path d="M49 63 L71 63 L74 80 L46 80 Z"/><path d="M11 140 C14 100, 27 83, 45 77 L75 77 C93 83, 106 100, 109 140 Z"/><path d="M40 74 C48 85, 72 85, 80 74 L83 84 C72 94, 48 94, 37 84 Z"/></g></svg>`,
    rohan_desh: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M43 36 C43 20, 77 20, 77 36 C78 49, 75 60, 68 65 C64 68, 56 68, 52 65 C45 60, 42 49, 43 36 Z"/><path d="M49 63 L71 63 L74 80 L46 80 Z"/><path d="M10 140 C13 99, 26 82, 44 76 L76 76 C94 82, 107 99, 110 140 Z"/></g></svg>`,
    ananya_m: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M42 43 C42 23, 78 23, 78 43 C79 56, 76 66, 70 72 L65 65 C62 67, 58 67, 55 65 L50 72 C44 66, 41 56, 42 43 Z"/><path d="M54 63 L66 63 L68 79 L52 79 Z"/><path d="M17 140 C20 104, 33 84, 49 78 L71 78 C87 84, 100 104, 103 140 Z"/></g></svg>`,
    arjun_n: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 38 C44 23, 76 23, 76 38 C76 50, 71 62, 60 66 C49 62, 44 50, 44 38 Z"/><rect x="44" y="45" width="32" height="2.6" rx="1.2"/><path d="M51 63 L69 63 L72 80 L48 80 Z"/><path d="M13 140 C16 101, 28 84, 46 78 L74 78 C92 84, 104 101, 107 140 Z"/></g></svg>`,
    deepak_p: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 37 C44 22, 76 22, 76 37 L77 51 C77 60, 71 66, 60 67 C49 66, 43 60, 43 51 Z"/><path d="M50 63 L70 63 L73 80 L47 80 Z"/><path d="M12 140 C15 100, 27 83, 45 77 L75 77 C93 83, 105 100, 108 140 Z"/><rect x="23" y="81" width="15" height="4.5" rx="1.2"/><rect x="82" y="81" width="15" height="4.5" rx="1.2"/></g></svg>`,
    vikram_ghosh: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M43 36 C43 20, 77 20, 77 36 C78 49, 75 60, 68 65 C64 68, 56 68, 52 65 C45 60, 42 49, 43 36 Z"/><path d="M42 33 C47 22, 66 19, 78 29 C71 24, 52 24, 42 33 Z"/><path d="M50 63 L70 63 L73 80 L47 80 Z"/><path d="M11 140 C14 100, 27 83, 45 77 L75 77 C93 83, 106 100, 109 140 Z"/><path d="M46 75 L74 75 L75 84 L45 84 Z"/></g></svg>`,
    bhola_nath: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M43 36 C43 21, 77 21, 77 36 L78 52 C78 62, 71 68, 60 68 C49 68, 42 62, 42 52 Z"/><path d="M47 63 L73 63 L78 81 L42 81 Z"/><path d="M6 140 C10 98, 23 80, 42 75 L78 75 C97 80, 110 98, 114 140 Z"/></g></svg>`,
    rajib_chatterjee: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 37 C44 21, 76 21, 76 37 C77 49, 73 60, 66 65 C62 67, 58 67, 54 65 C47 60, 43 49, 44 37 Z"/><path d="M51 63 L69 63 L72 80 L48 80 Z"/><path d="M14 140 C17 102, 29 84, 47 78 L73 78 C91 84, 103 102, 106 140 Z"/><path d="M45 77 L56 97 L49 80 Z"/><path d="M75 77 L64 97 L71 80 Z"/></g></svg>`,
    tapas_mondal: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M45 40 C45 25, 75 25, 75 40 C75 52, 71 62, 60 65 C49 62, 45 52, 45 40 Z"/><rect x="44" y="45" width="32" height="2.6" rx="1.2"/><path d="M53 63 L67 63 L69 80 L51 80 Z"/><path d="M19 140 C22 105, 34 85, 50 79 L70 79 C86 85, 98 105, 101 140 Z"/></g></svg>`,
    subir_roy: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><g fill="#0c0d0f"><path d="M44 37 C44 22, 76 22, 76 37 L77 51 C77 60, 71 66, 60 67 C49 66, 43 60, 43 51 Z"/><rect x="44" y="45" width="32" height="2.6" rx="1.2"/><path d="M50 63 L70 63 L73 80 L47 80 Z"/><path d="M12 140 C15 100, 27 83, 45 77 L75 77 C93 83, 105 100, 108 140 Z"/><rect x="23" y="81" width="15" height="4.5" rx="1.2"/><rect x="82" y="81" width="15" height="4.5" rx="1.2"/></g></svg>`,

    default: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0c0d0f">
        <circle cx="60" cy="45" r="18"/>
        <path d="M20 140 C24 102, 38 84, 60 84 C82 84, 96 102, 100 140 Z"/>
      </g>
    </svg>`
  };

  let caseCatalog = [];
  let currentCase = null;
  let state = null;
  let activeTab = 'briefing';
  let activeNpcId = null;
  let activeArchiveSeason = 1;
  let deferredInstallPrompt = null;
  let toastTimer = null;
  const META_STORAGE_KEY = 'casefile_noir_meta_v1';

  function loadProgressMeta() {
    try {
      const raw = localStorage.getItem(META_STORAGE_KEY);
      if (raw) return JSON.parse(raw) || {};
    } catch (e) {}
    return {};
  }

  function saveProgressMeta(meta) {
    try {
      localStorage.setItem(META_STORAGE_KEY, JSON.stringify(meta));
    } catch (e) {}
  }

  function syncLegacySavesToMeta() {
    const meta = loadProgressMeta();
    let changed = false;
    caseCatalog.forEach((c) => {
      if (!meta[c.id]) {
        try {
          const raw = localStorage.getItem(storageKey(c.id));
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && parsed.verdict) {
              if (parsed.verdict.status === 'solved') {
                meta[c.id] = { solved: true, everFailed: false, firstTrySolved: true };
                changed = true;
              } else if (parsed.verdict.status === 'failed') {
                meta[c.id] = { solved: false, everFailed: true, firstTrySolved: false };
                changed = true;
              }
            }
          }
        } catch (e) {}
      }
    });
    if (changed) saveProgressMeta(meta);
    return meta;
  }

  function markCaseFailed(caseId) {
    const meta = loadProgressMeta();
    const rec = meta[caseId] || { solved: false, everFailed: false, firstTrySolved: false };
    rec.everFailed = true;
    meta[caseId] = rec;
    saveProgressMeta(meta);
  }

  function markCaseSolved(caseId) {
    const meta = loadProgressMeta();
    const rec = meta[caseId] || { solved: false, everFailed: false, firstTrySolved: false };
    if (!rec.solved && !rec.everFailed) {
      rec.firstTrySolved = true;
    }
    rec.solved = true;
    meta[caseId] = rec;
    saveProgressMeta(meta);
  }

  function getSeasonStats(seasonNum) {
    const meta = syncLegacySavesToMeta();
    const sCases = caseCatalog.filter((c) => (c.season || 1) === seasonNum);
    const solvedCount = sCases.filter((c) => meta[c.id] && meta[c.id].solved).length;
    return {
      total: sCases.length,
      solved: solvedCount,
      allSolved: sCases.length > 0 && solvedCount === sCases.length,
      meta
    };
  }

  function getSeason1Stats() {
    return getSeasonStats(1);
  }

  function renderTickBadge(rec) {
    if (!rec || !rec.solved) return '';
    if (rec.firstTrySolved) {
      return `<span class="tick-badge tick-double" title="Solved on First Try" aria-label="Solved on First Try">
        <svg width="16" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="1.5 7.5 5.5 11.5 12.5 2.5"/>
          <polyline points="8.5 7.5 12.5 11.5 20 2.5"/>
        </svg>
      </span>`;
    }
    return `<span class="tick-badge tick-single" title="Solved" aria-label="Solved">
      <svg width="13" height="14" viewBox="0 0 15 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="2 7.5 6 11.5 13 2.5"/>
      </svg>
    </span>`;
  }

  const mainView = document.getElementById('main-view');
  const bottomNav = document.getElementById('bottom-nav');
  const toastEl = document.getElementById('toast');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalCard = document.getElementById('modal-card');

  // Utilities
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDialogueHtml(str) {
    return escapeHtml(str).replace(
      /\[([^\]]+)\]/g,
      '<span style="color:#b8955a;font-style:italic;font-size:0.93em;">[$1]</span>'
    );
  }

  function renderDossierMeta(dossier) {
    return `
      <div class="dossier-meta">
        <div>${escapeHtml(dossier.vitals)}</div>
        <div>${escapeHtml(dossier.occupation)}</div>
        <div>${escapeHtml(dossier.record)}</div>
        ${dossier.attire ? `<div>${escapeHtml(dossier.attire)}</div>` : ''}
      </div>
    `;
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1800);
  }

  function storageKey(caseId) {
    return `casefile_noir_save_${caseId}`;
  }

  function createFreshState(caseData) {
    const npcsState = {};
    caseData.npcs.forEach((npc) => {
      npcsState[npc.id] = {
        currentNode: npc.startNode,
        patience: npc.maxPatience,
        stonewalled: false,
        deceased: false,
        askedTopics: [],
        lastReply: npc.openingLine,
        lastClueId: null,
        activeFollowUpId: null,
        activeFollowUpNode: null,
        completedFollowUps: []
      };
    });

    return {
      caseId: caseData.id,
      currentAct: 1,
      interruptFired: false,
      verdictInterruptArmed: false,
      phaseInterruptArmed: false,
      archiveUnlocked: false,
      talkedToNpcs: [],
      clips: [], // { id, text, source, clueId }
      scratchpad: '',
      npcs: npcsState,
      novel: caseData.novelMode
        ? {
            currentLocationId: (caseData.nightConfig && caseData.nightConfig.hubLocationId) || caseData.locations[0].id,
            clockMinutes: (caseData.nightConfig && caseData.nightConfig.startMinutes) || 1410,
            nightNumber: 1,
            quarrel: 0,
            burnerPings: 0,
            deadDropClues: [],
            shed9Torched: false,
            triggeredRecIds: [],
            doctors: Object.fromEntries(
              (caseData.doctors || []).map((d) => [d.id, { annoyance: 0, mutedUntilAct: 0, consulted: false }])
            )
          }
        : null,
      verdict: {
        victimIndex: 0,
        grandBlockIndex: 0,
        grandSelected: [],
        stage: 1, // 1: culprit, 2: motive (or patsy), 3: procedure (or method), 4: locationTime
        status: 'pending', // 'pending' | 'solved' | 'failed'
        selectedCulprit: null,
        selectedCulprits: [],
        selectedPatsy: null,
        selectedMotive: null,
        selectedProcedure: null,
        failedReason: '',
        culpritOrder: shuffleArray(caseData.npcs.map((n) => n.id)),
        patsyOrder: shuffleArray(caseData.npcs.map((n) => n.id)),
        motiveOrder: shuffleArray((caseData.verdict.motives || []).map((m) => m.id)),
        procedureOrder: shuffleArray((caseData.verdict.procedures || []).map((p) => p.id)),
        multiVictimOrders: Array.isArray(caseData.verdict.victims)
          ? caseData.verdict.victims.map((vobj) => ({
              culpritOrder: shuffleArray(caseData.npcs.map((n) => n.id)),
              motiveOrder: shuffleArray(vobj.motives.map((m) => m.id)),
              procedureOrder: shuffleArray(vobj.procedures.map((p) => p.id))
            }))
          : []
      }
    };
  }

  function saveState() {
    if (!state) return;
    try {
      localStorage.setItem(storageKey(state.caseId), JSON.stringify(state));
    } catch (e) {
      // Ignore quota errors
    }
  }

  function loadState(caseData) {
    try {
      const raw = localStorage.getItem(storageKey(caseData.id));
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.caseId === caseData.id && parsed.npcs && parsed.verdict) {
          return parsed;
        }
      }
    } catch (e) {
      // Fallback to fresh
    }
    return createFreshState(caseData);
  }

  function getClippedClueIds() {
    const ids = new Set();
    state.clips.forEach((c) => {
      if (c.clueId) ids.add(c.clueId);
      if (Array.isArray(c.extraClueIds)) {
        c.extraClueIds.forEach((id) => { if (id) ids.add(id); });
      }
    });
    return ids;
  }

  function isTextClipped(text, source) {
    return state.clips.some((c) => c.text === text && c.source === source);
  }

  function clipToNotebook(text, source, clueId = null, extraClueId = null) {
    if (isTextClipped(text, source)) {
      showToast('Already in Notebook');
      return false;
    }
    state.clips.unshift({
      id: `clip_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      text,
      source,
      clueId: clueId || null,
      extraClueIds: extraClueId ? [extraClueId] : []
    });
    saveState();
    showToast('Saved to Notebook');

    // Check Mid-Game Interrupt Event (legacy onClipInterrupt)
    if (
      currentCase &&
      currentCase.onClipInterrupt &&
      !state.interruptFired &&
      clueId === currentCase.onClipInterrupt.triggerClueId
    ) {
      triggerMidGameInterrupt(currentCase.onClipInterrupt);
    }
    // Check Client-Side Phase Interrupt (e.g., S2-06 Banyan House Murder #2)
    checkPhaseInterrupt();
    return true;
  }

  function checkPhaseInterrupt() {
    if (!currentCase || !currentCase.onPhaseInterrupt || !state || state.interruptFired) return false;
    const cfg = currentCase.onPhaseInterrupt;
    if (cfg.armedByOption) {
      if (!state.phaseInterruptArmed) return false;
      if (cfg.requireExitNpcId && activeTab === 'people' && activeNpcId === cfg.requireExitNpcId) {
        return false;
      }
      triggerPhaseInterrupt(cfg);
      return true;
    }
    const clues = getClippedClueIds();
    if (!clues.has(cfg.triggerClueId)) return false;
    if (cfg.requireTalkedToNpcId) {
      const talked = Array.isArray(state.talkedToNpcs) ? state.talkedToNpcs : [];
      if (!talked.includes(cfg.requireTalkedToNpcId)) return false;
      // Do not interrupt while actively inside that NPC's interrogation screen; wait until they exit
      if (activeTab === 'people' && activeNpcId === cfg.requireTalkedToNpcId) return false;
    }
    triggerPhaseInterrupt(cfg);
    return true;
  }

  function triggerPhaseInterrupt(cfg) {
    state.interruptFired = true;
    if (cfg.killNpcId && state.npcs[cfg.killNpcId]) {
      state.npcs[cfg.killNpcId].deceased = true;
      state.npcs[cfg.killNpcId].stonewalled = true;
    }
    if (cfg.grantClueId) {
      state.clips.unshift({
        id: `clip_phase_${Date.now()}`,
        text: cfg.addBriefingNote || cfg.modalBody,
        source: 'Breaking House Alarm',
        clueId: cfg.grantClueId
      });
    }
    state.currentAct = cfg.advanceToAct || 2;
    currentCase.npcs.forEach((npc) => {
      const ns = state.npcs[npc.id];
      if (ns && !ns.deceased && npc.act2StartNode && npc.nodes[npc.act2StartNode]) {
        ns.currentNode = npc.act2StartNode;
        ns.stonewalled = false;
        ns.patience = npc.maxPatience;
        ns.askedTopics = [];
        if (npc.nodes[npc.act2StartNode].reply) {
          ns.lastReply = npc.nodes[npc.act2StartNode].reply;
        }
      }
    });
    saveState();

    modalCard.innerHTML = `
      <div class="outcome-badge" style="color:#a85656;margin-bottom:6px;">${escapeHtml(cfg.modalBadge || 'BREAKING DISPATCH')}</div>
      <h2 class="modal-title">${escapeHtml(cfg.modalTitle)}</h2>
      <p class="modal-text">${escapeHtml(cfg.modalBody)}</p>
      <button id="modal-phase-ack" class="primary-btn">Inspect Phase 2 Briefing</button>
    `;
    modalOverlay.classList.remove('hidden');
    document.getElementById('modal-phase-ack').addEventListener('click', () => {
      closeModal();
      activeNpcId = null;
      activeTab = 'briefing';
      render();
    });
  }


  function formatClock(totalMins) {
    const minsInDay = ((totalMins % 1440) + 1440) % 1440;
    const h24 = Math.floor(minsInDay / 60);
    const m = minsInDay % 60;
    const suffix = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
  }

  function getActiveNovelLocation() {
    if (!currentCase || !currentCase.novelMode || !state || !state.novel) return null;
    return currentCase.locations.find((l) => l.id === state.novel.currentLocationId) || currentCase.locations[0];
  }

  function isNovelLocationUnlocked(loc) {
    if (loc.startsUnlocked) return true;
    const clues = getClippedClueIds();
    const allOk = (loc.requiredClueIds || []).every((id) => clues.has(id));
    const anyOk = !Array.isArray(loc.requiredAnyClueIds) || loc.requiredAnyClueIds.length === 0
      ? true
      : loc.requiredAnyClueIds.some((id) => clues.has(id));
    return allOk && anyOk;
  }

  function getCriticalClueIdsForTamper() {
    if (!currentCase || !currentCase.novelMode) return new Set();
    const set = new Set();
    currentCase.locations.forEach((loc) => {
      if (loc.act >= 2 && loc.act <= 7 && loc.briefing && Array.isArray(loc.briefing.evidence)) {
        loc.briefing.evidence.forEach((ev) => {
          if (ev.critical && ev.clueId) set.add(ev.clueId);
        });
      }
    });
    return set;
  }

  function getUnbackedCriticalClips() {
    if (!state || !state.novel) return [];
    const critIds = getCriticalClueIdsForTamper();
    const backed = new Set(state.novel.deadDropClues || []);
    return state.clips.filter((c) => c.clueId && critIds.has(c.clueId) && !backed.has(c.clueId));
  }

  function getHighestUnlockedNovelAct() {
    if (!currentCase || !currentCase.novelMode) return 1;
    let maxAct = 1;
    currentCase.locations.forEach((loc) => {
      if (isNovelLocationUnlocked(loc) && loc.act > maxAct) maxAct = loc.act;
    });
    return maxAct;
  }

  function isPatrolActive(loc, clockMins) {
    if (!loc || !Array.isArray(loc.patrolWindow) || loc.isDaylight) return false;
    return clockMins >= loc.patrolWindow[0] && clockMins <= loc.patrolWindow[1];
  }

  function renderNovelHudHtml() {
    if (!currentCase || !currentCase.novelMode || !state || !state.novel) return '';
    const loc = getActiveNovelLocation();
    const nv = state.novel;
    const curfew = (currentCase.nightConfig && currentCase.nightConfig.curfewMinutes) || 1710;
    const isNearCurfew = !loc.isDaylight && nv.clockMinutes >= curfew - 60;
    const timeText = loc.isDaylight ? (loc.daylightLabel || '2:15 PM DAYLIGHT') : `${formatClock(nv.clockMinutes)} (Curfew 4:30 AM)`;
    return `
      <div class="novel-hud">
        <div class="novel-hud-item">
          <span class="novel-hud-key">Location (Act ${loc.act}/10)</span>
          <span class="novel-hud-val">${escapeHtml(loc.name)}</span>
        </div>
        <div class="novel-hud-item">
          <span class="novel-hud-key">${loc.isDaylight ? 'Daylight Window' : `Night #${nv.nightNumber} Clock`}</span>
          <span class="novel-hud-val ${loc.isDaylight ? 'daylight' : isNearCurfew ? 'danger' : ''}">${escapeHtml(timeText)}</span>
        </div>
        <div class="novel-hud-item">
          <span class="novel-hud-key">Dead-Drop Backups</span>
          <span class="novel-hud-val">${nv.deadDropClues.length} Stashed</span>
        </div>
        <div class="novel-hud-item">
          <span class="novel-hud-key">Quarrel Meter</span>
          <span class="novel-hud-val ${nv.quarrel >= 1 ? 'danger' : ''}">${nv.quarrel} / 2</span>
        </div>
      </div>
    `;
  }

  function triggerNovelGameOver(reason) {
    if (!state) return;
    state.verdict.status = 'failed';
    state.verdict.failedReason = reason;
    markCaseFailed(currentCase.id);
    activeNpcId = null;
    activeTab = 'verdict';
    saveState();
    render();
  }

  let recIntervalId = null;
  function triggerRecognitionModal(rec) {
    if (!rec || !state || !state.novel) return;
    if (state.novel.triggeredRecIds.includes(rec.id)) return;
    if (rec.requireBurnerPing && state.novel.burnerPings < 1) return;
    state.novel.triggeredRecIds.push(rec.id);
    saveState();

    let remaining = rec.seconds || 10;
    const total = remaining;
    clearInterval(recIntervalId);

    modalCard.innerHTML = `
      <div class="outcome-badge" style="color:#e06c75;margin-bottom:6px;">RECOGNITION ALERT — ${remaining}s</div>
      <h2 class="modal-title">${escapeHtml(rec.speaker)}</h2>
      <p class="modal-text">${escapeHtml(rec.text)}</p>
      <div class="rec-timer-bar"><div id="rec-fill" class="rec-timer-fill" style="width:100%;"></div></div>
      <button id="btn-slip-away" class="primary-btn">Slip Away Immediately</button>
    `;
    modalOverlay.classList.remove('hidden');

    recIntervalId = setInterval(() => {
      remaining -= 1;
      const badge = modalCard.querySelector('.outcome-badge');
      const fill = document.getElementById('rec-fill');
      if (badge) badge.textContent = `RECOGNITION ALERT — ${Math.max(0, remaining)}s`;
      if (fill) fill.style.width = `${Math.max(0, (remaining / total) * 100)}%`;
      if (remaining <= 0) {
        clearInterval(recIntervalId);
        closeModal();
        triggerNovelGameOver(`You lingered too long during a recognition hazard (${rec.speaker}). Police intercepted you on the street.`);
      }
    }, 1000);

    document.getElementById('btn-slip-away').addEventListener('click', () => {
      clearInterval(recIntervalId);
      closeModal();
      showToast('Slipped away unseen!');
    });
  }

  function syncNovelNavTabs() {
    const existingMap = bottomNav.querySelector('[data-tab="map"]');
    const existingPhone = bottomNav.querySelector('[data-tab="phone"]');
    if (currentCase && currentCase.novelMode) {
      injectNovelStyles();
      const verdictBtn = bottomNav.querySelector('[data-tab="verdict"]');
      if (!existingMap) {
        const mapBtn = document.createElement('button');
        mapBtn.className = 'nav-item';
        mapBtn.dataset.tab = 'map';
        mapBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg><span>Map</span>`;
        mapBtn.addEventListener('click', () => { activeNpcId = null; activeTab = 'map'; render(); });
        bottomNav.insertBefore(mapBtn, verdictBtn);
      }
      if (!existingPhone) {
        const phoneBtn = document.createElement('button');
        phoneBtn.className = 'nav-item';
        phoneBtn.dataset.tab = 'phone';
        phoneBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="2" width="12" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg><span>Phone</span>`;
        phoneBtn.addEventListener('click', () => { activeNpcId = null; activeTab = 'phone'; render(); });
        bottomNav.insertBefore(phoneBtn, verdictBtn);
      }
    } else {
      if (existingMap) existingMap.remove();
      if (existingPhone) existingPhone.remove();
      if (activeTab === 'map' || activeTab === 'phone') activeTab = 'briefing';
    }
  }

  function renderNovelMap() {
    const nv = state.novel;
    const currentLoc = getActiveNovelLocation();
    const hasPatrolSchedule = getClippedClueIds().has('s3_clue_patrol_schedule');
    const curfew = (currentCase.nightConfig && currentCase.nightConfig.curfewMinutes) || 1710;

    const unbackedList = getUnbackedCriticalClips();
    const stepMins = (currentCase.nightConfig && currentCase.nightConfig.travelStepMinutes) || 45;
    const ddLabel = unbackedList.length > 0 ? `Stash at Dead-Drop (${unbackedList.length} Unbacked)` : 'Stash at Dead-Drop';
    const ddStyle = unbackedList.length > 0 ? 'margin-top:0;font-size:12px;border-color:#e06c75;color:#e06c75;' : 'margin-top:0;font-size:12px;';
    const actionsHtml = !currentLoc.isDaylight
      ? `<div class="map-actions">
          <button id="btn-dead-drop" class="secondary-btn" style="${ddStyle}">${ddLabel}</button>
          <button id="btn-return-cell" class="secondary-btn" style="margin-top:0;font-size:12px;border-color:#b8955a;color:#e5c07b;">Return to Cell 4</button>
        </div>`
      : '';

    const cardsHtml = currentCase.locations
      .map((loc) => {
        const unlocked = isNovelLocationUnlocked(loc);
        const isCurrent = loc.id === nv.currentLocationId;
        const nextArrivalClock = nv.clockMinutes + ((currentCase.nightConfig && currentCase.nightConfig.travelStepMinutes) || 30);
        const hot = unlocked && !isCurrent && !loc.isDaylight && hasPatrolSchedule && isPatrolActive(loc, nextArrivalClock);
        const patrolText = hasPatrolSchedule && loc.patrolLabel ? ` • Patrol: ${loc.patrolLabel}` : '';
        const badge = isCurrent
          ? '<span class="map-badge here">Here</span>'
          : !unlocked
            ? '<span class="map-badge locked">Locked</span>'
            : hot
              ? '<span class="map-badge hot">Patrol Active</span>'
              : '<span class="map-badge open">Unlocked</span>';

        return `
          <button class="map-card ${isCurrent ? 'current' : ''} ${!unlocked ? 'locked' : ''} ${hot ? 'patrol-hot' : ''}" data-loc-id="${loc.id}" ${!unlocked || isCurrent ? 'disabled' : ''}>
            <div class="map-top">
              <span class="map-act">Act ${loc.act} • ${escapeHtml(loc.area)}</span>
              ${badge}
            </div>
            <div class="map-title">${escapeHtml(loc.name)}</div>
            <div class="map-sub">${unlocked ? escapeHtml(loc.isDaylight ? (loc.daylightLabel || 'Daylight') : `Travel: ${stepMins} min${patrolText}`) : escapeHtml(loc.unlockHint || 'LOCKED — Follow leads in your Notebook')}</div>
          </button>
        `;
      })
      .join('');

    mainView.innerHTML = `
      ${renderNovelHudHtml()}
      <div class="section-label">Kolkata Investigation Map</div>
      <p class="section-hint">Acts 2–10 stay strictly locked until you clip a valid lead. Every night hop takes ${stepMins} minutes—return to Cell 4 before 4:30 AM and avoid Police Patrol sweeps.</p>
      ${actionsHtml}
      <div class="map-list">${cardsHtml}</div>
    `;

    const ddBtn = document.getElementById('btn-dead-drop');
    if (ddBtn) {
      ddBtn.addEventListener('click', () => {
        const currentClues = Array.from(getClippedClueIds());
        let added = 0;
        currentClues.forEach((cid) => {
          if (!nv.deadDropClues.includes(cid)) {
            nv.deadDropClues.push(cid);
            added++;
          }
        });
        saveState();
        showToast(added > 0 ? `Backed up ${added} clue(s) at Howrah Locker #7` : 'All current clues already backed up');
        renderNovelMap();
      });
    }

    const retBtn = document.getElementById('btn-return-cell');
    if (retBtn) {
      retBtn.addEventListener('click', () => {
        const cluesNow = getClippedClueIds();
        const unbacked = getUnbackedCriticalClips();
        let burnedCount = 0;
        let shed9JustBurned = false;

        // 1. Check if Act 8 is complete -> returning to Cell 4 plants decoy ping & unlocks Act 9 (2:15 PM Daylight)
        const readyForDaylight =
          cluesNow.has('s3_clue_cloned_sim') &&
          cluesNow.has('s3_clue_transfer_order') &&
          !cluesNow.has('s3_clue_daylight_ready');

        // 2. Overnight Halder burn for any unbacked critical clues (Acts 2-7)
        if (!readyForDaylight && unbacked.length > 0) {
          const burnIds = new Set(unbacked.map((c) => c.id));
          burnedCount = unbacked.length;
          state.clips = state.clips.filter((c) => !burnIds.has(c.id));
        }

        // 3. Overnight Shed 9 torching if unlocked/visited without backing up the Ward C receipt
        const shed9 = currentCase.locations.find((l) => l.tamperOnNextNight);
        if (
          !readyForDaylight &&
          shed9 &&
          isNovelLocationUnlocked(shed9) &&
          !nv.shed9Torched &&
          !nv.deadDropClues.includes(shed9.tamperOnNextNight.protectedByClueId)
        ) {
          nv.shed9Torched = true;
          shed9JustBurned = true;
          clipToNotebook(shed9.tamperOnNextNight.torchedNote, 'Harbour Morning Report', shed9.tamperOnNextNight.torchedClueId);
        }

        nv.currentLocationId = (currentCase.nightConfig && currentCase.nightConfig.hubLocationId) || 'loc_1_lockup';
        nv.clockMinutes = (currentCase.nightConfig && currentCase.nightConfig.startMinutes) || 1410;
        nv.nightNumber += 1;
        nv.quarrel = 0;

        if (readyForDaylight) {
          clipToNotebook(
            'Decoy ping sent to Kidderpore Pier before dawn. At 2:15 PM in broad daylight, HC Tarun Ghosh jams the Presidency Yard gate log — Esplanade Tram Depot is now UNLOCKED on your Map.',
            'Cell 4 — Daylight Plan',
            's3_clue_daylight_ready'
          );
          saveState();
          modalCard.innerHTML = `
            <div class="outcome-badge" style="color:#e5c07b;margin-bottom:6px;">2:15 PM — BROAD DAYLIGHT FLIP</div>
            <h2 class="modal-title">Decoy Ping Sent — Yard Gate Jammed</h2>
            <p class="modal-text">Your fake midnight ping sent Devraj and Halder racing to Kidderpore Pier. It is now 2:15 PM in broad daylight—HC Tarun Ghosh just jammed the afternoon yard gate log. Open your City Map and head to Esplanade Tram Depot before the 3:00 PM cell check!</p>
            <button id="modal-daylight-ok" class="primary-btn">Open City Map (Act 9)</button>
          `;
          modalOverlay.classList.remove('hidden');
          document.getElementById('modal-daylight-ok').addEventListener('click', () => {
            closeModal();
            activeTab = 'map';
            render();
          });
          return;
        }

        saveState();

        if (burnedCount > 0 || shed9JustBurned) {
          const msgParts = [];
          if (burnedCount > 0) {
            msgParts.push(`Halder tracked your unbacked trail overnight and destroyed ${burnedCount} unbacked critical evidence item(s) from your Notebook before dawn.`);
          }
          if (shed9JustBurned) {
            msgParts.push('Shed 9 at Kidderpore Dockyard was gutted overnight by a petrol-free rainy flash blast! Call Capt. Arjun Nair on your Burner Phone and revisit Nirmal Sen at Kidderpore to recover his pocket carbon-copy backup.');
          } else {
            msgParts.push('Revisit the compromised scene(s) to re-collect secondary proof—and ALWAYS tap "Stash at Dead-Drop" before returning to Cell 4.');
          }
          modalCard.innerHTML = `
            <div class="outcome-badge" style="color:#e06c75;margin-bottom:6px;">OVERNIGHT TAMPERING — HALDER STRUCK</div>
            <h2 class="modal-title">Unbacked Evidence Burned</h2>
            <p class="modal-text">${escapeHtml(msgParts.join(' '))}</p>
            <button id="modal-burn-ok" class="primary-btn">Begin Night #${nv.nightNumber} (11:30 PM)</button>
          `;
          modalOverlay.classList.remove('hidden');
          document.getElementById('modal-burn-ok').addEventListener('click', () => {
            closeModal();
            activeTab = 'briefing';
            render();
          });
          return;
        }

        showToast(`Returned safely to Cell 4. Night #${nv.nightNumber} begins at 11:30 PM.`);
        activeTab = 'briefing';
        render();
      });
    }

    mainView.querySelectorAll('.map-card:not(.locked):not(.current)').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = currentCase.locations.find((l) => l.id === btn.dataset.locId);
        if (!target) return;
        if (!target.isDaylight) {
          const step = (currentCase.nightConfig && currentCase.nightConfig.travelStepMinutes) || 30;
          nv.clockMinutes += step;
          if (nv.clockMinutes > curfew && !target.isHub) {
            triggerNovelGameOver('You missed the 4:30 AM Presidency Lockup curfew. Morning cell-check discovered Cell 4 empty and triggered a citywide arrest.');
            return;
          }
          if (isPatrolActive(target, nv.clockMinutes)) {
            triggerNovelGameOver(`Police Patrol Intercept at ${target.name} (${formatClock(nv.clockMinutes)}). You walked straight into an active patrol sweep (${target.patrolLabel}).`);
            return;
          }
        }
        nv.currentLocationId = target.id;
        nv.quarrel = 0;
        activeNpcId = null;
        activeTab = 'briefing';
        saveState();
        render();
        if (target.recognitionEvent) {
          triggerRecognitionModal(target.recognitionEvent);
        }
      });
    });
  }

  function renderBurnerPhone() {
    const nv = state.novel;
    const loc = getActiveNovelLocation();
    const clues = getClippedClueIds();
    const hasPhone = clues.has('s3_clue_night_pass');

    if (!hasPhone) {
      mainView.innerHTML = `
        ${renderNovelHudHtml()}
        <div class="outcome-card">
          <div class="outcome-badge" style="color:#b8955a;">NO BURNER PHONE YET</div>
          <h2 class="outcome-title">Locked Inside Cell 4</h2>
          <p class="section-hint" style="margin-bottom:0;">Persuade the midnight lockup desk calmly in Act 1 to obtain a Burner Phone and Night-Pass.</p>
        </div>
      `;
      return;
    }

    if (loc && loc.act >= 9) {
      mainView.innerHTML = `
        ${renderNovelHudHtml()}
        <div class="outcome-card">
          <div class="outcome-badge" style="color:#e06c75;">BURNER SIM ABANDONED</div>
          <h2 class="outcome-title">Radio Silence Active</h2>
          <p class="section-hint" style="margin-bottom:0;">You planted your decoy Kidderpore ping and ditched the cloned Burner SIM before the 2:15 PM daylight escape.</p>
        </div>
      `;
      return;
    }

    const currentAct = getHighestUnlockedNovelAct();
    const docsHtml = (currentCase.doctors || [])
      .map((doc) => {
        const ds = nv.doctors[doc.id] || { annoyance: 0, mutedUntilAct: 0, consulted: false };
        const isMuted = ds.mutedUntilAct > currentAct;
        const hasReq = clues.has(doc.requiredClueId);
        const pips = [1, 2, 3].map((i) => `<span class="annoy-pip ${ds.annoyance >= i ? 'lit' : ''}"></span>`).join('');
        return `
          <div class="doc-card">
            <div class="doc-header">
              <span class="doc-name">${escapeHtml(doc.name)}</span>
              <div class="annoy-pips"><span>Annoyance</span>${pips}</div>
            </div>
            <div class="doc-spec">${escapeHtml(doc.specialty)}${isMuted ? ' • <strong style="color:#e06c75;">MUTED (2 ACTS)</strong>' : ''}</div>
            <button class="question-btn doc-call-btn" data-doc-id="${doc.id}" ${isMuted ? 'disabled' : ''}>
              ${hasReq ? escapeHtml(doc.goodPrompt) : escapeHtml(doc.badPrompt)}
            </button>
          </div>
        `;
      })
      .join('');

    mainView.innerHTML = `
      ${renderNovelHudHtml()}
      <div class="section-label">Burner Phone — Specialist Contacts</div>
      <p class="section-hint">Call trusted forensic specialists from your past cases. Calling without the right clipped evidence raises their Annoyance Meter fast (at 3, they mute you for 2 acts).</p>
      ${docsHtml}
    `;

    mainView.querySelectorAll('.doc-call-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const doc = currentCase.doctors.find((d) => d.id === btn.dataset.docId);
        if (!doc) return;
        const ds = nv.doctors[doc.id];
        const hasReq = getClippedClueIds().has(doc.requiredClueId);
        nv.burnerPings += 1;

        if (hasReq) {
          ds.annoyance = Math.min(3, ds.annoyance + 1);
          ds.consulted = true;
          clipToNotebook(doc.goodReply, `${doc.name} (Burner Phone)`, doc.goodClueId);
          modalCard.innerHTML = `
            <div class="outcome-badge" style="color:#4ade80;margin-bottom:6px;">BURNER CALL CONNECTED</div>
            <h2 class="modal-title">${escapeHtml(doc.name)}</h2>
            <p class="modal-text">“${escapeHtml(doc.goodReply)}”</p>
            <button id="modal-doc-ok" class="primary-btn">Saved to Notebook</button>
          `;
        } else {
          ds.annoyance = Math.min(3, ds.annoyance + 2);
          modalCard.innerHTML = `
            <div class="outcome-badge" style="color:#e06c75;margin-bottom:6px;">INCOMPLETE FACTS (+2 ANNOYANCE)</div>
            <h2 class="modal-title">${escapeHtml(doc.name)}</h2>
            <p class="modal-text">“${escapeHtml(doc.badReply)}”</p>
            <button id="modal-doc-ok" class="secondary-btn">Hang Up</button>
          `;
        }
        if (ds.annoyance >= 3) {
          ds.mutedUntilAct = getHighestUnlockedNovelAct() + 2;
        }
        saveState();
        modalOverlay.classList.remove('hidden');
        document.getElementById('modal-doc-ok').addEventListener('click', () => {
          closeModal();
          renderBurnerPhone();
        });
      });
    });
  }

  function triggerMidGameInterrupt(cfg) {
    state.interruptFired = true;
    if (cfg.killNpcId && state.npcs[cfg.killNpcId]) {
      state.npcs[cfg.killNpcId].deceased = true;
      state.npcs[cfg.killNpcId].stonewalled = true;
    }
    if (cfg.grantClueId) {
      state.clips.unshift({
        id: `clip_dispatch_${Date.now()}`,
        text: cfg.addBriefingNote || cfg.modalBody,
        source: 'Breaking Dispatch',
        clueId: cfg.grantClueId
      });
    }
    saveState();

    modalCard.innerHTML = `
      <div class="outcome-badge" style="color:#a85656;margin-bottom:6px;">BREAKING DISPATCH</div>
      <h2 class="modal-title">${escapeHtml(cfg.modalTitle)}</h2>
      <p class="modal-text">${escapeHtml(cfg.modalBody)}</p>
      <button id="modal-dispatch-ack" class="primary-btn">Proceed to Precinct Review</button>
    `;
    modalOverlay.classList.remove('hidden');
    document.getElementById('modal-dispatch-ack').addEventListener('click', () => {
      closeModal();
      if (currentCase.act1CloseFork) {
        openAct1CloseForkModal();
      } else {
        render();
      }
    });
  }

  function openAct1CloseForkModal() {
    const fork = currentCase.act1CloseFork;
    if (!fork) return;
    modalCard.innerHTML = `
      <div class="outcome-badge" style="color:#b8955a;margin-bottom:6px;">PRECINCT DECISION</div>
      <h2 class="modal-title">${escapeHtml(fork.title)}</h2>
      <p class="modal-text">${escapeHtml(fork.body)}</p>
      <button id="btn-fork-refuse" class="primary-btn">Refuse Closure &amp; Pull Archives</button>
      <button id="btn-fork-close" class="secondary-btn" style="border-color:#a85656;color:#d68a8a;">Sign Off &amp; Close Case</button>
    `;
    modalOverlay.classList.remove('hidden');

    document.getElementById('btn-fork-close').addEventListener('click', () => {
      closeModal();
      state.verdict.status = 'failed';
      state.verdict.failedReason = fork.badEndingBody;
      markCaseFailed(currentCase.id);
      activeTab = 'verdict';
      saveState();
      render();
    });

    document.getElementById('btn-fork-refuse').addEventListener('click', () => {
      closeModal();
      advanceToAct2();
    });
  }

  function advanceToAct2() {
    state.currentAct = 2;
    state.archiveUnlocked = true;
    currentCase.npcs.forEach((npc) => {
      const ns = state.npcs[npc.id];
      if (ns && !ns.deceased && npc.act2StartNode && npc.nodes[npc.act2StartNode]) {
        ns.currentNode = npc.act2StartNode;
        ns.stonewalled = false;
        ns.patience = npc.maxPatience;
        if (npc.nodes[npc.act2StartNode].reply) {
          ns.lastReply = npc.nodes[npc.act2StartNode].reply;
        }
      }
    });
    activeNpcId = null;
    activeTab = 'briefing';
    saveState();
    showToast('Act 2 Unlocked — Archive Pulled');
    render();
  }

  function removeClip(clipId) {
    state.clips = state.clips.filter((c) => c.id !== clipId);
    saveState();
    render();
  }

  // Silently check if an NPC has an available Notebook-triggered follow-up tree
  function resolveActiveFollowUp(npc, npcState) {
    const clues = getClippedClueIds();
    if (npcState.activeFollowUpId) {
      const existing = (npc.followUpTrees || []).find((f) => f.id === npcState.activeFollowUpId);
      if (existing && !npcState.completedFollowUps.includes(existing.id)) {
        return existing;
      }
      npcState.activeFollowUpId = null;
      npcState.activeFollowUpNode = null;
    }

    const eligible = (npc.followUpTrees || []).find((f) => {
      if (npcState.completedFollowUps.includes(f.id)) return false;
      if (Array.isArray(f.requiredClueIds) && f.requiredClueIds.length > 0) {
        return f.requiredClueIds.every((id) => clues.has(id));
      }
      return f.requiredClueId ? clues.has(f.requiredClueId) : false;
    });
    if (eligible) {
      npcState.activeFollowUpId = eligible.id;
      npcState.activeFollowUpNode = eligible.startNode;
      saveState();
      return eligible;
    }
    return null;
  }

  // Handle asking a question to an NPC
  function askQuestion(npc, option) {
    if (!Array.isArray(state.talkedToNpcs)) state.talkedToNpcs = [];
    if (!state.talkedToNpcs.includes(npc.id)) {
      state.talkedToNpcs.push(npc.id);
    }
    const npcState = state.npcs[npc.id];
    const activeFu = resolveActiveFollowUp(npc, npcState);

    if (activeFu) {
      const nextNode = activeFu.nodes[option.next];
      npcState.lastReply = nextNode.reply || getStonewallLine(npc);
      npcState.lastClueId = nextNode.clueId || null;
      npcState.lastExtraClueId = nextNode.extraClueId || null;
      npcState.activeFollowUpNode = option.next;

      if (!nextNode.options || nextNode.options.length === 0) {
        npcState.completedFollowUps.push(activeFu.id);
        npcState.activeFollowUpId = null;
        npcState.activeFollowUpNode = null;
      }
      saveState();
      render();
      if (option.armVerdictInterrupt && currentCase.onVerdictInterrupt && !state.interruptFired) {
        state.verdictInterruptArmed = true;
        saveState();
        showToast('Open Verdict tab to flag Tariq Mansour');
      }
      if (option.armPhaseInterrupt && currentCase.onPhaseInterrupt && !state.interruptFired) {
        state.phaseInterruptArmed = true;
        saveState();
      }
      if (option.triggerFork && currentCase.act1CloseFork && state.currentAct === 1) {
        openAct1CloseForkModal();
      }
      return;
    }

    if (npcState.stonewalled) {
      npcState.lastReply = getStonewallLine(npc);
      npcState.lastClueId = null;
      saveState();
      render();
      return;
    }

    if (npc.behavior === 'no_repeat') {
      const topic = option.topic || option.id;
      if (npcState.askedTopics.includes(topic)) {
        npcState.stonewalled = true;
        npcState.lastReply = getStonewallLine(npc);
        npcState.lastClueId = null;
        saveState();
        render();
        return;
      }
      npcState.askedTopics.push(topic);
    } else {
      const cost = typeof option.patienceCost === 'number' ? option.patienceCost : 1;
      npcState.patience = Math.max(0, npcState.patience - cost);
    }

    const nextNode = npc.nodes[option.next];
    npcState.currentNode = option.next;
    npcState.lastReply = nextNode.reply || getStonewallLine(npc);
    npcState.lastClueId = nextNode.clueId || null;
    npcState.lastExtraClueId = nextNode.extraClueId || null;

    if (currentCase.novelMode && state.novel) {
      if (option.quarrelCost) {
        state.novel.quarrel += option.quarrelCost;
      }
      if (nextNode.extraClueId) {
        clipToNotebook(nextNode.reply, npc.name, nextNode.extraClueId);
      }
      if (nextNode.gameOver || state.novel.quarrel >= 2) {
        triggerNovelGameOver(nextNode.gameOver || `You escalated a quarrel with ${npc.name}, drawing nearby police and ending your investigation.`);
        return;
      }
      if (option.triggerMidActDeath) {
        const activeLoc = getActiveNovelLocation();
        if (activeLoc && activeLoc.midActDeath && !state.npcs[activeLoc.midActDeath.killNpcId].deceased) {
          const md = activeLoc.midActDeath;
          state.npcs[md.killNpcId].deceased = true;
          state.npcs[md.killNpcId].stonewalled = true;
          clipToNotebook(md.modalBody, 'Breaking Incident', md.grantClueId);
          saveState();
          modalCard.innerHTML = `
            <div class="outcome-badge" style="color:#e06c75;margin-bottom:6px;">${escapeHtml(md.modalBadge)}</div>
            <h2 class="modal-title">${escapeHtml(md.modalTitle)}</h2>
            <p class="modal-text">${escapeHtml(md.modalBody)}</p>
            <button id="modal-midact-ok" class="primary-btn">Inspect Press &amp; Talk to Apprentice</button>
          `;
          modalOverlay.classList.remove('hidden');
          document.getElementById('modal-midact-ok').addEventListener('click', () => {
            closeModal();
            activeNpcId = null;
            render();
          });
          return;
        }
      }
    }

    if (
      (npc.behavior !== 'no_repeat' && npcState.patience <= 0) ||
      ((!nextNode.options || nextNode.options.length === 0) && (!nextNode.persuasionPool || nextNode.persuasionPool.length === 0))
    ) {
      npcState.stonewalled = true;
    }

    saveState();
    render();
  }

  function getStonewallLine(npc) {
    if (state && (state.currentAct || 1) >= 2 && npc.act2StonewallLine) {
      return npc.act2StonewallLine;
    }
    return npc.stonewallLine;
  }

  function getStonewallQuestions(npc) {
    if (state && (state.currentAct || 1) >= 2 && Array.isArray(npc.act2StonewallQuestions)) {
      return npc.act2StonewallQuestions;
    }
    return npc.stonewallQuestions || [];
  }

  function askStonewallLoop(npc) {
    const npcState = state.npcs[npc.id];
    npcState.lastReply = getStonewallLine(npc);
    npcState.lastClueId = null;
    saveState();
    render();
  }

  // Rendering Views
  function renderBriefing() {
    const novelLoc = currentCase.novelMode ? getActiveNovelLocation() : null;
    const b = novelLoc
      ? (novelLoc.torchedBriefing && state.novel && state.novel.shed9Torched ? novelLoc.torchedBriefing : novelLoc.briefing)
      : currentCase.multiAct && currentCase.briefingsByAct
        ? currentCase.briefingsByAct[String(state.currentAct || 1)] || currentCase.briefing
        : currentCase.briefing;
    const evHtml = b.evidence
      .map((ev) => {
        const clipped = isTextClipped(`${ev.title}: ${ev.summary}`, 'Crime Scene Briefing');
        return `
          <button class="evidence-item ${clipped ? 'clipped' : ''}" data-ev-id="${ev.id}">
            <div class="evidence-header">
              <span class="evidence-title">${escapeHtml(ev.title)}</span>
              <span class="clip-tag">${clipped ? 'Saved' : 'Tap to Note'}</span>
            </div>
            <p class="evidence-summary">${escapeHtml(ev.summary)}</p>
          </button>
        `;
      })
      .join('');

    mainView.innerHTML = `
      ${renderNovelHudHtml()}
      <div class="section-label">Incident Summary — ${escapeHtml(b.location)}</div>
      <div class="dossier-card">
        <div class="briefing-row">
          <div class="briefing-key">Victim</div>
          <div class="briefing-val">${escapeHtml(b.victim)}</div>
        </div>
        <div class="briefing-row">
          <div class="briefing-key">Discovery</div>
          <div class="briefing-val">${escapeHtml(b.discovery)}</div>
        </div>
        <div class="briefing-row">
          <div class="briefing-key">Forensic Report</div>
          <div class="briefing-val">${escapeHtml(b.forensics)}</div>
        </div>
        <div class="briefing-row">
          <div class="briefing-key">Atmosphere Note</div>
          <div class="briefing-val">${escapeHtml(b.atmosphere)}</div>
        </div>
      </div>

      <div class="section-label">Preliminary Scene Evidence</div>
      <p class="section-hint">Tap any evidence file to clip it into your Notebook. Not everything recovered at the scene is reliable.</p>
      <div class="evidence-list">${evHtml}</div>
      ${
        state.archiveUnlocked && currentCase.archiveFile
          ? (() => {
              const af = currentCase.archiveFile;
              const clippedAf = isTextClipped(`${af.title}: ${af.summary}`, 'Precinct Archive');
              return `
                <div class="section-label" style="margin-top:20px;">Unlocked Precinct Archive</div>
                <button class="evidence-item archive-card ${clippedAf ? 'clipped' : ''}" id="btn-archive-clip">
                  <div class="evidence-header">
                    <span class="evidence-title">${escapeHtml(af.title)}</span>
                    <span class="clip-tag">${clippedAf ? 'Saved' : 'Tap to Note'}</span>
                  </div>
                  <p class="evidence-summary">${escapeHtml(af.summary)}</p>
                </button>
              `;
            })()
          : ''
      }
      ${
        currentCase.multiAct && state.interruptFired && state.currentAct === 1
          ? `<button id="btn-open-fork-briefing" class="primary-btn" style="margin-top:16px;">Review Inspector Walsh's Closure Order</button>`
          : ''
      }
    `;

    const afBtn = document.getElementById('btn-archive-clip');
    if (afBtn && currentCase.archiveFile) {
      afBtn.addEventListener('click', () => {
        const af = currentCase.archiveFile;
        clipToNotebook(`${af.title}: ${af.summary}`, 'Precinct Archive', af.clueId);
        renderBriefing();
      });
    }
    const forkBtn = document.getElementById('btn-open-fork-briefing');
    if (forkBtn) {
      forkBtn.addEventListener('click', openAct1CloseForkModal);
    }

    mainView.querySelectorAll('.evidence-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ev = b.evidence.find((e) => e.id === btn.dataset.evId);
        if (ev) {
          clipToNotebook(`${ev.title}: ${ev.summary}`, 'Crime Scene Briefing', ev.clueId);
          renderBriefing();
        }
      });
    });
  }

  function renderPeopleList() {
    const novelLoc = currentCase.novelMode ? getActiveNovelLocation() : null;
    const visibleNpcs = currentCase.npcs.filter((npc) => {
      if (novelLoc) return npc.locationId === novelLoc.id;
      if (!Array.isArray(npc.availableInActs)) return true;
      return npc.availableInActs.includes(state.currentAct || 1);
    });
    const cardsHtml = visibleNpcs
      .map((npc) => {
        const svg = SILHOUETTES[npc.silhouette] || SILHOUETTES.default;
        const isDead = state.npcs[npc.id] && state.npcs[npc.id].deceased;
        return `
          <button class="npc-card ${isDead ? 'deceased' : ''}" data-npc-id="${npc.id}">
            <div class="silhouette-frame">${svg}</div>
            <div class="npc-info">
              <div class="npc-name">
                ${escapeHtml(npc.name)}
                ${isDead ? '<span class="deceased-badge">DECEASED</span>' : ''}
              </div>
              ${renderDossierMeta(npc.dossier)}
            </div>
          </button>
        `;
      })
      .join('');

    mainView.innerHTML = `
      ${renderNovelHudHtml()}
      <div class="section-label">Persons Connected to the Scene</div>
      <p class="section-hint">Public records reflect only what authorities know. Official files never tell the whole story.</p>
      <div class="npc-list">${cardsHtml}</div>
    `;

    mainView.querySelectorAll('.npc-card').forEach((card) => {
      card.addEventListener('click', () => {
        const nid = card.dataset.npcId;
        if (state.npcs[nid] && state.npcs[nid].deceased) {
          showToast('Deceased — past quotes remain in Notebook');
          return;
        }
        activeNpcId = nid;
        render();
      });
    });
  }

  function renderInterrogation(npcId) {
    const npc = currentCase.npcs.find((n) => n.id === npcId);
    if (!npc) {
      activeNpcId = null;
      renderPeopleList();
      return;
    }

    const npcState = state.npcs[npc.id];
    const activeFu = resolveActiveFollowUp(npc, npcState);
    const svg = SILHOUETTES[npc.silhouette] || SILHOUETTES.default;
    const clipped = isTextClipped(npcState.lastReply, npc.name);

    let options = [];
    let isLoopMode = false;

    if (activeFu) {
      const node = activeFu.nodes[npcState.activeFollowUpNode];
      options = node ? node.options || [] : [];
    } else if (!npcState.stonewalled) {
      const node = npc.nodes[npcState.currentNode];
      if (node && Array.isArray(node.persuasionPool) && node.persuasionPool.length > 0) {
        options = shuffleArray(
          node.persuasionPool.map((p, i) => ({
            id: `pers_${npc.id}_${i}`,
            text: p.variants[Math.floor(Math.random() * p.variants.length)],
            next: p.next,
            patienceCost: p.correct ? 0 : 1,
            quarrelCost: p.quarrelCost || 0
          }))
        );
      } else {
        options = node ? node.options || [] : [];
      }
      if (options.length === 0) {
        npcState.stonewalled = true;
        isLoopMode = true;
      }
    } else {
      isLoopMode = true;
    }

    const questionsHtml = isLoopMode
      ? getStonewallQuestions(npc)
          .map(
            (q, idx) =>
              `<button class="question-btn" data-loop-idx="${idx}">${escapeHtml(q)}</button>`
          )
          .join('')
      : options
          .map(
            (opt, idx) =>
              `<button class="question-btn" data-opt-idx="${idx}">${escapeHtml(opt.text)}</button>`
          )
          .join('');

    mainView.innerHTML = `
      <div class="back-row">
        <button id="btn-back-people" class="back-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          All People
        </button>
      </div>

      <div class="interrogation-header">
        <div class="silhouette-frame large">${svg}</div>
        <div class="npc-info">
          <div class="npc-name">${escapeHtml(npc.name)}</div>
          ${renderDossierMeta(npc.dossier)}
        </div>
      </div>

      <div id="dialogue-card" class="dialogue-box ${clipped ? 'clipped' : ''}" role="button" tabindex="0">
        <div class="dialogue-text">“${formatDialogueHtml(npcState.lastReply)}”</div>
        <div class="dialogue-footer">
          <span>— ${escapeHtml(npc.name)}</span>
          <span>${clipped ? 'Saved in Notebook' : 'Tap quote to save'}</span>
        </div>
      </div>

      <div class="options-label">Questions</div>
      <div class="question-list">${questionsHtml}</div>
    `;

    document.getElementById('btn-back-people').addEventListener('click', () => {
      activeNpcId = null;
      render();
      checkPhaseInterrupt();
    });

    const dialogueCard = document.getElementById('dialogue-card');
    dialogueCard.addEventListener('click', () => {
      clipToNotebook(npcState.lastReply, npc.name, npcState.lastClueId, npcState.lastExtraClueId || null);
      renderInterrogation(npc.id);
    });

    if (isLoopMode) {
      mainView.querySelectorAll('.question-btn').forEach((btn) => {
        btn.addEventListener('click', () => askStonewallLoop(npc));
      });
    } else {
      mainView.querySelectorAll('.question-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const opt = options[Number(btn.dataset.optIdx)];
          if (opt) askQuestion(npc, opt);
        });
      });
    }
  }

  function renderNotebook() {
    const clipsHtml =
      state.clips.length === 0
        ? `<div class="empty-state">No statements or evidence clipped yet.<br/>Tap any evidence card or NPC reply to save it here automatically.</div>`
        : `<div class="clip-list">
            ${state.clips
              .map(
                (clip) => `
              <div class="clip-card">
                <button class="clip-remove" data-clip-id="${clip.id}" aria-label="Remove note">&times;</button>
                <div class="clip-quote">“${formatDialogueHtml(clip.text)}”</div>
                <div class="clip-source">— ${escapeHtml(clip.source)}</div>
              </div>
            `
              )
              .join('')}
          </div>`;

    mainView.innerHTML = `
      <div class="section-label">Clipped Statements & Evidence (${state.clips.length})</div>
      ${clipsHtml}

      <div class="section-label">Detective's Scratchpad</div>
      <p class="section-hint">Track contradictions, timelines, and theories. Saves automatically on your device.</p>
      <textarea id="scratchpad-input" class="scratchpad" placeholder="Write your deductions here...">${escapeHtml(state.scratchpad)}</textarea>
    `;

    mainView.querySelectorAll('.clip-remove').forEach((btn) => {
      btn.addEventListener('click', () => removeClip(btn.dataset.clipId));
    });

    const pad = document.getElementById('scratchpad-input');
    pad.addEventListener('input', () => {
      state.scratchpad = pad.value;
      saveState();
    });
  }

  function renderVerdict() {
    const v = state.verdict;
    const verdictData = currentCase.verdict;

    if (v.status === 'solved') {
      const arrestedNames = Array.isArray(verdictData.blocks)
        ? 'The Entire Ward C Syndicate & Corrupt Officials'
        : Array.isArray(verdictData.victims)
        ? Array.from(new Set(verdictData.victims.map((x) => x.culpritId)))
            .map((id) => {
              const n = currentCase.npcs.find((x) => x.id === id);
              return n ? n.name : id;
            })
            .join(' & ')
        : Array.isArray(verdictData.culpritIds)
          ? verdictData.culpritIds
              .map((id) => {
                const n = currentCase.npcs.find((x) => x.id === id);
                return n ? n.name : id;
              })
              .join(' & ')
          : (currentCase.npcs.find((n) => n.id === verdictData.culpritId) || { name: 'Culprit' }).name;
      const timelineHtml = verdictData.solutionBreakdown
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('');
      const jv = verdictData.judgeVerdict;
      const judgeHtml = jv
        ? `
          <div class="judge-verdict-card">
            <div class="judge-court">${escapeHtml(jv.court || 'HIGH COURT — BENCH VERDICT')}</div>
            <h3 class="judge-title">${escapeHtml(jv.rulingTitle || "Judge's Final Verdict")}</h3>
            <blockquote class="judge-speech">${escapeHtml(jv.speech)}</blockquote>
            <ul class="judge-orders">
              ${(jv.orders || []).map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
            </ul>
            <p class="judge-closing">${escapeHtml(jv.closing || '')}</p>
            <div class="judge-sign">— ${escapeHtml(jv.judge || 'Presiding Judge')}</div>
          </div>
        `
        : '';
      mainView.innerHTML = `
        <div class="outcome-card solved">
          <div class="outcome-badge">Case Closed — Conviction Secured</div>
          <h2 class="outcome-title">${escapeHtml(arrestedNames)} Arrested</h2>
          <p class="section-hint" style="margin-bottom:0;">Every piece of the timeline aligned. Your deduction dismantled the staged evidence and exposed the true sequence of events.</p>
          <ul class="timeline-list">${timelineHtml}</ul>
        </div>
        ${judgeHtml}
        <button id="btn-replay" class="secondary-btn">Replay Case From Scratch</button>
      `;
      document.getElementById('btn-replay').addEventListener('click', confirmResetModal);
      return;
    }

    if (v.status === 'failed') {
      mainView.innerHTML = `
        <div class="outcome-card failed">
          <div class="outcome-badge">Case Dismissed — Wrong Submission</div>
          <h2 class="outcome-title">Investigation Failed</h2>
          <p class="section-hint" style="margin-bottom:0;">${escapeHtml(v.failedReason)}</p>
        </div>
        <p class="section-hint">The case has been closed due to an incorrect charge. To attempt this mystery again, restart the investigation from scratch.</p>
        <button id="btn-restart-failed" class="primary-btn">Restart Case From Scratch</button>
      `;
      document.getElementById('btn-restart-failed').addEventListener('click', () => {
        resetCurrentCase();
      });
      return;
    }

    if (currentCase.verdictMode === 'GRAND_VERDICT' && Array.isArray(verdictData.blocks)) {
      const loc = getActiveNovelLocation();
      if (!loc || loc.act < 10) {
        mainView.innerHTML = `
          ${renderNovelHudHtml()}
          <div class="outcome-card">
            <div class="outcome-badge" style="color:#b8955a;">COURTROOM 1 NOT REACHED YET</div>
            <h2 class="outcome-title">Complete All 10 Acts First</h2>
            <p class="section-hint" style="margin-bottom:0;">Follow your Notebook leads across Kolkata, survive the night patrols, recover the Sovereign Star Ruby in broad daylight (Act 9), and enter Calcutta High Court (Act 10) to submit the Grand Verdict.</p>
          </div>
        `;
        return;
      }

      const bIdx = v.grandBlockIndex || 0;
      const totalB = verdictData.blocks.length;
      const blk = verdictData.blocks[bIdx];
      const picked = Array.isArray(v.grandSelected) ? v.grandSelected : [];
      if (!v.grandOrders) {
        v.grandOrders = verdictData.blocks.map((b) => shuffleArray(b.options.map((o) => o.id)));
        saveState();
      }
      const ord = v.grandOrders[bIdx] || blk.options.map((o) => o.id);

      const gHeader = `
        ${renderNovelHudHtml()}
        <div class="outcome-badge" style="color:#b8955a;margin-bottom:8px;">COURTROOM 1 GRAND VERDICT — PART ${bIdx + 1} OF ${totalB}</div>
        <div class="verdict-stepper">
          ${verdictData.blocks.map((_, i) => `<div class="step-pill ${bIdx === i ? 'active' : bIdx > i ? 'done' : ''}">Part ${i + 1}</div>`).join('')}
        </div>
        <div class="verdict-warning">Sudden-death televised High Court verdict: one single error lets Minister Banerjee's counsel bury the hearing forever.</div>
      `;

      const choicesHtml = ord
        .map((id) => {
          const item = blk.options.find((o) => o.id === id);
          const isSel = picked.includes(id);
          if (blk.type === 'multi') {
            return `<button class="choice-item multi-item ${isSel ? 'selected' : ''}" data-val="${id}"><span class="multi-check">${isSel ? '✓' : ''}</span><span>${escapeHtml(item.text)}</span></button>`;
          }
          return `<button class="choice-item ${isSel ? 'selected' : ''}" data-val="${id}">${escapeHtml(item.text)}</button>`;
        })
        .join('');

      mainView.innerHTML = `
        ${gHeader}
        <div class="section-label">${escapeHtml(blk.label)}</div>
        <div class="choice-list">${choicesHtml}</div>
        <button id="btn-submit-grand" class="primary-btn" ${picked.length > 0 ? '' : 'disabled'}>${bIdx + 1 >= totalB ? 'Deliver Final Verdict on Live TV' : `Confirm Part ${bIdx + 1} & Proceed`}</button>
      `;

      mainView.querySelectorAll('.choice-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.val;
          if (blk.type === 'multi') {
            if (!Array.isArray(v.grandSelected)) v.grandSelected = [];
            const ix = v.grandSelected.indexOf(val);
            if (ix >= 0) v.grandSelected.splice(ix, 1);
            else if (v.grandSelected.length < 4) v.grandSelected.push(val);
          } else {
            v.grandSelected = [val];
          }
          saveState();
          renderVerdict();
        });
      });

      document.getElementById('btn-submit-grand').addEventListener('click', () => {
        let ok = false;
        if (blk.type === 'multi') {
          const exp = blk.correctIds.slice().sort().join('|');
          const act = (v.grandSelected || []).slice().sort().join('|');
          ok = exp === act;
        } else {
          ok = (v.grandSelected || [])[0] === blk.correctId;
        }
        if (ok) {
          if (bIdx + 1 < totalB) {
            v.grandBlockIndex = bIdx + 1;
            v.grandSelected = [];
            saveState();
            showToast(`Part ${bIdx + 1} upheld by the Chief Justice!`);
            renderVerdict();
          } else {
            v.status = 'solved';
            markCaseSolved(currentCase.id);
            saveState();
            renderVerdict();
          }
        } else {
          v.status = 'failed';
          v.failedReason = `Part ${bIdx + 1} collapsed under Minister Banerjee's cross-examination. The Chief Justice dismissed your motion and DCP Mitra took you back into custody.`;
          markCaseFailed(currentCase.id);
          saveState();
          renderVerdict();
        }
      });
      return;
    }

    if (currentCase.verdictMode === 'INTERCEPT_AMBUSH') {
      if (state.currentAct < 2) {
        mainView.innerHTML = `
          <div class="outcome-card">
            <div class="outcome-badge" style="color:#b8955a;">INTERCEPT LOCKED — ACT 1 IN PROGRESS</div>
            <h2 class="outcome-title">Complete Act 1 First</h2>
            <p class="section-hint" style="margin-bottom:0;">Investigate Beatrice Lin's death, clip the evidence, and report your prime suspect to Inspector Greg Walsh before filing a verdict.</p>
          </div>
        `;
        return;
      }

      const livingIds = v.culpritOrder.filter((id) => !(state.npcs[id] && state.npcs[id].deceased));
      const livingPatsyIds = (v.patsyOrder || v.culpritOrder).filter((id) => !(state.npcs[id] && state.npcs[id].deceased));
      const ambushStepper = `
        <div class="verdict-stepper">
          <div class="step-pill ${v.stage === 1 ? 'active' : v.stage > 1 ? 'done' : ''}">1. Killer</div>
          <div class="step-pill ${v.stage === 2 ? 'active' : v.stage > 2 ? 'done' : ''}">2. Patsy</div>
          <div class="step-pill ${v.stage === 3 ? 'active' : v.stage > 3 ? 'done' : ''}">3. Method</div>
          <div class="step-pill ${v.stage === 4 ? 'active' : ''}">4. Ambush</div>
        </div>
        <div class="verdict-warning">Live Intercept Ambush: any wrong selection lets the killer finish staging the scene and vanish.</div>
      `;

      if (v.stage === 1) {
        const html = livingIds.map((id) => {
          const npc = currentCase.npcs.find((n) => n.id === id);
          return `<button class="choice-item ${v.selectedCulprit === id ? 'selected' : ''}" data-val="${id}">${escapeHtml(npc.name)}</button>`;
        }).join('');
        mainView.innerHTML = `${ambushStepper}<div class="section-label">Stage 1 — Identify the Real Killer</div><div class="choice-list">${html}</div><button id="btn-submit-verdict" class="primary-btn" ${v.selectedCulprit ? '' : 'disabled'}>Confirm Killer</button>`;
        mainView.querySelectorAll('.choice-item').forEach((btn) => btn.addEventListener('click', () => { v.selectedCulprit = btn.dataset.val; saveState(); renderVerdict(); }));
        document.getElementById('btn-submit-verdict').addEventListener('click', () => {
          if (v.selectedCulprit === verdictData.culpritId) { v.stage = 2; saveState(); showToast('Killer locked. Who is the next patsy?'); renderVerdict(); }
          else { v.status = 'failed'; v.failedReason = 'You targeted the wrong suspect. The real killer staged Mina Park\'s death and vanished.'; markCaseFailed(currentCase.id); saveState(); renderVerdict(); }
        });
        return;
      }
      if (v.stage === 2) {
        const html = livingPatsyIds.map((id) => {
          const npc = currentCase.npcs.find((n) => n.id === id);
          return `<button class="choice-item ${v.selectedPatsy === id ? 'selected' : ''}" data-val="${id}">${escapeHtml(npc.name)}</button>`;
        }).join('');
        mainView.innerHTML = `${ambushStepper}<div class="section-label">Stage 2 — Next Patsy to Save Tonight</div><div class="choice-list">${html}</div><button id="btn-submit-verdict" class="primary-btn" ${v.selectedPatsy ? '' : 'disabled'}>Confirm Patsy</button>`;
        mainView.querySelectorAll('.choice-item').forEach((btn) => btn.addEventListener('click', () => { v.selectedPatsy = btn.dataset.val; saveState(); renderVerdict(); }));
        document.getElementById('btn-submit-verdict').addEventListener('click', () => {
          if (v.selectedPatsy === verdictData.correctPatsyId) { v.stage = 3; saveState(); showToast('Patsy confirmed. Identify the method.'); renderVerdict(); }
          else { v.status = 'failed'; v.failedReason = 'You sent protection to the wrong person. The true patsy was staged before police arrived.'; markCaseFailed(currentCase.id); saveState(); renderVerdict(); }
        });
        return;
      }
      if (v.stage === 3) {
        const html = v.motiveOrder.map((id) => {
          const m = verdictData.motives.find((item) => item.id === id);
          return `<button class="choice-item ${v.selectedMotive === id ? 'selected' : ''}" data-val="${id}">${escapeHtml(m.text)}</button>`;
        }).join('');
        mainView.innerHTML = `${ambushStepper}<div class="section-label">Stage 3 — Exact Method &amp; Staging (10 Options)</div><div class="choice-list">${html}</div><button id="btn-submit-verdict" class="primary-btn" ${v.selectedMotive ? '' : 'disabled'}>Confirm Method</button>`;
        mainView.querySelectorAll('.choice-item').forEach((btn) => btn.addEventListener('click', () => { v.selectedMotive = btn.dataset.val; saveState(); renderVerdict(); }));
        document.getElementById('btn-submit-verdict').addEventListener('click', () => {
          if (v.selectedMotive === verdictData.correctMethodId) { v.stage = 4; saveState(); showToast('Method confirmed. Set the ambush coordinates.'); renderVerdict(); }
          else { v.status = 'failed'; v.failedReason = 'Your forensic brief was wrong, and the precinct stalled the raid until it was too late.'; markCaseFailed(currentCase.id); saveState(); renderVerdict(); }
        });
        return;
      }
      if (v.stage === 4) {
        const html = v.procedureOrder.map((id) => {
          const p = verdictData.procedures.find((item) => item.id === id);
          return `<button class="choice-item ${v.selectedProcedure === id ? 'selected' : ''}" data-val="${id}">${escapeHtml(p.text)}</button>`;
        }).join('');
        mainView.innerHTML = `${ambushStepper}<div class="section-label">Stage 4 — Intercept Location &amp; Time (10 Options)</div><div class="choice-list">${html}</div><button id="btn-submit-verdict" class="primary-btn" ${v.selectedProcedure ? '' : 'disabled'}>Launch Red-Handed Ambush</button>`;
        mainView.querySelectorAll('.choice-item').forEach((btn) => btn.addEventListener('click', () => { v.selectedProcedure = btn.dataset.val; saveState(); renderVerdict(); }));
        document.getElementById('btn-submit-verdict').addEventListener('click', () => {
          if (v.selectedProcedure === verdictData.correctLocationId) { v.status = 'solved'; markCaseSolved(currentCase.id); saveState(); renderVerdict(); }
          else { v.status = 'failed'; v.failedReason = 'The raid hit an empty address. At 9:32 PM across town, Noah Kells finished staging Mina Park and vanished.'; markCaseFailed(currentCase.id); saveState(); renderVerdict(); }
        });
        return;
      }
    }

    if (currentCase.verdictMode === 'MULTI_VICTIM' && Array.isArray(verdictData.victims)) {
      if (currentCase.multiAct && state.currentAct < 2) {
        mainView.innerHTML = `
          <div class="outcome-card">
            <div class="outcome-badge" style="color:#b8955a;">VERDICT LOCKED — INVESTIGATION IN PROGRESS</div>
            <h2 class="outcome-title">Continue Your Investigation First</h2>
            <p class="section-hint" style="margin-bottom:0;">Question the household and clip the key forensic evidence before submitting your final verdict.</p>
          </div>
        `;
        return;
      }

      const vIdx = v.victimIndex || 0;
      const totalVictims = verdictData.victims.length;
      const activeV = verdictData.victims[vIdx];
      const orders = (v.multiVictimOrders && v.multiVictimOrders[vIdx]) || {
        culpritOrder: v.culpritOrder,
        motiveOrder: activeV.motives.map((m) => m.id),
        procedureOrder: activeV.procedures.map((p) => p.id)
      };

      const mvHeader = `
        <div class="outcome-badge" style="color:#b8955a;margin-bottom:8px;">
          VICTIM ${vIdx + 1} OF ${totalVictims} — ${escapeHtml(activeV.victimName)}
        </div>
        <div class="verdict-stepper">
          <div class="step-pill ${v.stage === 1 ? 'active' : v.stage > 1 ? 'done' : ''}">1. Culprit</div>
          <div class="step-pill ${v.stage === 2 ? 'active' : v.stage > 2 ? 'done' : ''}">2. Motive</div>
          <div class="step-pill ${v.stage === 3 ? 'active' : ''}">3. Procedure</div>
        </div>
        <div class="verdict-warning">Sudden-death multi-murder verdict: solve each victim's Culprit, Motive, and Procedure independently. Any single wrong pick fails the case.</div>
      `;

      if (v.stage === 1) {
        const html = orders.culpritOrder
          .map((id) => {
            const npc = currentCase.npcs.find((n) => n.id === id);
            return `<button class="choice-item ${v.selectedCulprit === id ? 'selected' : ''}" data-val="${id}">${escapeHtml(npc.name)}</button>`;
          })
          .join('');
        mainView.innerHTML = `${mvHeader}<div class="section-label">Stage 1 — Who Killed This Victim?</div><div class="choice-list">${html}</div><button id="btn-submit-verdict" class="primary-btn" ${v.selectedCulprit ? '' : 'disabled'}>Submit Culprit</button>`;
        mainView.querySelectorAll('.choice-item').forEach((btn) =>
          btn.addEventListener('click', () => {
            v.selectedCulprit = btn.dataset.val;
            saveState();
            renderVerdict();
          })
        );
        document.getElementById('btn-submit-verdict').addEventListener('click', () => {
          if (v.selectedCulprit === activeV.culpritId) {
            v.stage = 2;
            saveState();
            showToast('Culprit confirmed. State the motive.');
            renderVerdict();
          } else {
            v.status = 'failed';
            v.failedReason = `You indicted the wrong person for ${activeV.victimName}. The real killer escaped before warrants could be corrected.`;
            markCaseFailed(currentCase.id);
            saveState();
            renderVerdict();
          }
        });
        return;
      }

      if (v.stage === 2) {
        const html = orders.motiveOrder
          .map((id) => {
            const m = activeV.motives.find((item) => item.id === id);
            return `<button class="choice-item ${v.selectedMotive === id ? 'selected' : ''}" data-val="${id}">${escapeHtml(m.text)}</button>`;
          })
          .join('');
        mainView.innerHTML = `${mvHeader}<div class="section-label">Stage 2 — Motive (10 Options)</div><div class="choice-list">${html}</div><button id="btn-submit-verdict" class="primary-btn" ${v.selectedMotive ? '' : 'disabled'}>Submit Motive</button>`;
        mainView.querySelectorAll('.choice-item').forEach((btn) =>
          btn.addEventListener('click', () => {
            v.selectedMotive = btn.dataset.val;
            saveState();
            renderVerdict();
          })
        );
        document.getElementById('btn-submit-verdict').addEventListener('click', () => {
          if (v.selectedMotive === activeV.correctMotiveId) {
            v.stage = 3;
            saveState();
            showToast('Motive confirmed. Reconstruct the procedure.');
            renderVerdict();
          } else {
            v.status = 'failed';
            v.failedReason = `Your stated motive for ${activeV.victimName} collapsed under cross-examination.`;
            markCaseFailed(currentCase.id);
            saveState();
            renderVerdict();
          }
        });
        return;
      }

      if (v.stage === 3) {
        const html = orders.procedureOrder
          .map((id) => {
            const p = activeV.procedures.find((item) => item.id === id);
            return `<button class="choice-item ${v.selectedProcedure === id ? 'selected' : ''}" data-val="${id}">${escapeHtml(p.text)}</button>`;
          })
          .join('');
        const isLast = vIdx + 1 >= totalVictims;
        mainView.innerHTML = `${mvHeader}<div class="section-label">Stage 3 — Exact Procedure (10 Options)</div><div class="choice-list">${html}</div><button id="btn-submit-verdict" class="primary-btn" ${v.selectedProcedure ? '' : 'disabled'}>${isLast ? 'Submit Final Reconstruction' : `Confirm & Proceed to Victim ${vIdx + 2}`}</button>`;
        mainView.querySelectorAll('.choice-item').forEach((btn) =>
          btn.addEventListener('click', () => {
            v.selectedProcedure = btn.dataset.val;
            saveState();
            renderVerdict();
          })
        );
        document.getElementById('btn-submit-verdict').addEventListener('click', () => {
          if (v.selectedProcedure === activeV.correctProcedureId) {
            if (!isLast) {
              v.victimIndex = vIdx + 1;
              v.stage = 1;
              v.selectedCulprit = null;
              v.selectedMotive = null;
              v.selectedProcedure = null;
              saveState();
              showToast(`Murder #${vIdx + 1} solved! Now solve Murder #${vIdx + 2}.`);
              renderVerdict();
            } else {
              v.status = 'solved';
              markCaseSolved(currentCase.id);
              saveState();
              renderVerdict();
            }
          } else {
            v.status = 'failed';
            v.failedReason = `Your reconstruction for ${activeV.victimName} contradicted the forensic evidence. The defense dismantled the case.`;
            markCaseFailed(currentCase.id);
            saveState();
            renderVerdict();
          }
        });
        return;
      }
    }

    if (currentCase.verdictMode === 'MULTI_CULPRIT') {
      const multiStepper = `
        <div class="verdict-stepper">
          <div class="step-pill ${v.stage === 1 ? 'active' : v.stage > 1 ? 'done' : ''}">1. Culprits</div>
          <div class="step-pill ${v.stage === 2 ? 'active' : v.stage > 2 ? 'done' : ''}">2. Motive</div>
          <div class="step-pill ${v.stage === 3 ? 'active' : ''}">3. Procedure</div>
        </div>
        <div class="verdict-warning">Multi-Suspect Sudden-Death Verdict: select ALL true culprits (could be 1, 2, or 3 people). Any missing or wrong pick fails the case.</div>
      `;

      if (v.stage === 1) {
        const picked = Array.isArray(v.selectedCulprits) ? v.selectedCulprits : [];
        const choicesHtml = v.culpritOrder
          .map((id) => {
            const npc = currentCase.npcs.find((n) => n.id === id);
            const isSel = picked.includes(id);
            return `<button class="choice-item multi-item ${isSel ? 'selected' : ''}" data-val="${id}">
              <span class="multi-check">${isSel ? '✓' : ''}</span>
              <span>${escapeHtml(npc.name)}</span>
            </button>`;
          })
          .join('');

        mainView.innerHTML = `
          ${multiStepper}
          <div class="section-label">Stage 1 — Select All True Culprits (1–3)</div>
          <div class="choice-list">${choicesHtml}</div>
          <button id="btn-submit-verdict" class="primary-btn" ${picked.length > 0 ? '' : 'disabled'}>Submit Selected Culprit${picked.length > 1 ? 's' : ''} (${picked.length})</button>
        `;

        mainView.querySelectorAll('.choice-item').forEach((btn) => {
          btn.addEventListener('click', () => {
            const val = btn.dataset.val;
            if (!Array.isArray(v.selectedCulprits)) v.selectedCulprits = [];
            const idx = v.selectedCulprits.indexOf(val);
            if (idx >= 0) {
              v.selectedCulprits.splice(idx, 1);
            } else if (v.selectedCulprits.length < 3) {
              v.selectedCulprits.push(val);
            } else {
              showToast('Maximum 3 suspects can be selected');
            }
            saveState();
            renderVerdict();
          });
        });

        document.getElementById('btn-submit-verdict').addEventListener('click', () => {
          const expected = (verdictData.culpritIds || []).slice().sort().join('|');
          const actual = (v.selectedCulprits || []).slice().sort().join('|');
          if (actual === expected) {
            v.stage = 2;
            saveState();
            showToast('Culprits confirmed. State the motive.');
            renderVerdict();
          } else {
            v.status = 'failed';
            v.failedReason = 'Your indictment missed an accomplice or accused an innocent party. The case collapsed before warrants could be served.';
            markCaseFailed(currentCase.id);
            saveState();
            renderVerdict();
          }
        });
        return;
      }
      // Stages 2 & 3 fall through to standard Motive & Procedure below
    }

    const stepperHtml = `
      <div class="verdict-stepper">
        <div class="step-pill ${v.stage === 1 ? 'active' : v.stage > 1 ? 'done' : ''}">1. Culprit</div>
        <div class="step-pill ${v.stage === 2 ? 'active' : v.stage > 2 ? 'done' : ''}">2. Motive</div>
        <div class="step-pill ${v.stage === 3 ? 'active' : ''}">3. Procedure</div>
      </div>
      <div class="verdict-warning">Sudden-death verdict: submitting an incorrect selection at any stage immediately fails the case.</div>
    `;

    if (v.stage === 1) {
      const choicesHtml = v.culpritOrder
        .map((id) => {
          const npc = currentCase.npcs.find((n) => n.id === id);
          const selected = v.selectedCulprit === id;
          return `<button class="choice-item ${selected ? 'selected' : ''}" data-val="${id}">${escapeHtml(npc.name)}</button>`;
        })
        .join('');

      mainView.innerHTML = `
        ${stepperHtml}
        <div class="section-label">Stage 1 — Identify the Culprit</div>
        <div class="choice-list">${choicesHtml}</div>
        <button id="btn-submit-verdict" class="primary-btn" ${v.selectedCulprit ? '' : 'disabled'}>Submit Culprit</button>
      `;

      mainView.querySelectorAll('.choice-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          v.selectedCulprit = btn.dataset.val;
          saveState();
          renderVerdict();
        });
      });

      document.getElementById('btn-submit-verdict').addEventListener('click', () => {
        if (v.selectedCulprit === verdictData.culpritId) {
          v.stage = 2;
          saveState();
          showToast('Culprit confirmed. State the motive.');
          renderVerdict();
        } else {
          v.status = 'failed';
          v.failedReason = 'You indicted the wrong person. The true culprit walked free before the warrant could be corrected.';
          markCaseFailed(currentCase.id);
          saveState();
          renderVerdict();
        }
      });
      return;
    }

    if (v.stage === 2) {
      const choicesHtml = v.motiveOrder
        .map((id) => {
          const m = verdictData.motives.find((item) => item.id === id);
          const selected = v.selectedMotive === id;
          return `<button class="choice-item ${selected ? 'selected' : ''}" data-val="${id}">${escapeHtml(m.text)}</button>`;
        })
        .join('');

      mainView.innerHTML = `
        ${stepperHtml}
        <div class="section-label">Stage 2 — Reason of Conviction (10 Options)</div>
        <div class="choice-list">${choicesHtml}</div>
        <button id="btn-submit-verdict" class="primary-btn" ${v.selectedMotive ? '' : 'disabled'}>Submit Motive</button>
      `;

      mainView.querySelectorAll('.choice-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          v.selectedMotive = btn.dataset.val;
          saveState();
          renderVerdict();
        });
      });

      document.getElementById('btn-submit-verdict').addEventListener('click', () => {
        if (v.selectedMotive === verdictData.correctMotiveId) {
          v.stage = 3;
          saveState();
          showToast('Motive confirmed. Reconstruct the procedure.');
          renderVerdict();
        } else {
          v.status = 'failed';
          v.failedReason = 'Your stated motive collapsed under cross-examination. Without a proven reason of conviction, the prosecutor dropped the charge.';
          markCaseFailed(currentCase.id);
          saveState();
          renderVerdict();
        }
      });
      return;
    }

    if (v.stage === 3) {
      const choicesHtml = v.procedureOrder
        .map((id) => {
          const p = verdictData.procedures.find((item) => item.id === id);
          const selected = v.selectedProcedure === id;
          return `<button class="choice-item ${selected ? 'selected' : ''}" data-val="${id}">${escapeHtml(p.text)}</button>`;
        })
        .join('');

      mainView.innerHTML = `
        ${stepperHtml}
        <div class="section-label">Stage 3 — Exact Procedure of the Crime (10 Options)</div>
        <div class="choice-list">${choicesHtml}</div>
        <button id="btn-submit-verdict" class="primary-btn" ${v.selectedProcedure ? '' : 'disabled'}>Submit Final Reconstruction</button>
      `;

      mainView.querySelectorAll('.choice-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          v.selectedProcedure = btn.dataset.val;
          saveState();
          renderVerdict();
        });
      });

      document.getElementById('btn-submit-verdict').addEventListener('click', () => {
        if (v.selectedProcedure === verdictData.correctProcedureId) {
          v.status = 'solved';
          markCaseSolved(currentCase.id);
          saveState();
          renderVerdict();
        } else {
          v.status = 'failed';
          v.failedReason = 'Your reconstruction of how the crime was committed contradicted the forensic evidence. The defense dismantled the case in court.';
          markCaseFailed(currentCase.id);
          saveState();
          renderVerdict();
        }
      });
    }
  }

  function render() {
    if (!currentCase || !state) return;

    bottomNav.querySelectorAll('.nav-item').forEach((item) => {
      item.classList.toggle('active', item.dataset.tab === activeTab);
    });

    if (activeTab === 'briefing') {
      renderBriefing();
    } else if (activeTab === 'people') {
      if (activeNpcId) {
        renderInterrogation(activeNpcId);
      } else {
        renderPeopleList();
      }
    } else if (activeTab === 'notebook') {
      renderNotebook();
    } else if (activeTab === 'map' && currentCase.novelMode) {
      renderNovelMap();
    } else if (activeTab === 'phone' && currentCase.novelMode) {
      renderBurnerPhone();
    } else if (activeTab === 'verdict') {
      renderVerdict();
    }
  }

  // Modals
  function closeModal() {
    modalOverlay.classList.add('hidden');
  }

  function confirmWipeAllProgressModal() {
    modalCard.innerHTML = `
      <h2 class="modal-title">Reset Entire Game?</h2>
      <p class="modal-text">This permanently clears ALL solved tick marks, Season 2 &amp; Season 3 unlocks, and saved notes across all 21 cases so you can playtest from 0/10.</p>
      <button id="modal-confirm-wipe-all" class="primary-btn" style="background:#a85656;color:#fff;">Wipe All Progress</button>
      <button id="modal-cancel-wipe-all" class="secondary-btn">Cancel</button>
    `;
    modalOverlay.classList.remove('hidden');
    document.getElementById('modal-confirm-wipe-all').addEventListener('click', async () => {
      try {
        localStorage.removeItem(META_STORAGE_KEY);
        caseCatalog.forEach((c) => localStorage.removeItem(storageKey(c.id)));
      } catch (e) {}
      activeArchiveSeason = 1;
      closeModal();
      showToast('All game progress wiped');
      if (caseCatalog.length > 0) {
        await loadCaseFile(caseCatalog[0].file);
      }
    });
    document.getElementById('modal-cancel-wipe-all').addEventListener('click', openCaseSelectModal);
  }

  function openCaseSelectModal() {
    const s1 = getSeasonStats(1);
    const s2 = getSeasonStats(2);
    const s3 = getSeasonStats(3);
    const s4 = getSeasonStats(4);
    const s2Unlocked = s1.allSolved;
    const s3Unlocked = s2Unlocked && s2.allSolved;
    const s4Unlocked = s3Unlocked && s3.allSolved;
    const seasonCases = caseCatalog.filter((c) => (c.season || 1) === activeArchiveSeason);
    const isViewingLockedS2 = activeArchiveSeason === 2 && !s2Unlocked;
    const isViewingLockedS3 = activeArchiveSeason === 3 && !s3Unlocked;
    const isViewingLockedS4 = activeArchiveSeason === 4 && !s4Unlocked;
    const isLockedView = isViewingLockedS2 || isViewingLockedS3 || isViewingLockedS4;

    const lockBannerHtml = isViewingLockedS2
      ? `<div class="season-lock-banner">
          <strong>Season 2 Locked</strong><br/>
          Complete every case in Season 1 to unlock Season 2 (${s1.solved}/${s1.total} solved).
        </div>`
      : isViewingLockedS3
        ? `<div class="season-lock-banner">
            <strong>Season 3 Locked</strong><br/>
            Complete every case in Season 2 to unlock Season 3 (${s2.solved}/${s2.total} solved).
          </div>`
        : isViewingLockedS4
          ? `<div class="season-lock-banner">
              <strong>Season 4 Locked</strong><br/>
              Complete Season 3 (The Final Verdict) to unlock Season 4 (${s3.solved}/${s3.total} solved).
            </div>`
          : '';

    const itemsHtml = seasonCases
      .map((c) => {
        const rec = s1.meta[c.id];
        const tickHtml = renderTickBadge(rec);
        const lockedClass = isLockedView ? 'locked' : '';
        return `
          <button class="case-select-item ${lockedClass}" data-file="${c.file}" ${isLockedView ? 'disabled' : ''}>
            <div class="case-item-top">
              <span style="font-size:10.5px;letter-spacing:0.12em;text-transform:uppercase;color:#b8955a;">Case ${escapeHtml(c.number)} • ${escapeHtml(c.difficulty)}</span>
              ${tickHtml}
            </div>
            <div style="font-family:Georgia,serif;font-size:16px;margin-bottom:2px;">${escapeHtml(c.title)}</div>
            <div style="font-size:12.5px;color:#9aa0a8;">${escapeHtml(c.subtitle)}</div>
          </button>
        `;
      })
      .join('');

    modalCard.innerHTML = `
      <h2 class="modal-title">Case Archive</h2>
      <div class="season-tabs">
        <button class="season-tab ${activeArchiveSeason === 1 ? 'active' : ''}" data-season="1">
          Season 1 <span class="season-count">(${s1.solved}/${s1.total})</span>
        </button>
        <button class="season-tab ${activeArchiveSeason === 2 ? 'active' : ''}" data-season="2">
          ${s2Unlocked ? '' : '🔒 '}Season 2 <span class="season-count">(${s2.solved}/${s2.total})</span>
        </button>
        <button class="season-tab ${activeArchiveSeason === 3 ? 'active' : ''}" data-season="3">
          ${s3Unlocked ? '' : '🔒 '}Season 3
        </button>
        <button class="season-tab ${activeArchiveSeason === 4 ? 'active' : ''}" data-season="4">
          ${s4Unlocked ? '' : '🔒 '}Season 4 <span class="season-count">(${s4.solved}/${s4.total})</span>
        </button>
      </div>
      <p class="modal-text" style="margin-bottom:12px;">
        <span style="color:#4ade80;">✓</span> Solved &nbsp;•&nbsp; <span style="color:#4ade80;">✓✓</span> Solved First Try
      </p>
      ${lockBannerHtml}
      ${itemsHtml}
      <button id="modal-wipe-all-btn" class="secondary-btn" style="border-color:#a85656;color:#d68a8a;margin-top:12px;">Reset Entire Game Progress</button>
      <button id="modal-close-btn" class="secondary-btn">Close</button>
    `;

    modalOverlay.classList.remove('hidden');
    document.getElementById('modal-wipe-all-btn').addEventListener('click', confirmWipeAllProgressModal);
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);

    modalCard.querySelectorAll('.season-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeArchiveSeason = Number(tab.dataset.season);
        openCaseSelectModal();
      });
    });

    modalCard.querySelectorAll('.case-select-item:not(.locked)').forEach((btn) => {
      btn.addEventListener('click', async () => {
        closeModal();
        await loadCaseFile(btn.dataset.file);
      });
    });
  }

  function confirmResetModal() {
    modalCard.innerHTML = `
      <h2 class="modal-title">Restart Investigation?</h2>
      <p class="modal-text">This clears all clipped notes, scratchpad entries, interrogation progress, and reshuffles the verdict options for this case.</p>
      <button id="modal-confirm-reset" class="primary-btn">Restart Case</button>
      <button id="modal-cancel-reset" class="secondary-btn">Cancel</button>
    `;
    modalOverlay.classList.remove('hidden');
    document.getElementById('modal-confirm-reset').addEventListener('click', () => {
      closeModal();
      resetCurrentCase();
    });
    document.getElementById('modal-cancel-reset').addEventListener('click', closeModal);
  }

  function resetCurrentCase() {
    if (!currentCase) return;
    state = createFreshState(currentCase);
    activeNpcId = null;
    activeTab = 'briefing';
    saveState();
    render();
    showToast('Case restarted');
  }

  async function loadCaseFile(filePath) {
    const res = await fetch(filePath, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`Failed to load ${filePath}`);
    currentCase = await res.json();
    state = loadState(currentCase);
    activeNpcId = null;
    activeTab = 'briefing';

    document.getElementById('topbar-case-num').textContent = `CASE ${currentCase.number} • ${currentCase.difficulty.toUpperCase()}`;
    document.getElementById('topbar-case-title').textContent = currentCase.title;
    syncNovelNavTabs();
    render();
  }

  // Event Listeners
  bottomNav.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;
      if (targetTab === 'people' && activeTab === 'people') {
        activeNpcId = null;
      }
      activeTab = targetTab;
      render();
      if (
        targetTab === 'verdict' &&
        currentCase &&
        currentCase.onVerdictInterrupt &&
        state &&
        state.verdictInterruptArmed &&
        !state.interruptFired
      ) {
        triggerMidGameInterrupt(currentCase.onVerdictInterrupt);
      }
      checkPhaseInterrupt();
    });
  });

  document.getElementById('btn-cases').addEventListener('click', openCaseSelectModal);
  document.getElementById('btn-reset').addEventListener('click', confirmResetModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // PWA Install Prompt
  const installBtn = document.getElementById('btn-install');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    installBtn.classList.remove('hidden');
  });

  installBtn.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installBtn.classList.add('hidden');
  });

  // Service Worker Registration
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    });
  }

  // Boot
  async function init() {
    try {
      const idxRes = await fetch('./cases/index.json', { cache: 'no-cache' });
      const idxData = await idxRes.json();
      caseCatalog = idxData.cases || [];
      if (caseCatalog.length > 0) {
        await loadCaseFile(caseCatalog[0].file);
      }
    } catch (err) {
      mainView.innerHTML = `<div class="empty-state">Unable to load case files. If testing locally, serve this folder over HTTP or GitHub Pages.</div>`;
    }
  }

  init();
})();
