# Momentum-1

<span style="display: none;">html</span>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Momentum — JEE Revision Hub</title>

  <!-- Editorial Typography: Newsreader (Serif) & Inter (UI Sans) -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap"
    rel="stylesheet"
  />

  <!-- KaTeX for Crisp Mathematical & Chemical Typesetting -->
  <link
    rel="stylesheet"
    href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css"
    crossorigin="anonymous"
  />
  <script
    src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"
    crossorigin="anonymous"
  ></script>

  <style>
    :root {
      --bg-canvas: #F8F6F1;
      --bg-card: #FFFFFF;
      --bg-subtle: #FAF8F4;
      --bg-pill: #EFECE4;
      --border-hairline: #E6E2D8;
      --border-strong: #D5CFC2;

      --text-primary: #1F1D1A;
      --text-secondary: #5C5852;
      --text-muted: #8A847B;

      --accent: #D97757;
      --accent-hover: #C25F3F;
      --accent-soft: rgba(217, 119, 87, 0.11);
      --accent-border: rgba(217, 119, 87, 0.30);

      --trap-bg: rgba(223, 158, 38, 0.10);
      --trap-border: #DF9E26;
      --trick-bg: rgba(217, 119, 87, 0.09);
      --trick-border: #D97757;
      --deriv-bg: rgba(138, 132, 123, 0.09);
      --deriv-border: #A59E90;

      --backdrop-opacity: 0.72;
      --backdrop-card-bg: rgba(255, 255, 255, 0.78);
      --backdrop-card-border: rgba(214, 208, 196, 0.75);

      --font-serif: 'Newsreader', Georgia, serif;
      --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

      --shadow-card: 0 18px 46px -14px rgba(20, 18, 15, 0.12),
                     0 3px 10px -2px rgba(20, 18, 15, 0.05);
      --shadow-float: 0 10px 28px -6px rgba(20, 18, 15, 0.12);
      --radius-card: 18px;
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      min-height: 100%;
      background-color: var(--bg-canvas);
      color: var(--text-primary);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      transition: background-color 0.25s ease, color 0.25s ease;
    }

    body {
      display: flex;
      flex-direction: column;
      position: relative;
      overflow-x: hidden;
    }

    /* ================= 3D BACKGROUND STAGE (GLOBE & RIBBON) ================= */
    .bg-stage {
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      overflow: hidden;
      opacity: var(--backdrop-opacity);
      transition: opacity 0.35s ease;
    }

    .bg-stage::after {
      content: "";
      position: absolute;
      inset: 0;
      background: radial-gradient(
        circle at 50% 52%,
        transparent 18%,
        var(--bg-canvas) 95%
      );
      pointer-events: none;
    }

    .bg-scene-layer {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      perspective: 1100px;
    }

    .bg-mini-card {
      position: absolute;
      left: 50%;
      top: 50%;
      background: var(--backdrop-card-bg);
      border: 1px solid var(--backdrop-card-border);
      border-radius: 12px;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 5px;
      text-align: center;
      box-shadow: 0 6px 20px -6px rgba(0, 0, 0, 0.08);
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
      will-change: transform, opacity;
      overflow: hidden;
    }

    .bg-mini-card.globe-item {
      width: 164px;
      height: 94px;
      margin-left: -82px;
      margin-top: -47px;
    }

    .bg-mini-card.ribbon-item {
      width: 185px;
      height: 112px;
      margin-left: -92.5px;
      margin-top: -56px;
    }

    .bg-mini-tag {
      font-size: 8.5px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--accent);
      white-space: nowrap;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .bg-mini-formula {
      font-size: 11px;
      color: var(--text-primary);
      max-width: 100%;
      overflow: hidden;
      line-height: 1.2;
    }

    .bg-mini-formula .katex {
      font-size: 0.92em;
    }

    /* ================= TOP NAVIGATION BAR ================= */
    .navbar {
      position: sticky;
      top: 0;
      z-index: 40;
      background: color-mix(in srgb, var(--bg-canvas) 88%, transparent);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border-hairline);
    }

    .navbar-inner {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 24px;
      min-height: 64px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
      text-decoration: none;
      color: inherit;
    }

    .brand-logo {
      width: 28px;
      height: 28px;
      display: grid;
      place-items: center;
      color: var(--accent);
    }

    .brand-name {
      font-weight: 600;
      font-size: 16px;
      letter-spacing: -0.02em;
      color: var(--text-primary);
    }

    .brand-badge {
      font-size: 11px;
      font-weight: 500;
      color: var(--text-secondary);
      background: var(--bg-pill);
      border: 1px solid var(--border-hairline);
      padding: 3px 9px;
      border-radius: 999px;
      letter-spacing: 0.01em;
    }

    /* Subject Filter Tabs */
    .subject-tabs {
      display: flex;
      align-items: center;
      gap: 4px;
      background: var(--bg-subtle);
      border: 1px solid var(--border-hairline);
      padding: 4px;
      border-radius: 999px;
    }

    .subject-tab {
      appearance: none;
      border: none;
      background: transparent;
      font-family: var(--font-sans);
      font-size: 13px;
      font-weight: 500;
      color: var(--text-secondary);
      padding: 6px 14px;
      border-radius: 999px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      transition: all 0.18s ease;
      white-space: nowrap;
    }

    .subject-tab:hover {
      color: var(--text-primary);
    }

    .subject-tab.active {
      background: var(--bg-card);
      color: var(--text-primary);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    }

    .subject-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent);
      display: none;
    }

    .subject-tab.active .subject-dot {
      display: inline-block;
    }

    /* Right Nav Controls */
    .nav-right {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .progress-pill {
      font-size: 12.5px;
      font-weight: 500;
      color: var(--text-secondary);
      background: var(--bg-card);
      border: 1px solid var(--border-hairline);
      padding: 6px 12px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
    }

    .progress-pill strong {
      color: var(--text-primary);
      font-weight: 600;
    }

    .nav-btn {
      appearance: none;
      font-family: var(--font-sans);
      font-size: 12.5px;
      font-weight: 500;
      color: var(--text-secondary);
      background: var(--bg-card);
      border: 1px solid var(--border-hairline);
      padding: 6px 12px;
      border-radius: 999px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.16s ease;
    }

    .nav-btn:hover {
      border-color: var(--border-strong);
      color: var(--text-primary);
    }

    .nav-btn.active {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
    }

    .nav-btn-ai {
      color: var(--accent);
      border-color: var(--accent-border);
      background: var(--accent-soft);
    }

    .nav-btn-ai:hover {
      border-color: var(--accent);
    }

    .icon-btn {
      width: 34px;
      height: 34px;
      padding: 0;
      justify-content: center;
      border-radius: 50%;
    }

    /* ================= MAIN STAGE ================= */
    .stage-wrapper {
      position: relative;
      z-index: 10;
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 18px 20px 88px;
      max-width: 810px;
      width: 100%;
      margin: 0 auto;
    }

    .daily-mantra {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 14.5px;
      color: var(--text-secondary);
      margin-bottom: 14px;
      text-align: center;
      padding: 4px 14px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--bg-canvas) 78%, transparent);
      backdrop-filter: blur(6px);
    }

    /* 3D Flashcard Container */
    .flashcard-scene {
      width: 100%;
      perspective: 1400px;
    }

    .flashcard {
      width: 100%;
      display: grid;
      position: relative;
      transform-style: preserve-3d;
      transition: transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
      cursor: pointer;
    }

    .flashcard.is-flipped {
      transform: rotateY(180deg);
    }

    .card-face {
      grid-area: 1 / 1;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      background: var(--bg-card);
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius-card);
      box-shadow: var(--shadow-card);
      padding: 24px 30px 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 500px;
      transition: background-color 0.25s ease, border-color 0.25s ease;
    }

    .card-face-back {
      transform: rotateY(180deg);
      cursor: default;
    }

    /* Card Header */
    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      padding-bottom: 15px;
      border-bottom: 1px solid var(--border-hairline);
    }

    .card-taxonomy {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--accent);
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .card-header-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .yield-badge {
      font-size: 11.5px;
      font-weight: 500;
      color: var(--text-secondary);
      background: var(--bg-subtle);
      border: 1px solid var(--border-hairline);
      padding: 4px 11px;
      border-radius: 999px;
    }

    .bookmark-card-btn {
      appearance: none;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      border: 1px solid var(--border-hairline);
      background: var(--bg-card);
      color: var(--text-muted);
      display: grid;
      place-items: center;
      cursor: pointer;
      transition: all 0.16s ease;
    }

    .bookmark-card-btn:hover {
      border-color: var(--accent-border);
      color: var(--accent);
    }

    .bookmark-card-btn.saved {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
    }

    /* Card Front Body */
    .card-front-body {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 18px 0 14px;
      gap: 16px;
      text-align: center;
    }

    .card-title-block {
      max-width: 640px;
    }

    .card-title {
      font-family: var(--font-serif);
      font-size: clamp(23px, 3vw, 29px);
      font-weight: 500;
      line-height: 1.22;
      letter-spacing: -0.015em;
      color: var(--text-primary);
      margin-bottom: 6px;
    }

    .card-subtitle {
      font-size: 13.5px;
      color: var(--text-secondary);
      line-height: 1.48;
    }

    /* Formula Showcase */
    .formula-box {
      width: 100%;
      background: var(--bg-subtle);
      border: 1px solid var(--border-hairline);
      border-radius: 14px;
      padding: 18px 20px 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }

    .formula-display {
      width: 100%;
      overflow-x: auto;
      padding: 4px 0;
      color: var(--text-primary);
    }

    .formula-display .katex-display {
      margin: 0;
    }

    .formula-display .katex {
      font-size: 1.32em;
    }

    .variables-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px 18px;
      padding-top: 10px;
      border-top: 1px dashed var(--border-hairline);
      width: 100%;
    }

    .var-item {
      font-size: 12.5px;
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .var-item .katex {
      font-size: 1.04em;
      color: var(--text-primary);
    }

    /* Minimalist Line-Art SVG Stage */
    .visual-aid-box {
      width: 100%;
      max-width: 430px;
      height: 134px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }

    .visual-aid-box svg {
      width: 100%;
      height: 100%;
      overflow: visible;
    }

    /* Card Footer */
    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding-top: 13px;
      border-top: 1px solid var(--border-hairline);
      font-size: 12px;
      color: var(--text-muted);
    }

    .footer-tested {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .footer-difficulty {
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 500;
      color: var(--text-secondary);
    }

    .diff-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--accent);
    }

    .diff-dot.medium { background: #D99B26; }
    .diff-dot.hard { background: #C84B31; }
    .diff-dot.easy { background: #4B8B6B; }

    /* ================= CARD BACK FACE ================= */
    .card-back-body {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 13px;
      padding: 16px 0 14px;
    }

    .back-heading-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
    }

    .back-title {
      font-family: var(--font-serif);
      font-size: 22px;
      font-weight: 500;
      color: var(--text-primary);
    }

    .flip-hint-pill {
      font-size: 11px;
      color: var(--text-muted);
      background: var(--bg-subtle);
      border: 1px solid var(--border-hairline);
      padding: 3px 9px;
      border-radius: 999px;
    }

    .callout-box {
      border-radius: 12px;
      padding: 13px 16px;
      border: 1px solid transparent;
      border-left-width: 3px;
      text-align: left;
    }

    .callout-trick {
      background: var(--trick-bg);
      border-color: var(--accent-border);
      border-left-color: var(--accent);
    }

    .callout-deriv {
      background: var(--deriv-bg);
      border-color: var(--border-hairline);
      border-left-color: var(--deriv-border);
    }

    .callout-trap {
      background: var(--trap-bg);
      border-color: rgba(223, 158, 38, 0.25);
      border-left-color: var(--trap-border);
    }

    .callout-label {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 6px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .callout-trick .callout-label { color: var(--accent); }
    .callout-deriv .callout-label { color: var(--text-secondary); }
    .callout-trap .callout-label { color: #B8790A; }

    .callout-content {
      font-size: 13.75px;
      line-height: 1.58;
      color: var(--text-primary);
    }

    .callout-content .katex {
      font-size: 1.04em;
    }

    .deriv-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .deriv-steps li {
      position: relative;
      padding-left: 16px;
    }

    .deriv-steps li::before {
      content: "•";
      position: absolute;
      left: 2px;
      color: var(--accent);
      font-weight: 700;
    }

    /* ================= STAGE CONTROLS ================= */
    .controls-area {
      width: 100%;
      margin-top: 18px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 11px;
    }

    .button-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      width: 100%;
      flex-wrap: wrap;
    }

    .btn-action {
      appearance: none;
      font-family: var(--font-sans);
      font-size: 14px;
      font-weight: 500;
      padding: 12px 22px;
      border-radius: 12px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: all 0.16s ease;
      min-width: 215px;
    }

    .btn-secondary {
      background: var(--bg-card);
      color: var(--text-primary);
      border: 1px solid var(--border-strong);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
    }

    .btn-secondary:hover {
      background: var(--bg-subtle);
    }

    .btn-primary {
      background: var(--accent);
      color: #FFFFFF;
      border: 1px solid var(--accent);
      box-shadow: 0 4px 12px -2px color-mix(in srgb, var(--accent) 45%, transparent);
    }

    .btn-primary:hover {
      background: var(--accent-hover);
      border-color: var(--accent-hover);
      transform: translateY(-1px);
    }

    .shortcut-hint {
      font-size: 12px;
      color: var(--text-muted);
      background: color-mix(in srgb, var(--bg-canvas) 75%, transparent);
      padding: 3px 10px;
      border-radius: 999px;
    }

    .kbd {
      font-family: var(--font-sans);
      font-size: 11px;
      font-weight: 500;
      color: var(--text-secondary);
      background: var(--bg-card);
      border: 1px solid var(--border-hairline);
      border-radius: 5px;
      padding: 1px 6px;
    }

    /* ================= FLOATING BOTTOM WIDGETS ================= */
    .streak-widget {
      position: fixed;
      left: 20px;
      bottom: 20px;
      z-index: 30;
      background: color-mix(in srgb, var(--bg-card) 94%, transparent);
      backdrop-filter: blur(8px);
      border: 1px solid var(--border-hairline);
      border-radius: 14px;
      padding: 12px 15px;
      box-shadow: var(--shadow-float);
      min-width: 208px;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    .streak-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 12.5px;
      color: var(--text-secondary);
    }

    .streak-row strong {
      color: var(--text-primary);
      font-weight: 600;
    }

    .streak-flame {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-weight: 500;
      color: var(--text-primary);
      font-size: 12.5px;
    }

    .goal-bar-track {
      width: 100%;
      height: 5px;
      border-radius: 999px;
      background: var(--bg-pill);
      overflow: hidden;
    }

    .goal-bar-fill {
      height: 100%;
      border-radius: 999px;
      background: var(--accent);
      transition: width 0.3s ease;
    }

    /* Quick Backdrop & Theme Floating Pill (Bottom-Right) */
    .backdrop-dock {
      position: fixed;
      right: 20px;
      bottom: 20px;
      z-index: 30;
      background: color-mix(in srgb, var(--bg-card) 94%, transparent);
      backdrop-filter: blur(8px);
      border: 1px solid var(--border-hairline);
      border-radius: 999px;
      padding: 5px;
      box-shadow: var(--shadow-float);
      display: flex;
      align-items: center;
      gap: 3px;
    }

    .dock-btn {
      appearance: none;
      border: none;
      background: transparent;
      color: var(--text-secondary);
      font-family: var(--font-sans);
      font-size: 11.5px;
      font-weight: 500;
      padding: 6px 11px;
      border-radius: 999px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: all 0.15s ease;
    }

    .dock-btn:hover {
      color: var(--text-primary);
    }

    .dock-btn.active {
      background: var(--accent-soft);
      color: var(--accent);
    }

    .dock-divider {
      width: 1px;
      height: 18px;
      background: var(--border-hairline);
      margin: 0 2px;
    }

    /* ================= MODALS ================= */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(20, 18, 15, 0.42);
      backdrop-filter: blur(4px);
      z-index: 100;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    .modal-backdrop.open {
      display: flex;
    }

    .modal-panel {
      background: var(--bg-card);
      border: 1px solid var(--border-hairline);
      border-radius: 18px;
      box-shadow: 0 24px 60px -12px rgba(0, 0, 0, 0.25);
      width: 100%;
      max-width: 500px;
      padding: 24px 26px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-height: 90vh;
      overflow-y: auto;
    }

    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .modal-title {
      font-family: var(--font-serif);
      font-size: 22px;
      font-weight: 500;
      color: var(--text-primary);
    }

    .modal-close {
      appearance: none;
      background: var(--bg-subtle);
      border: 1px solid var(--border-hairline);
      width: 30px;
      height: 30px;
      border-radius: 50%;
      cursor: pointer;
      color: var(--text-secondary);
      display: grid;
      place-items: center;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .form-label {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-secondary);
      letter-spacing: 0.02em;
    }

    .form-input, .form-select {
      font-family: var(--font-sans);
      font-size: 13.5px;
      color: var(--text-primary);
      background: var(--bg-subtle);
      border: 1px solid var(--border-hairline);
      border-radius: 10px;
      padding: 10px 12px;
      outline: none;
      transition: border-color 0.15s ease;
    }

    .form-input:focus, .form-select:focus {
      border-color: var(--accent);
      background: var(--bg-card);
    }

    .form-hint {
      font-size: 11.5px;
      color: var(--text-muted);
      line-height: 1.45;
    }

    .modal-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 4px;
    }

    .status-msg {
      font-size: 12.5px;
      padding: 10px 12px;
      border-radius: 10px;
      display: none;
    }

    .status-msg.error {
      display: block;
      background: #FEF2F2;
      color: #B91C1C;
      border: 1px solid #FECACA;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }

    .stat-box {
      background: var(--bg-subtle);
      border: 1px solid var(--border-hairline);
      border-radius: 12px;
      padding: 12px;
      text-align: center;
    }

    .stat-val {
      font-family: var(--font-serif);
      font-size: 22px;
      font-weight: 600;
      color: var(--text-primary);
    }

    .stat-lbl {
      font-size: 11.5px;
      color: var(--text-muted);
      margin-top: 2px;
    }

    /* Theme Studio Controls */
    .preset-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 8px;
    }

    .preset-chip {
      appearance: none;
      background: var(--bg-subtle);
      border: 1px solid var(--border-hairline);
      border-radius: 11px;
      padding: 9px 10px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-sans);
      font-size: 12px;
      font-weight: 500;
      color: var(--text-primary);
      transition: all 0.15s ease;
    }

    .preset-chip:hover {
      border-color: var(--accent);
    }

    .preset-chip.active {
      border-color: var(--accent);
      background: var(--accent-soft);
    }

    .preset-swatch {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 1px solid rgba(0, 0, 0, 0.15);
      flex-shrink: 0;
    }

    .color-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }

    .color-picker-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: var(--bg-subtle);
      border: 1px solid var(--border-hairline);
      border-radius: 10px;
      padding: 7px 11px;
      font-size: 12.5px;
      color: var(--text-secondary);
    }

    .color-picker-row input[type="color"] {
      appearance: none;
      -webkit-appearance: none;
      border: none;
      width: 26px;
      height: 26px;
      border-radius: 6px;
      background: transparent;
      cursor: pointer;
      padding: 0;
    }

    .range-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .range-row input[type="range"] {
      flex: 1;
      accent-color: var(--accent);
    }

    .empty-state {
      text-align: center;
      padding: 56px 24px;
      background: var(--bg-card);
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius-card);
      width: 100%;
      box-shadow: var(--shadow-card);
    }

    .empty-state h3 {
      font-family: var(--font-serif);
      font-size: 24px;
      font-weight: 500;
      margin-bottom: 8px;
    }

    .empty-state p {
      font-size: 14px;
      color: var(--text-secondary);
      margin-bottom: 18px;
    }

    /* ================= RESPONSIVE ================= */
    @media (max-width: 1080px) {
      .navbar-inner {
        flex-wrap: wrap;
        padding: 10px 16px;
      }
      .subject-tabs {
        order: 3;
        width: 100%;
        justify-content: center;
        overflow-x: auto;
      }
    }

    @media (max-width: 760px) {
      .brand-badge, .progress-pill {
        display: none;
      }
      .card-face {
        padding: 20px 18px;
        min-height: 455px;
      }
      .streak-widget, .backdrop-dock {
        position: static;
        margin: 0 auto 14px;
        width: calc(100% - 36px);
        max-width: 420px;
        justify-content: center;
      }
      .stage-wrapper {
        padding-bottom: 20px;
      }
      .btn-action {
        width: 100%;
      }
    }
      .github-corner-link {
      position: fixed;
      top: 16px;
      right: 16px;
      z-index: 999;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: var(--text-muted, #a89984);
      transition: all 0.2s ease;
    }

    .github-corner-link:hover {
      color: var(--accent, #fe8019);
      border-color: var(--accent, #fe8019);
      transform: translateY(-1px);
    }
  </style>

</head>
<body>
  <!-- 3D ROTATING FORMULA BACKDROP (GLOBE OR RIBBON) -->
  <div class="bg-stage" id="bg-stage" aria-hidden="true">
    <div class="bg-scene-layer" id="bg-scene-layer"></div>
  </div>

  <!-- TOP NAVIGATION BAR -->
  <header class="navbar">
    <div class="navbar-inner">
      <a href="#" class="brand" onclick="event.preventDefault(); setSubjectFilter('All');">
        <span class="brand-logo" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 2.5V21.5M3.77 7.25L20.23 16.75M20.23 7.25L3.77 16.75" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
            <circle cx="12" cy="12" r="2.6" fill="var(--bg-canvas)" stroke="currentColor" stroke-width="1.8"/>
          </svg>
        </span>
        <span class="brand-name">Momentum</span>
        <span class="brand-badge">JEE Revision Hub</span>
      </a>

      <nav class="subject-tabs" aria-label="Subject Filter">
        <button class="subject-tab active" data-subject="All">
          <span class="subject-dot"></span>All Subjects
        </button>
        <button class="subject-tab" data-subject="Mathematics">
          <span class="subject-dot"></span>Mathematics
        </button>
        <button class="subject-tab" data-subject="Physics">
          <span class="subject-dot"></span>Physics
        </button>
        <button class="subject-tab" data-subject="Chemistry">
          <span class="subject-dot"></span>Chemistry
        </button>
      </nav>

      <div class="nav-right">
        <div class="progress-pill" id="nav-progress">
          Progress: <strong>1 / 850</strong> cards
        </div>
        <button class="nav-btn nav-btn-ai" id="open-ai-modal" title="Generate new cards with Gemini">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 3l1.9 5.8L20 10.7l-5.8 1.9L12 18.5l-1.9-5.9L4 10.7l6.1-1.9L12 3z"/>
          </svg>
          <span>Generate</span>
        </button>
        <button class="nav-btn" id="toggle-bookmarks">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
          <span>Bookmarks (<span id="bookmark-count">0</span>)</span>
        </button>
        <button class="nav-btn icon-btn" id="open-theme-modal" title="Customize Colors & 3D Backdrop" aria-label="Customize Colors & 3D Backdrop">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
            <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/>
            <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/>
            <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>
            <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/>
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.7-.7 1.7-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6z"/>
          </svg>
        </button>
        <button class="nav-btn icon-btn" id="open-profile-modal" title="Revision Stats & Settings" aria-label="Profile & Stats">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  </header>

  <!-- CENTER FLASHCARD STAGE -->
  <main class="stage-wrapper">
    <div class="daily-mantra" id="daily-mantra"></div>

    <div id="stage-container" style="width: 100%;">
      <div class="flashcard-scene">
        <div class="flashcard" id="flashcard" tabindex="0" role="button" aria-label="Flashcard — click or press Space to flip">
          <!-- FRONT FACE -->
          <section class="card-face card-face-front" id="card-front">
            <div class="card-header">
              <span class="card-taxonomy" id="front-taxonomy">PHYSICS • ROTATIONAL DYNAMICS</span>
              <div class="card-header-right">
                <span class="yield-badge" id="front-badge">Card #1 • High Yield (JEE Main & Advanced)</span>
                <button class="bookmark-card-btn" id="card-bookmark-btn" title="Bookmark this card" aria-label="Bookmark card">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                  </svg>
                </button>
              </div>
            </div>

            <div class="card-front-body">
              <div class="card-title-block">
                <h1 class="card-title" id="front-title">Loading...</h1>
                <p class="card-subtitle" id="front-subtitle"></p>
              </div>

              <div class="formula-box">
                <div class="formula-display" id="front-formula"></div>
                <div class="variables-row" id="front-variables"></div>
              </div>

              <div class="visual-aid-box" id="front-diagram" aria-hidden="true"></div>
            </div>

            <div class="card-footer">
              <div class="footer-tested" id="front-tested">Tested in JEE: 2024, 2022, 2021</div>
              <div class="footer-difficulty" id="front-difficulty">
                <span class="diff-dot"></span>
                <span>Difficulty: Medium-Hard</span>
              </div>
            </div>
          </section>

          <!-- BACK FACE -->
          <section class="card-face card-face-back" id="card-back">
            <div class="card-header">
              <span class="card-taxonomy" id="back-taxonomy">PHYSICS • TRICK & DERIVATION</span>
              <div class="card-header-right">
                <span class="yield-badge" id="back-badge">Card #1</span>
                <span class="flip-hint-pill">Click card to flip back</span>
              </div>
            </div>

            <div class="card-back-body">
              <div class="back-heading-row">
                <h2 class="back-title" id="back-title">Exam Insights</h2>
              </div>

              <div class="callout-box callout-trick">
                <div class="callout-label">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                  </svg>
                  <span>10-Second JEE Trick / Key Insight</span>
                </div>
                <div class="callout-content" id="back-trick"></div>
              </div>

              <div class="callout-box callout-deriv">
                <div class="callout-label">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                  </svg>
                  <span>Derivation / Mechanism</span>
                </div>
                <div class="callout-content" id="back-deriv"></div>
              </div>

              <div class="callout-box callout-trap">
                <div class="callout-label">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                    <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                  </svg>
                  <span>Common JEE Trap / Exception</span>
                </div>
                <div class="callout-content" id="back-trap"></div>
              </div>
            </div>

            <div class="card-footer">
              <div class="footer-tested" id="back-tested">Tested in JEE: 2024, 2022, 2021</div>
              <div class="footer-difficulty">High-Yield Revision Note</div>
            </div>
          </section>
        </div>
      </div>

      <!-- ACTION CONTROLS -->
      <div class="controls-area">
        <div class="button-row">
          <button class="btn-action btn-secondary" id="btn-flip">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 4v6h6"/><path d="M23 20v-6h-6"/>
              <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/>
            </svg>
            <span id="btn-flip-text">Flip for Trick / Derivation</span>
          </button>
          <button class="btn-action btn-primary" id="btn-next">
            <span>Next Random Card</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
        </div>
        <div class="shortcut-hint">
          Press <span class="kbd">Space</span> to Flip &bull; <span class="kbd">Right Arrow</span> for Next
        </div>
      </div>
    </div>
  </main>

  <!-- FLOATING BOTTOM-LEFT STREAK WIDGET -->
  <aside class="streak-widget" aria-label="Daily Study Streak">
    <div class="streak-row">
      <span>Daily Goal</span>
      <strong id="daily-goal-text">1 / 50 Cards</strong>
    </div>
    <div class="goal-bar-track">
      <div class="goal-bar-fill" id="daily-goal-bar" style="width: 2%;"></div>
    </div>
    <div class="streak-row">
      <span class="streak-flame">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--accent)" stroke="var(--accent)" stroke-width="1.5">
          <path d="M12 2c.5 3.5-2 5.5-2 8.5 0 1.8 1.2 3.2 3 3.2 2.2 0 3.5-2 3.5-4.2 2.2 1.8 3.5 4.4 3.5 7 0 4.4-3.6 7.5-8 7.5s-8-3.1-8-7.5C4 11.4 7.8 6.8 12 2z"/>
        </svg>
        Current Streak
      </span>
      <strong id="streak-days-text">12 days</strong>
    </div>
  </aside>

  <!-- FLOATING BOTTOM-RIGHT BACKDROP & THEME QUICK SWITCHER -->
  <aside class="backdrop-dock" aria-label="Background Formula View">
    <button class="dock-btn active" data-bgmode="globe" title="Rotating 3D Formula Globe">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><line x1="2" y1="12" x2="22" y2="12"/>
      </svg>
      Globe
    </button>
    <button class="dock-btn" data-bgmode="ribbon" title="3D Perspective Tunnel Ribbon">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="2" y="5" width="5" height="14" rx="1"/><rect x="9.5" y="7" width="5" height="10" rx="1"/><rect x="17" y="5" width="5" height="14" rx="1"/>
      </svg>
      Ribbon
    </button>
    <button class="dock-btn" data-bgmode="off" title="Clean Minimalist Canvas">
      Clean
    </button>
    <span class="dock-divider"></span>
    <button class="dock-btn" id="dock-open-theme" title="Customize Colors">
      Colors
    </button>
  </aside>

  <!-- THEME & BACKDROP STUDIO MODAL -->
  <div class="modal-backdrop" id="theme-modal">
    <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="theme-modal-title">
      <div class="modal-header">
        <h3 class="modal-title" id="theme-modal-title">Theme &amp; 3D Backdrop Studio</h3>
        <button class="modal-close" data-close="theme-modal" aria-label="Close">✕</button>
      </div>

      <div class="form-group">
        <label class="form-label">Editorial Color Presets</label>
        <div class="preset-grid" id="preset-grid"></div>
      </div>

      <div class="form-group">
        <label class="form-label">Custom Palette</label>
        <div class="color-grid">
          <label class="color-picker-row">
            <span>Background</span>
            <input type="color" id="pick-bg" />
          </label>
          <label class="color-picker-row">
            <span>Card Surface</span>
            <input type="color" id="pick-card" />
          </label>
          <label class="color-picker-row">
            <span>Accent Color</span>
            <input type="color" id="pick-accent" />
          </label>
          <label class="color-picker-row">
            <span>Ink / Text</span>
            <input type="color" id="pick-text" />
          </label>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="bg-mode-select">Background Formula Animation</label>
        <select class="form-select" id="bg-mode-select">
          <option value="globe">3D Rotating Formula Globe (Earth Orbit)</option>
          <option value="ribbon">3D Perspective Corridor Ribbon</option>
          <option value="off">Off (Pure Minimalist Canvas)</option>
        </select>
      </div>

      <div class="form-group">
        <label class="form-label">Backdrop Formula Visibility (<span id="bg-opacity-val">72%</span>)</label>
        <div class="range-row">
          <span style="font-size: 11px; color: var(--text-muted);">Subtle</span>
          <input type="range" id="bg-opacity-range" min="20" max="100" value="72" />
          <span style="font-size: 11px; color: var(--text-muted);">Vivid</span>
        </div>
      </div>

      <div class="modal-actions" style="justify-content: space-between;">
        <button class="nav-btn" id="theme-reset-btn" type="button">Reset to Alabaster</button>
        <button class="btn-action btn-primary" data-close="theme-modal" type="button" style="min-width: 120px; padding: 9px 18px;">Done</button>
      </div>
    </div>
  </div>

  <!-- GEMINI AI CARD GENERATOR MODAL -->
  <div class="modal-backdrop" id="ai-modal">
    <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="ai-modal-title">
      <div class="modal-header">
        <h3 class="modal-title" id="ai-modal-title">Generate JEE Cards with Gemini</h3>
        <button class="modal-close" data-close="ai-modal" aria-label="Close">✕</button>
      </div>

      <div class="form-group">
        <label class="form-label" for="ai-subject">Subject</label>
        <select class="form-select" id="ai-subject">
          <option value="Physics">Physics</option>
          <option value="Mathematics">Mathematics</option>
          <option value="Chemistry">Chemistry</option>
        </select>
      </div>

      <div class="form-group">
        <label class="form-label" for="ai-chapter">JEE Chapter / Topic</label>
        <input class="form-input" id="ai-chapter" type="text" placeholder="e.g., Rotational Dynamics, Definite Integration, Aldehydes" value="Thermodynamics & KTG" />
      </div>

      <div class="form-group">
        <label class="form-label" for="ai-apikey">Gemini API Key (saved locally in browser)</label>
        <input class="form-input" id="ai-apikey" type="password" placeholder="AIza..." />
        <p class="form-hint">
          Uses <code>gemini-2.5-flash</code> directly from your browser to synthesize authentic LaTeX flashcards, shortcuts, and JEE traps. Leave blank to test with an instant built-in sample pack.
        </p>
      </div>

      <div class="status-msg" id="ai-status"></div>

      <div class="modal-actions">
        <button class="nav-btn" id="ai-demo-btn" type="button">Load Instant Sample Pack</button>
        <button class="btn-action btn-primary" id="ai-generate-btn" type="button" style="min-width: 170px; padding: 10px 18px;">
          Generate 3 Cards
        </button>
      </div>
    </div>
  </div>

  <!-- PROFILE & STATS MODAL -->
  <div class="modal-backdrop" id="profile-modal">
    <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="profile-modal-title">
      <div class="modal-header">
        <h3 class="modal-title" id="profile-modal-title">Revision Telemetry</h3>
        <button class="modal-close" data-close="profile-modal" aria-label="Close">✕</button>
      </div>

      <div class="stats-grid">
        <div class="stat-box">
          <div class="stat-val" id="stat-total-deck">36</div>
          <div class="stat-lbl">Active Deck</div>
        </div>
        <div class="stat-box">
          <div class="stat-val" id="stat-reviewed">1</div>
          <div class="stat-lbl">Reviewed</div>
        </div>
        <div class="stat-box">
          <div class="stat-val" id="stat-bookmarked">0</div>
          <div class="stat-lbl">Bookmarked</div>
        </div>
      </div>

      <p class="form-hint">
        Momentum tracks unique cards reviewed against the 850-card JEE Main &amp; Advanced master blueprint. Your daily goal, streak, theme, bookmarks, and AI-generated cards are stored in <code>localStorage</code>.
      </p>

      <div class="modal-actions" style="justify-content: space-between;">
        <button class="nav-btn" id="reset-progress-btn" type="button" style="color: #B91C1C;">Reset Progress</button>
        <button class="btn-action btn-secondary" data-close="profile-modal" type="button" style="min-width: 110px; padding: 9px 16px;">Done</button>
      </div>
    </div>
  </div>

  <script>
    // =========================================================================
    // 1. ROTATING EDITORIAL STUDY MANTRAS (CHANGES ON EVERY REFRESH)
    // =========================================================================
    const STUDY_MANTRAS = [
      'One clean derivation outlasts ten memorized shortcuts.',
      'Check limiting cases and dimensions before locking an option.',
      'Momentum is conserved whenever net external impulse vanishes.',
      'Spot the rate-determining step before predicting the major product.',
      'Symmetry cuts half the integration work in JEE Advanced.',
      'Watch out for inert-pair and steric exceptions in inorganic & organic.',
      'Always verify signs in mirror, lens, and thermodynamic work conventions.',
      'A crisp free-body diagram solves 70% of mechanics before writing a line.'
    ];

    // =========================================================================
    // 2. THEME PRESETS & CUSTOM COLOR ENGINE
    // =========================================================================
    const THEME_PRESETS = [
      {
        id: 'alabaster',
        name: 'Claude Alabaster',
        bg: '#F8F6F1',
        card: '#FFFFFF',
        accent: '#D97757',
        text: '#1F1D1A'
      },
      {
        id: 'parchment',
        name: 'Warm Parchment',
        bg: '#F2ECE1',
        card: '#FFFDF8',
        accent: '#B85A3A',
        text: '#241F1B'
      },
      {
        id: 'slate',
        name: 'Slate Ivory',
        bg: '#F1F4F8',
        card: '#FFFFFF',
        accent: '#3B6E8C',
        text: '#182026'
      },
      {
        id: 'sage',
        name: 'Sage Studio',
        bg: '#F1F5F0',
        card: '#FFFFFF',
        accent: '#467A5E',
        text: '#1A241E'
      },
      {
      id: 'gruvbox-dark',
      name: 'Gruvbox Dark',
      bg: '#282828',
      card: '#32302F',
      accent: '#FE8019',
      text: '#EBDBB2'
    },
      {
        id: 'midnight',
        name: 'Midnight Ink',
        bg: '#161513',
        card: '#211F1C',
        accent: '#E28463',
        text: '#F4F0E8'
      }
    ];

    function hexToRgb(hex) {
      const clean = hex.replace('#', '');
      const n = parseInt(clean, 16);
      return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
    }

    function luminance(hex) {
      const { r, g, b } = hexToRgb(hex);
      return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    }

    function mixHex(hex1, hex2, weight) {
      const c1 = hexToRgb(hex1);
      const c2 = hexToRgb(hex2);
      const r = Math.round(c1.r * (1 - weight) + c2.r * weight);
      const g = Math.round(c1.g * (1 - weight) + c2.g * weight);
      const b = Math.round(c1.b * (1 - weight) + c2.b * weight);
      return `rgb(${r}, ${g}, ${b})`;
    }

    function applyThemeConfig(cfg) {
      const root = document.documentElement;
      const isDark = luminance(cfg.card) < 0.45;

      root.style.setProperty('--bg-canvas', cfg.bg);
      root.style.setProperty('--bg-card', cfg.card);
      root.style.setProperty('--accent', cfg.accent);
      root.style.setProperty('--text-primary', cfg.text);

      // Derived adaptive tokens
      const { r, g, b } = hexToRgb(cfg.accent);
      root.style.setProperty('--accent-hover', mixHex(cfg.accent, '#000000', 0.14));
      root.style.setProperty('--accent-soft', `rgba(${r}, ${g}, ${b}, ${isDark ? 0.18 : 0.11})`);
      root.style.setProperty('--accent-border', `rgba(${r}, ${g}, ${b}, 0.34)`);
      root.style.setProperty('--trick-bg', `rgba(${r}, ${g}, ${b}, ${isDark ? 0.16 : 0.09})`);

      if (isDark) {
        root.style.setProperty('--bg-subtle', mixHex(cfg.card, '#FFFFFF', 0.05));
        root.style.setProperty('--bg-pill', mixHex(cfg.card, '#FFFFFF', 0.09));
        root.style.setProperty('--border-hairline', 'rgba(255, 255, 255, 0.11)');
        root.style.setProperty('--border-strong', 'rgba(255, 255, 255, 0.22)');
        root.style.setProperty('--text-secondary', mixHex(cfg.text, cfg.card, 0.28));
        root.style.setProperty('--text-muted', mixHex(cfg.text, cfg.card, 0.48));
        root.style.setProperty('--backdrop-card-bg', 'rgba(38, 35, 31, 0.82)');
        root.style.setProperty('--backdrop-card-border', 'rgba(255, 255, 255, 0.12)');
      } else {
        root.style.setProperty('--bg-subtle', mixHex(cfg.card, cfg.bg, 0.55));
        root.style.setProperty('--bg-pill', mixHex(cfg.bg, '#000000', 0.05));
        root.style.setProperty('--border-hairline', mixHex(cfg.bg, '#000000', 0.09));
        root.style.setProperty('--border-strong', mixHex(cfg.bg, '#000000', 0.17));
        root.style.setProperty('--text-secondary', mixHex(cfg.text, cfg.card, 0.30));
        root.style.setProperty('--text-muted', mixHex(cfg.text, cfg.card, 0.52));
        const cardRgb = hexToRgb(cfg.card);
        root.style.setProperty('--backdrop-card-bg', `rgba(${cardRgb.r}, ${cardRgb.g}, ${cardRgb.b}, 0.82)`);
        root.style.setProperty('--backdrop-card-border', mixHex(cfg.bg, '#000000', 0.13));
      }

      root.style.setProperty('--backdrop-opacity', (cfg.bgOpacity ?? 72) / 100);
    }

    // =========================================================================
    // 3. MINIMALIST HAND-CRAFTED SVG DIAGRAM LIBRARY (THEME-AWARE)
    // =========================================================================
    function getDiagramSVG(type) {
      const stroke = 'var(--text-primary)';
      const muted = 'var(--text-muted)';
      const accent = 'var(--accent)';
      const fillSubtle = 'var(--bg-subtle)';
      const fillCard = 'var(--bg-card)';

      const diagrams = {
        rolling_incline: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="40" y1="112" x2="310" y2="112" stroke="${stroke}" stroke-width="1.5"/>
            <line x1="60" y1="112" x2="290" y2="26" stroke="${stroke}" stroke-width="1.6"/>
            <path d="M 105 112 A 45 45 0 0 0 98 98" stroke="${accent}" stroke-width="1.4"/>
            <text x="114" y="106" font-size="12" fill="${accent}" font-family="Newsreader, serif" font-style="italic">θ</text>
            <circle cx="184" cy="49" r="19" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.6"/>
            <circle cx="184" cy="49" r="2.2" fill="${accent}"/>
            <line x1="184" y1="49" x2="177" y2="31" stroke="${muted}" stroke-width="1.2" stroke-dasharray="3 2"/>
            <line x1="184" y1="49" x2="145" y2="63.5" stroke="${accent}" stroke-width="1.5"/>
            <polygon points="145,63.5 152,58 154,64" fill="${accent}"/>
            <text x="148" y="49" font-size="11" fill="${accent}" font-family="Inter, sans-serif">a</text>
            <path d="M 192 73 A 14 14 0 0 0 172 67" stroke="${stroke}" stroke-width="1.2"/>
            <text x="180" y="84" font-size="10.5" fill="${muted}" font-family="Inter, sans-serif">fₛ (up)</text>
          </svg>`,

        sphere_moi: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="120" y1="12" x2="120" y2="118" stroke="${accent}" stroke-width="1.5" stroke-dasharray="4 3"/>
            <circle cx="120" cy="65" r="36" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.6"/>
            <ellipse cx="120" cy="65" rx="36" ry="11" stroke="${muted}" stroke-width="1.1" stroke-dasharray="3 3"/>
            <line x1="120" y1="65" x2="150" y2="45" stroke="${stroke}" stroke-width="1.2"/>
            <text x="135" y="51" font-size="11" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">R</text>
            <text x="120" y="125" font-size="10.5" text-anchor="middle" fill="${accent}" font-family="Inter, sans-serif">I_cm</text>
            <line x1="255" y1="12" x2="255" y2="118" stroke="${stroke}" stroke-width="1.4" stroke-dasharray="4 3"/>
            <circle cx="228" cy="65" r="27" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.5"/>
            <line x1="228" y1="65" x2="255" y2="65" stroke="${accent}" stroke-width="1.5"/>
            <text x="241" y="59" font-size="11" text-anchor="middle" fill="${accent}" font-family="Newsreader, serif" font-style="italic">d</text>
            <text x="255" y="125" font-size="10.5" text-anchor="middle" fill="${muted}" font-family="Inter, sans-serif">Tangent / Parallel Axis</text>
          </svg>`,

        orbit_gravity: `
          <svg viewBox="0 0 360 130" fill="none">
            <ellipse cx="180" cy="68" rx="115" ry="44" stroke="${muted}" stroke-width="1.3" stroke-dasharray="4 3"/>
            <circle cx="180" cy="68" r="18" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.6"/>
            <text x="180" y="72" font-size="11" text-anchor="middle" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">M</text>
            <circle cx="264" cy="36" r="5" fill="${accent}"/>
            <line x1="264" y1="36" x2="225" y2="21" stroke="${accent}" stroke-width="1.5"/>
            <polygon points="225,21 233,20 230,26" fill="${accent}"/>
            <text x="244" y="18" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">v₀</text>
            <line x1="180" y1="68" x2="260" y2="38" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="2 2"/>
            <text x="220" y="61" font-size="11" fill="${muted}" font-family="Newsreader, serif" font-style="italic">r</text>
          </svg>`,

        charged_sphere: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="35" y1="106" x2="185" y2="106" stroke="${stroke}" stroke-width="1.4"/>
            <line x1="45" y1="112" x2="45" y2="18" stroke="${stroke}" stroke-width="1.4"/>
            <path d="M 45 106 L 105 32 Q 125 78 178 98" stroke="${accent}" stroke-width="1.8"/>
            <line x1="105" y1="32" x2="105" y2="106" stroke="${muted}" stroke-width="1.1" stroke-dasharray="3 3"/>
            <text x="105" y="119" font-size="11" text-anchor="middle" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">R</text>
            <text x="182" y="118" font-size="11" fill="${muted}" font-family="Newsreader, serif" font-style="italic">r</text>
            <text x="34" y="25" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">E</text>
            <circle cx="275" cy="64" r="34" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.5"/>
            <text x="260" y="55" font-size="11" fill="${accent}">+</text>
            <text x="285" y="58" font-size="11" fill="${accent}">+</text>
            <text x="272" y="76" font-size="11" fill="${accent}">+</text>
            <text x="256" y="79" font-size="11" fill="${accent}">+</text>
            <text x="288" y="81" font-size="11" fill="${accent}">+</text>
          </svg>`,

        gauss_cavity: `
          <svg viewBox="0 0 360 130" fill="none">
            <circle cx="160" cy="65" r="46" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.6"/>
            <circle cx="178" cy="65" r="18" fill="${fillCard}" stroke="${accent}" stroke-width="1.5" stroke-dasharray="3 2"/>
            <circle cx="160" cy="65" r="2.2" fill="${stroke}"/>
            <circle cx="178" cy="65" r="2.2" fill="${accent}"/>
            <line x1="160" y1="65" x2="178" y2="65" stroke="${accent}" stroke-width="1.4"/>
            <text x="169" y="58" font-size="11" text-anchor="middle" fill="${accent}" font-family="Newsreader, serif" font-style="italic">a</text>
            <line x1="230" y1="53" x2="270" y2="53" stroke="${accent}" stroke-width="1.4"/>
            <polygon points="270,53 263,49 263,57" fill="${accent}"/>
            <line x1="230" y1="65" x2="270" y2="65" stroke="${accent}" stroke-width="1.4"/>
            <polygon points="270,65 263,61 263,69" fill="${accent}"/>
            <line x1="230" y1="77" x2="270" y2="77" stroke="${accent}" stroke-width="1.4"/>
            <polygon points="270,77 263,73 263,81" fill="${accent}"/>
            <text x="250" y="96" font-size="10.5" text-anchor="middle" fill="${muted}">Uniform E inside</text>
          </svg>`,

        capacitor_dielectric: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="65" y1="65" x2="120" y2="65" stroke="${stroke}" stroke-width="1.5"/>
            <line x1="120" y1="22" x2="120" y2="108" stroke="${stroke}" stroke-width="2.4"/>
            <rect x="150" y="25" width="44" height="80" fill="var(--accent-soft)" stroke="${accent}" stroke-width="1.4"/>
            <text x="172" y="69" font-size="12" text-anchor="middle" fill="${accent}" font-family="Newsreader, serif" font-style="italic">K</text>
            <line x1="226" y1="22" x2="226" y2="108" stroke="${stroke}" stroke-width="2.4"/>
            <line x1="226" y1="65" x2="285" y2="65" stroke="${stroke}" stroke-width="1.5"/>
            <line x1="150" y1="116" x2="194" y2="116" stroke="${muted}" stroke-width="1.2"/>
            <text x="172" y="126" font-size="10.5" text-anchor="middle" fill="${muted}" font-family="Newsreader, serif" font-style="italic">t</text>
            <line x1="120" y1="14" x2="226" y2="14" stroke="${muted}" stroke-width="1.1"/>
            <text x="173" y="10" font-size="10.5" text-anchor="middle" fill="${muted}" font-family="Newsreader, serif" font-style="italic">d</text>
          </svg>`,

        magnetic_loop: `
          <svg viewBox="0 0 360 130" fill="none">
            <ellipse cx="120" cy="65" rx="18" ry="42" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.7"/>
            <line x1="120" y1="65" x2="275" y2="65" stroke="${muted}" stroke-width="1.3" stroke-dasharray="4 3"/>
            <line x1="120" y1="65" x2="120" y2="23" stroke="${accent}" stroke-width="1.4"/>
            <text x="108" y="45" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">R</text>
            <circle cx="242" cy="65" r="3" fill="${accent}"/>
            <line x1="242" y1="65" x2="282" y2="65" stroke="${accent}" stroke-width="1.8"/>
            <polygon points="282,65 274,61 274,69" fill="${accent}"/>
            <text x="275" y="54" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">B</text>
            <text x="182" y="79" font-size="11" fill="${muted}" font-family="Newsreader, serif" font-style="italic">x</text>
          </svg>`,

        rotating_rod: `
          <svg viewBox="0 0 360 130" fill="none">
            <circle cx="180" cy="65" r="46" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 3"/>
            <circle cx="180" cy="65" r="3" fill="${stroke}"/>
            <line x1="180" y1="65" x2="218" y2="39" stroke="${accent}" stroke-width="2.2" stroke-linecap="round"/>
            <text x="195" y="47" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">L</text>
            <path d="M 224 58 A 45 45 0 0 0 215 35" stroke="${stroke}" stroke-width="1.3"/>
            <text x="234" y="49" font-size="11" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">ω</text>
            <text x="102" y="48" font-size="12" fill="${muted}">⊗ B</text>
            <text x="242" y="92" font-size="12" fill="${muted}">⊗ B</text>
          </svg>`,

        lcr_resonance: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="55" y1="108" x2="305" y2="108" stroke="${stroke}" stroke-width="1.4"/>
            <line x1="70" y1="112" x2="70" y2="16" stroke="${stroke}" stroke-width="1.4"/>
            <path d="M 75 102 Q 140 96 165 55 Q 182 22 198 55 Q 225 96 290 102" stroke="${accent}" stroke-width="1.9" fill="none"/>
            <line x1="182" y1="30" x2="182" y2="108" stroke="${muted}" stroke-width="1.1" stroke-dasharray="3 3"/>
            <line x1="156" y1="62" x2="208" y2="62" stroke="${stroke}" stroke-width="1.2"/>
            <text x="182" y="122" font-size="11" text-anchor="middle" fill="${accent}" font-family="Newsreader, serif" font-style="italic">ω₀</text>
            <text x="182" y="55" font-size="10.5" text-anchor="middle" fill="${stroke}">Δω</text>
            <text x="58" y="25" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">I</text>
          </svg>`,

        optics_lens: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="40" y1="65" x2="320" y2="65" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 3"/>
            <path d="M 168 20 Q 190 65 168 110 Q 146 65 168 20 Z" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.6"/>
            <path d="M 168 20 Q 190 65 168 110" stroke="${accent}" stroke-width="2.4"/>
            <line x1="70" y1="44" x2="173" y2="44" stroke="${accent}" stroke-width="1.4"/>
            <line x1="173" y1="44" x2="112" y2="65" stroke="${accent}" stroke-width="1.4"/>
            <circle cx="112" cy="65" r="2.6" fill="${accent}"/>
            <text x="112" y="80" font-size="10.5" text-anchor="middle" fill="${accent}" font-family="Newsreader, serif" font-style="italic">F_eq</text>
            <text x="208" y="45" font-size="10.5" fill="${muted}">Silvered face</text>
          </svg>`,

        ydse_slab: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="90" y1="15" x2="90" y2="52" stroke="${stroke}" stroke-width="2"/>
            <line x1="90" y1="60" x2="90" y2="70" stroke="${stroke}" stroke-width="2"/>
            <line x1="90" y1="78" x2="90" y2="115" stroke="${stroke}" stroke-width="2"/>
            <rect x="108" y="45" width="12" height="22" fill="var(--accent-soft)" stroke="${accent}" stroke-width="1.4"/>
            <line x1="275" y1="15" x2="275" y2="115" stroke="${stroke}" stroke-width="1.7"/>
            <line x1="90" y1="56" x2="275" y2="34" stroke="${accent}" stroke-width="1.3"/>
            <line x1="90" y1="74" x2="275" y2="34" stroke="${muted}" stroke-width="1.2" stroke-dasharray="3 2"/>
            <circle cx="275" cy="34" r="2.8" fill="${accent}"/>
            <text x="285" y="38" font-size="10.5" fill="${accent}">Shifted Max</text>
            <text x="114" y="39" font-size="10" text-anchor="middle" fill="${accent}" font-family="Newsreader, serif" font-style="italic">μ, t</text>
          </svg>`,

        bohr_modern: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="80" y1="104" x2="220" y2="104" stroke="${stroke}" stroke-width="1.6"/>
            <line x1="80" y1="62" x2="220" y2="62" stroke="${stroke}" stroke-width="1.4"/>
            <line x1="80" y1="36" x2="220" y2="36" stroke="${stroke}" stroke-width="1.3"/>
            <line x1="80" y1="20" x2="220" y2="20" stroke="${muted}" stroke-width="1.1" stroke-dasharray="3 2"/>
            <line x1="125" y1="36" x2="125" y2="104" stroke="${accent}" stroke-width="1.6"/>
            <polygon points="125,104 121,96 129,96" fill="${accent}"/>
            <line x1="175" y1="20" x2="175" y2="62" stroke="${accent}" stroke-width="1.6"/>
            <polygon points="175,62 171,54 179,54" fill="${accent}"/>
            <text x="234" y="108" font-size="10.5" fill="${stroke}">n = 1 (-13.6 eV)</text>
            <text x="234" y="66" font-size="10.5" fill="${stroke}">n = 2 (-3.4 eV)</text>
            <text x="234" y="40" font-size="10.5" fill="${muted}">n = 3 (-1.51 eV)</text>
          </svg>`,

        definite_integral: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="50" y1="106" x2="310" y2="106" stroke="${stroke}" stroke-width="1.4"/>
            <line x1="70" y1="112" x2="70" y2="16" stroke="${stroke}" stroke-width="1.4"/>
            <path d="M 100 106 L 100 58 Q 145 20 185 68 Q 225 96 260 36 L 260 106 Z" fill="var(--accent-soft)" stroke="${accent}" stroke-width="1.6"/>
            <line x1="180" y1="22" x2="180" y2="106" stroke="${muted}" stroke-width="1.2" stroke-dasharray="3 3"/>
            <text x="100" y="120" font-size="11" text-anchor="middle" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">a</text>
            <text x="180" y="120" font-size="10.5" text-anchor="middle" fill="${muted}" font-family="Newsreader, serif" font-style="italic">(a+b)/2</text>
            <text x="260" y="120" font-size="11" text-anchor="middle" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">b</text>
          </svg>`,

        two_parabolas: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="75" y1="105" x2="290" y2="105" stroke="${stroke}" stroke-width="1.3"/>
            <line x1="115" y1="115" x2="115" y2="14" stroke="${stroke}" stroke-width="1.3"/>
            <path d="M 115 105 Q 145 30 250 26" stroke="${stroke}" stroke-width="1.6" fill="none"/>
            <path d="M 115 105 Q 190 92 218 22" stroke="${accent}" stroke-width="1.6" fill="none"/>
            <path d="M 115 105 Q 140 42 204 37 Q 178 93 115 105 Z" fill="var(--accent-soft)"/>
            <circle cx="204" cy="37" r="2.8" fill="${accent}"/>
            <text x="218" y="42" font-size="10.5" fill="${accent}">Area = 16ab/3</text>
          </svg>`,

        parabola_chord: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="75" y1="65" x2="290" y2="65" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 3"/>
            <path d="M 240 16 Q 60 65 240 114" stroke="${stroke}" stroke-width="1.7" fill="none"/>
            <circle cx="176" cy="65" r="3" fill="${accent}"/>
            <text x="184" y="78" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">S(a,0)</text>
            <line x1="202" y1="28" x2="158" y2="90" stroke="${accent}" stroke-width="1.6"/>
            <circle cx="202" cy="28" r="2.6" fill="${stroke}"/>
            <circle cx="158" cy="90" r="2.6" fill="${stroke}"/>
            <text x="208" y="26" font-size="10.5" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">P(t₁)</text>
            <text x="134" y="96" font-size="10.5" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">Q(t₂)</text>
          </svg>`,

        hyperbola_asym: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="60" y1="65" x2="300" y2="65" stroke="${muted}" stroke-width="1.1"/>
            <line x1="180" y1="12" x2="180" y2="118" stroke="${muted}" stroke-width="1.1"/>
            <line x1="95" y1="18" x2="265" y2="112" stroke="${accent}" stroke-width="1.3" stroke-dasharray="4 3"/>
            <line x1="95" y1="112" x2="265" y2="18" stroke="${accent}" stroke-width="1.3" stroke-dasharray="4 3"/>
            <path d="M 245 22 Q 195 65 245 108" stroke="${stroke}" stroke-width="1.8" fill="none"/>
            <path d="M 115 22 Q 165 65 115 108" stroke="${stroke}" stroke-width="1.8" fill="none"/>
            <circle cx="180" cy="65" r="22" stroke="${accent}" stroke-width="1.1" stroke-dasharray="2 2"/>
          </svg>`,

        line_reflection: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="115" y1="108" x2="245" y2="20" stroke="${stroke}" stroke-width="1.7"/>
            <line x1="138" y1="36" x2="222" y2="92" stroke="${accent}" stroke-width="1.4" stroke-dasharray="4 3"/>
            <circle cx="138" cy="36" r="3.2" fill="${stroke}"/>
            <circle cx="222" cy="92" r="3.2" fill="${accent}"/>
            <circle cx="180" cy="64" r="2.2" fill="${muted}"/>
            <text x="116" y="34" font-size="11" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">P(x₁,y₁)</text>
            <text x="230" y="96" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">Q(x,y)</text>
          </svg>`,

        skew_lines: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="70" y1="38" x2="275" y2="24" stroke="${stroke}" stroke-width="1.7"/>
            <line x1="90" y1="104" x2="285" y2="82" stroke="${stroke}" stroke-width="1.7"/>
            <line x1="180" y1="31" x2="180" y2="94" stroke="${accent}" stroke-width="1.7" stroke-dasharray="3 2"/>
            <rect x="180" y="31" width="7" height="7" stroke="${accent}" stroke-width="1.1"/>
            <rect x="180" y="87" width="7" height="7" stroke="${accent}" stroke-width="1.1"/>
            <text x="188" y="66" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">d_min</text>
            <text x="278" y="24" font-size="11" fill="${muted}">L₁</text>
            <text x="290" y="85" font-size="11" fill="${muted}">L₂</text>
          </svg>`,

        complex_rotation: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="90" y1="102" x2="270" y2="102" stroke="${muted}" stroke-width="1.1"/>
            <line x1="125" y1="112" x2="125" y2="16" stroke="${muted}" stroke-width="1.1"/>
            <circle cx="152" cy="85" r="3" fill="${stroke}"/>
            <line x1="152" y1="85" x2="238" y2="75" stroke="${stroke}" stroke-width="1.6"/>
            <line x1="152" y1="85" x2="195" y2="25" stroke="${accent}" stroke-width="1.6"/>
            <path d="M 192 80 A 38 38 0 0 0 175 54" stroke="${accent}" stroke-width="1.4"/>
            <text x="193" y="64" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">α</text>
            <text x="242" y="78" font-size="11" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">z₁</text>
            <text x="200" y="24" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">z₂</text>
            <text x="135" y="96" font-size="11" fill="${muted}" font-family="Newsreader, serif" font-style="italic">z₀</text>
          </svg>`,

        chem_kinetics: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="65" y1="105" x2="290" y2="105" stroke="${stroke}" stroke-width="1.4"/>
            <line x1="80" y1="110" x2="80" y2="18" stroke="${stroke}" stroke-width="1.4"/>
            <line x1="80" y1="28" x2="270" y2="96" stroke="${accent}" stroke-width="1.8"/>
            <text x="180" y="55" font-size="11" fill="${accent}">Slope = -k</text>
            <text x="48" y="28" font-size="10.5" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">ln[A]</text>
            <text x="292" y="109" font-size="11" fill="${muted}" font-family="Newsreader, serif" font-style="italic">t</text>
          </svg>`,

        cfse_splitting: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="55" y1="65" x2="115" y2="65" stroke="${stroke}" stroke-width="1.6"/>
            <line x1="115" y1="65" x2="175" y2="30" stroke="${muted}" stroke-width="1.1" stroke-dasharray="3 3"/>
            <line x1="115" y1="65" x2="175" y2="92" stroke="${muted}" stroke-width="1.1" stroke-dasharray="3 3"/>
            <line x1="175" y1="30" x2="245" y2="30" stroke="${accent}" stroke-width="1.8"/>
            <line x1="175" y1="92" x2="265" y2="92" stroke="${stroke}" stroke-width="1.8"/>
            <line x1="255" y1="30" x2="255" y2="92" stroke="${accent}" stroke-width="1.3"/>
            <text x="264" y="64" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">Δ₀</text>
            <text x="210" y="22" font-size="10.5" text-anchor="middle" fill="${accent}">e_g (+0.6 Δ₀)</text>
            <text x="220" y="108" font-size="10.5" text-anchor="middle" fill="${stroke}">t₂g (-0.4 Δ₀)</text>
          </svg>`,

        organic_mech: `
          <svg viewBox="0 0 360 130" fill="none">
            <circle cx="180" cy="65" r="4" fill="${accent}"/>
            <line x1="180" y1="22" x2="180" y2="108" stroke="${stroke}" stroke-width="1.5"/>
            <line x1="138" y1="65" x2="222" y2="65" stroke="${muted}" stroke-width="1.3" stroke-dasharray="3 3"/>
            <line x1="92" y1="65" x2="132" y2="65" stroke="${accent}" stroke-width="1.6"/>
            <polygon points="132,65 125,61 125,69" fill="${accent}"/>
            <line x1="228" y1="65" x2="268" y2="65" stroke="${stroke}" stroke-width="1.6"/>
            <polygon points="268,65 261,61 261,69" fill="${stroke}"/>
            <text x="72" y="69" font-size="11" fill="${accent}">Nu⁻</text>
            <text x="275" y="69" font-size="11" fill="${stroke}">X⁻</text>
            <text x="180" y="122" font-size="10.5" text-anchor="middle" fill="${muted}">Trigonal Bipyramidal TS (100% Inversion)</text>
          </svg>`,

        phenol_ring: `
          <svg viewBox="0 0 360 130" fill="none">
            <polygon points="180,28 210,45 210,80 180,97 150,80 150,45" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.6"/>
            <circle cx="180" cy="62" r="18" stroke="${muted}" stroke-width="1.2" stroke-dasharray="3 2"/>
            <line x1="180" y1="28" x2="180" y2="12" stroke="${accent}" stroke-width="1.5"/>
            <text x="180" y="10" font-size="11" text-anchor="middle" fill="${accent}">-OH</text>
            <line x1="210" y1="45" x2="232" y2="33" stroke="${accent}" stroke-width="1.5"/>
            <text x="252" y="36" font-size="11" text-anchor="middle" fill="${accent}">-CHO (major)</text>
            <text x="180" y="116" font-size="10.5" text-anchor="middle" fill="${muted}">Ortho Attack via :CCl₂ Carbene</text>
          </svg>`,

        thermo_pv: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="65" y1="106" x2="295" y2="106" stroke="${stroke}" stroke-width="1.4"/>
            <line x1="80" y1="112" x2="80" y2="16" stroke="${stroke}" stroke-width="1.4"/>
            <path d="M 105 34 Q 175 78 265 92" stroke="${accent}" stroke-width="1.8" fill="none"/>
            <path d="M 105 34 Q 145 92 265 98" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/>
            <text x="200" y="64" font-size="10.5" fill="${accent}">Isothermal</text>
            <text x="148" y="90" font-size="10.5" fill="${stroke}">Adiabatic</text>
            <text x="64" y="24" font-size="11" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">P</text>
            <text x="298" y="109" font-size="11" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">V</text>
          </svg>`
      };

      return diagrams[type] || diagrams.definite_integral;
    }

    // =========================================================================
    // 4. PRE-POPULATED 36 HIGH-YIELD JEE MAIN & ADVANCED FLASHCARDS
    // =========================================================================
    const BASE_CARDS = [
      // --- PHYSICS (12 CARDS) ---
      {
        id: 1,
        subject: 'Physics',
        chapter: 'Rotational Dynamics',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Pure Rolling Acceleration on an Inclined Plane',
        subtitle: 'Rigid body of radius $R$ & radius of gyration $k$ rolling without slipping down incline $\\theta$',
        formula: 'a = \\frac{g\\sin\\theta}{1 + \\frac{k^2}{R^2}}, \\quad \\mu_{\\min} = \\frac{\\tan\\theta}{1 + \\frac{R^2}{k^2}}',
        variables: ['$I = mk^2$ (about CM)', '$\\beta = \\frac{k^2}{R^2}$ (shape factor)', '$\\theta$: angle of incline'],
        diagram: 'rolling_incline',
        testedYears: '2024, 2023, 2021, 2019',
        difficulty: 'Medium-Hard',
        trick: 'Memorize shape factor $\\beta = k^2/R^2$: Ring $= 1$, Disc/Solid Cylinder $= 1/2$, Hollow Sphere $= 2/3$, Solid Sphere $= 2/5$. Larger $\\beta$ means smaller acceleration $a$ and greater minimum friction $\\mu_{\\min}$ needed!',
        deriv: [
          'Translational: $mg\\sin\\theta - f_s = ma$',
          'Rotational about CM: $f_s R = I\\alpha = (mk^2)(a/R)$',
          'Eliminate $f_s = ma(k^2/R^2)$ to get $a$ and check $f_s \\le \\mu mg\\cos\\theta$.'
        ],
        trap: 'Static friction does ZERO work in pure rolling, so mechanical energy is conserved even though $f_s \\neq 0$. Also, friction points UP the incline during downward rolling.'
      },
      {
        id: 2,
        subject: 'Physics',
        chapter: 'Rotational Dynamics',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Parallel Axis Theorem & Sphere Moments of Inertia',
        subtitle: 'Moment of inertia about an axis parallel to CM axis at perpendicular distance $d$',
        formula: 'I = I_{\\text{cm}} + Md^2, \\quad I_{\\text{solid}} = \\frac{2}{5}MR^2, \\quad I_{\\text{hollow}} = \\frac{2}{3}MR^2',
        variables: ['$I_{\\text{cm}}$: inertia through CM', '$d$: separation between parallel axes', '$M$: total mass'],
        diagram: 'sphere_moi',
        testedYears: '2024, 2022, 2020',
        difficulty: 'Medium',
        trick: 'For any tangent axis to a sphere: add $MR^2$ directly! Solid sphere tangent $= \\frac{7}{5}MR^2$; Hollow sphere tangent $= \\frac{5}{3}MR^2$.',
        deriv: [
          'Take $\\sum m_i (\\vec{r}_i + \\vec{d})^2 = \\sum m_i r_i^2 + d^2 \\sum m_i + 2\\vec{d}\\cdot\\sum m_i\\vec{r}_i$.',
          'Since $\\vec{r}_i$ is measured from CM, $\\sum m_i\\vec{r}_i = 0$, leaving $I_{\\text{cm}} + Md^2$.'
        ],
        trap: 'Never apply $I = I_1 + Md^2$ between two NON-CM parallel axes! Always go via the Centre of Mass axis first.'
      },
      {
        id: 3,
        subject: 'Physics',
        chapter: 'Gravitation',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Orbital Velocity, Escape Velocity & Binding Energy',
        subtitle: 'Satellite in circular orbit of radius $r$ around planet of mass $M$',
        formula: 'v_o = \\sqrt{\\frac{GM}{r}}, \\quad v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2}\\,v_o^{\\text{surf}}, \\quad E = -\\frac{GMm}{2r}',
        variables: ['$K = \\frac{GMm}{2r}$ (Kinetic)', '$U = -\\frac{GMm}{r}$ (Potential)', '$|E| = K = -U/2$'],
        diagram: 'orbit_gravity',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Remember the golden ratio: $K : U : E = 1 : -2 : -1$. If a satellite drops to a lower orbit ($r$ decreases), $K$ INCREASES while total energy $E$ becomes more negative!',
        deriv: [
          'Equate centripetal force to gravity: $\\frac{mv_o^2}{r} = \\frac{GMm}{r^2} \\implies v_o = \\sqrt{GM/r}$.',
          'Total energy $E = K + U = \\frac{1}{2}mv_o^2 - \\frac{GMm}{r} = -\\frac{GMm}{2r}$.'
        ],
        trap: 'Escape velocity $v_e = \\sqrt{2GM/R}$ is independent of the projection angle AND mass of the projectile (ignoring air drag).'
      },
      {
        id: 4,
        subject: 'Physics',
        chapter: 'Electrostatics',
        yieldLabel: 'High Yield (JEE Advanced)',
        title: 'Uniformly Charged Non-Conducting Sphere',
        subtitle: 'Electric field $E$ and electrostatic potential $V$ inside ($r < R$) and outside ($r \\ge R$)',
        formula: 'E_{\\text{in}} = \\frac{\\rho r}{3\\varepsilon_0} = \\frac{kQr}{R^3}, \\quad V_{\\text{in}} = \\frac{kQ}{2R^3}(3R^2 - r^2)',
        variables: ['$V_{\\text{center}} = \\frac{3}{2}V_{\\text{surface}}$', '$k = \\frac{1}{4\\pi\\varepsilon_0}$', '$\\rho$: volume charge density'],
        diagram: 'charged_sphere',
        testedYears: '2024, 2022, 2019',
        difficulty: 'Medium-Hard',
        trick: 'Inside a solid uniformly charged sphere, $E \\propto r$ linearly, and $V$ is an inverted parabola peaking at $1.5\\,V_{\\text{surf}}$ at $r=0$.',
        deriv: [
          'Gauss Law for $r < R$: $E(4\\pi r^2) = \\frac{1}{\\varepsilon_0} \\rho (\\frac{4}{3}\\pi r^3) \\implies E = \\frac{\\rho r}{3\\varepsilon_0}$.',
          'Integrate $V(r) - V(R) = -\\int_R^r E_{\\text{in}}\\,dr$ to obtain $\\frac{kQ}{2R^3}(3R^2 - r^2)$.'
        ],
        trap: 'Do NOT confuse with a conducting or hollow sphere, where $E_{\\text{in}} = 0$ and $V_{\\text{in}} = V_{\\text{surface}} = \\frac{kQ}{R}$ is constant throughout.'
      },
      {
        id: 5,
        subject: 'Physics',
        chapter: 'Electrostatics',
        yieldLabel: 'High Yield (JEE Advanced)',
        title: 'Electric Field Inside a Spherical Cavity',
        subtitle: 'Uniformly charged sphere (density $\\rho$) with an off-center spherical cavity at displacement $\\vec{a}$',
        formula: '\\vec{E}_{\\text{cavity}} = \\frac{\\rho\\,\\vec{a}}{3\\varepsilon_0}',
        variables: ['$\\vec{a}$: vector from sphere center to cavity center', '$\\rho$: volume charge density'],
        diagram: 'gauss_cavity',
        testedYears: '2023, 2020, 2018',
        difficulty: 'Hard',
        trick: 'The field inside ANY spherical cavity inside a uniformly charged sphere is completely UNIFORM in both magnitude and direction ($\\parallel \\vec{a}$), independent of the cavity radius!',
        deriv: [
          'Superposition: Treat cavity as Sphere($+\\rho$) + Smaller Sphere($-\\rho$).',
          'At point $P$ inside cavity: $\\vec{E} = \\frac{\\rho \\vec{r}_1}{3\\varepsilon_0} - \\frac{\\rho \\vec{r}_2}{3\\varepsilon_0} = \\frac{\\rho(\\vec{r}_1 - \\vec{r}_2)}{3\\varepsilon_0} = \\frac{\\rho\\vec{a}}{3\\varepsilon_0}$.'
        ],
        trap: 'Outside the sphere, superposition still works (subtracting point-charge fields of $+Q$ and $-q_{\\text{cavity}}$), but the field is NOT uniform outside.'
      },
      {
        id: 6,
        subject: 'Physics',
        chapter: 'Capacitance',
        yieldLabel: 'High Yield (JEE Main)',
        title: 'Parallel Plate Capacitor with Partial Dielectric Slab',
        subtitle: 'Slab of thickness $t$ ($< d$) and dielectric constant $K$ inserted parallel to plates',
        formula: 'C = \\frac{\\varepsilon_0 A}{d - t + \\frac{t}{K}}',
        variables: ['$A$: plate area', '$d$: plate separation', '$t$: slab thickness'],
        diagram: 'capacitor_dielectric',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Think of air gap $(d-t)$ as having $K=1$ and the slab as reducing effective electrical distance from $t$ to $t/K$. For a conducting metal slab ($K \\to \\infty$), $C = \\frac{\\varepsilon_0 A}{d - t}$.',
        deriv: [
          'Potential difference $V = E_0(d-t) + \\frac{E_0}{K}t = \\frac{\\sigma}{\\varepsilon_0}(d - t + \\frac{t}{K})$.',
          'Since $C = Q/V = \\sigma A / V$, the result follows immediately.'
        ],
        trap: 'Check whether the battery remains connected ($V$ constant, $Q$ increases, energy $\\uparrow$) or disconnected ($Q$ constant, $V$ decreases, energy $\\downarrow$) before computing energy change!'
      },
      {
        id: 7,
        subject: 'Physics',
        chapter: 'Magnetism',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Axial Magnetic Field of a Circular Current Loop',
        subtitle: 'Loop of radius $R$ carrying current $I$ at axial distance $x$ from center',
        formula: 'B_{\\text{axis}} = \\frac{\\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}, \\quad B_{\\text{center}} = \\frac{\\mu_0 I}{2R}',
        variables: ['$N$ turns: multiply by $N$', 'Arc of angle $\\theta$: $B = \\frac{\\mu_0 I \\theta}{4\\pi R}$'],
        diagram: 'magnetic_loop',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'Points of inflection on $B(x)$ occur at $x = \\pm R/2$! That is why Helmholtz coils are separated by $d = R$ to create a maximally uniform magnetic field at the midpoint.',
        deriv: [
          'By Biot-Savart law, $dB = \\frac{\\mu_0 I dl}{4\\pi (R^2+x^2)}$.',
          'Radial components cancel; axial components $dB\\sin\\phi$ integrate over $2\\pi R$ with $\\sin\\phi = \\frac{R}{\\sqrt{R^2+x^2}}$.'
        ],
        trap: 'For a circular arc at its center, $\\theta$ MUST be substituted in radians, not degrees.'
      },
      {
        id: 8,
        subject: 'Physics',
        chapter: 'Electromagnetic Induction',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Motional EMF in a Rotating Conducting Rod',
        subtitle: 'Rod of length $L$ rotating with angular speed $\\omega$ perpendicular to uniform field $B$',
        formula: '\\mathcal{E} = \\frac{1}{2} B \\omega L^2 = B \\pi f L^2',
        variables: ['$B$: perpendicular magnetic field', '$\\omega = 2\\pi f$: angular speed', '$L$: rod length'],
        diagram: 'rotating_rod',
        testedYears: '2024, 2022, 2020',
        difficulty: 'Medium',
        trick: 'Use average velocity $v_{\\text{avg}} = \\frac{0 + \\omega L}{2} = \\frac{\\omega L}{2}$ in $\\mathcal{E} = B v_{\\text{avg}} L$. If pivoted at a distance $a$ from one end, $\\mathcal{E}_{\\text{ends}} = \\frac{1}{2}B\\omega(L_1^2 - L_2^2)$!',
        deriv: [
          'Element $dr$ at distance $r$ has speed $v = \\omega r$, generating $d\\mathcal{E} = B(\\omega r)dr$.',
          'Integrate from $r=0$ to $L$: $\\mathcal{E} = B\\omega \\int_0^L r\\,dr = \\frac{1}{2}B\\omega L^2$.'
        ],
        trap: 'For a solid metallic disc of radius $R$ rotating in $\\vec{B}$, the EMF between center and rim is STILL $\\frac{1}{2}B\\omega R^2$, regardless of how many spokes or sectors exist.'
      },
      {
        id: 9,
        subject: 'Physics',
        chapter: 'Alternating Current',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Series LCR Resonance & Quality Factor',
        subtitle: 'Resonant frequency $\\omega_0$, bandwidth $\\Delta\\omega$, and sharpness $Q$ of a series LCR circuit',
        formula: '\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad Q = \\frac{\\omega_0}{\\Delta\\omega} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}',
        variables: ['$\\Delta\\omega = \\frac{R}{L}$ (half-power bandwidth)', 'At resonance: $Z = R$, $\\cos\\phi = 1$'],
        diagram: 'lcr_resonance',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'At resonance, $V_L = V_C = Q \\cdot V_{\\text{source}}$. Thus the voltage across the inductor or capacitor can be $Q$ times larger than the applied AC supply voltage!',
        deriv: [
          'Resonance occurs when $X_L = X_C \\implies \\omega_0 L = \\frac{1}{\\omega_0 C}$.',
          'At half-power frequencies ($I = I_{\\max}/\\sqrt{2}$), $|X_L - X_C| = R$, yielding $\\Delta\\omega = R/L$.'
        ],
        trap: 'Power factor $\\cos\\phi = R/Z$ is maximum ($=1$) at resonance, NOT when $X_L$ or $X_C$ individually is zero.'
      },
      {
        id: 10,
        subject: 'Physics',
        chapter: 'Ray Optics',
        yieldLabel: 'High Yield (JEE Advanced)',
        title: 'Equivalent Power of a Silvered Thin Lens',
        subtitle: 'Light enters a thin lens, reflects off a silvered back face, and exits back into air',
        formula: 'P_{\\text{eq}} = 2P_L + P_M, \\qquad F_{\\text{eq}} = -\\frac{1}{P_{\\text{eq}}}',
        variables: ['$P_L = \\frac{1}{f_L}$ (lens power)', '$P_M = -\\frac{1}{f_M}$ (mirror power)', 'Convex mirror: $f_M > 0$; Concave: $f_M < 0$'],
        diagram: 'optics_lens',
        testedYears: '2024, 2021, 2018',
        difficulty: 'Hard',
        trick: 'The silvered lens acts as a MIRROR overall! A plano-convex lens silvered on its flat side has $P_M = 0$, so $f_{\\text{eq}} = -f_L/2$ (acts like a concave mirror of focal length $R/[2(\\mu-1)]$).',
        deriv: [
          'Ray undergoes refraction through lens ($P_L$), reflection at mirror ($P_M$), and refraction back ($P_L$).',
          'Total optical power adds: $P_{\\text{eq}} = P_L + P_M + P_L = 2P_L + P_M$.'
        ],
        trap: 'Always apply mirror formula $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{F_{\\text{eq}}}$ for the combined system, NOT the lens formula!'
      },
      {
        id: 11,
        subject: 'Physics',
        chapter: 'Wave Optics',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'YDSE Fringe Shift with Thin Transparent Slab',
        subtitle: 'Slab of thickness $t$ and refractive index $\\mu$ placed in front of one slit',
        formula: '\\Delta y = \\frac{(\\mu - 1)t D}{d} = \\frac{(\\mu - 1)t}{\\lambda}\\,\\beta',
        variables: ['$\\beta = \\frac{\\lambda D}{d}$ (fringe width)', 'Optical path added: $(\\mu - 1)t$'],
        diagram: 'ydse_slab',
        testedYears: '2024, 2022, 2020',
        difficulty: 'Medium',
        trick: 'The entire fringe pattern shifts WITHOUT changing fringe width $\\beta$, ALWAYS towards the slit in front of which the slab is inserted!',
        deriv: [
          'For central maximum, net optical path difference is zero: $S_2P - [S_1P + (\\mu-1)t] = 0$.',
          'Since $S_2P - S_1P = \\frac{yd}{D}$, setting equal to $(\\mu-1)t$ gives $\\Delta y$.'
        ],
        trap: 'If the question uses white light, different wavelengths shift by the same linear distance $\\Delta y$ (ignoring dispersion), so the central white fringe shifts cleanly.'
      },
      {
        id: 12,
        subject: 'Physics',
        chapter: 'Modern Physics',
        yieldLabel: 'High Yield (JEE Main)',
        title: 'Bohr Energy Levels & Hydrogen Spectrum Series',
        subtitle: 'Energy of $n$-th orbit in hydrogen-like atom of atomic number $Z$',
        formula: 'E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}, \\qquad \\frac{1}{\\lambda} = R Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)',
        variables: ['$r_n = 0.529\\frac{n^2}{Z}$ Å', '$\\frac{1}{R} \\approx 911.6$ Å', '$hc \\approx 12400$ eV·Å'],
        diagram: 'bohr_modern',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Number of distinct emission lines when an electron de-excites from level $n$ to ground state ($1$) in a sample: $\\frac{n(n-1)}{2}$. From $n_2$ to $n_1$: $\\frac{(n_2-n_1)(n_2-n_1+1)}{2}$.',
        deriv: [
          'Quantization $mvr = \\frac{nh}{2\\pi}$ + Coulomb balance $\\frac{mv^2}{r} = \\frac{kZe^2}{r^2}$ gives $r_n \\propto n^2/Z$ and $E_n \\propto -Z^2/n^2$.'
        ],
        trap: 'For a SINGLE atom transitioning from $n=4$ to $n=1$, the maximum number of photons emitted is $n-1 = 3$, NOT $6$ (which applies to a large sample of atoms)!'
      },

      // --- MATHEMATICS (12 CARDS) ---
      {
        id: 13,
        subject: 'Mathematics',
        chapter: 'Definite Integration',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'King’s Property of Definite Integrals',
        subtitle: 'Replacing $x$ by $(a + b - x)$ leaves the definite integral invariant',
        formula: '\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx',
        variables: ['Special case: $\\int_0^a f(x)\\,dx = \\int_0^a f(a-x)\\,dx$', 'Pair with $I + I = 2I$'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2022, 2020',
        difficulty: 'Medium',
        trick: 'Whenever an integrand looks like $\\frac{f(x)}{f(x) + f(a+b-x)}$, apply King’s property and add $I + I$: the integrand collapses to $1$, making the answer instantly $\\frac{b - a}{2}$!',
        deriv: [
          'Substitute $t = a + b - x \\implies dt = -dx$.',
          'Limits $x=a \\to t=b$ and $x=b \\to t=a$; flip limits to cancel the minus sign.'
        ],
        trap: 'Check continuity/integrability at endpoints before combining integrals, especially with $\\tan x$ or $\\ln(\\sin x)$.'
      },
      {
        id: 14,
        subject: 'Mathematics',
        chapter: 'Integral Calculus',
        yieldLabel: 'High Yield (JEE Advanced)',
        title: 'Newton–Leibniz Rule (Differentiation Under Integral)',
        subtitle: 'Derivative of a definite integral with variable limits $g(x)$ and $h(x)$',
        formula: '\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))\\,h\'(x) - f(g(x))\\,g\'(x)',
        variables: ['Applicable when $f$ is continuous', '$g(x), h(x)$ are differentiable'],
        diagram: 'definite_integral',
        testedYears: '2024, 2022, 2021',
        difficulty: 'Medium-Hard',
        trick: 'Combine with L’Hôpital’s Rule on $\\frac{0}{0}$ limit problems containing integrals! Differentiate numerator using Leibniz rule and evaluate in 10 seconds.',
        deriv: [
          'Let $F\'(t) = f(t)$. Then $\\int_{g(x)}^{h(x)} f(t)\\,dt = F(h(x)) - F(g(x))$.',
          'Differentiate via Chain Rule: $F\'(h(x))h\'(x) - F\'(g(x))g\'(x)$.'
        ],
        trap: 'If the integrand ALSO contains $x$ explicitly, i.e., $f(x, t)$, you MUST isolate $x$ outside the integral first (or add $\\int_{g}^{h} \\frac{\\partial f}{\\partial x}\\,dt$) before applying Leibniz!'
      },
      {
        id: 15,
        subject: 'Mathematics',
        chapter: 'Area Under Curves',
        yieldLabel: 'High Yield (JEE Main)',
        title: 'Area Enclosed Between Two Orthogonal Parabolas',
        subtitle: 'Parabolas $y^2 = 4ax$ and $x^2 = 4by$ intersecting at $(0,0)$ and $(4a^{1/3}b^{2/3},\\, 4a^{2/3}b^{1/3})$',
        formula: '\\text{Area} = \\frac{16ab}{3}',
        variables: ['Latus rectum lengths: $4a$ and $4b$', 'For $y^2 = 4ax$ & $y = mx$: $\\text{Area} = \\frac{8a^2}{3m^3}$'],
        diagram: 'two_parabolas',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Instant 5-second formula: Identify $4a$ and $4b$, then $\\text{Area} = \\frac{(4a)(4b)}{3} = \\frac{16ab}{3}$! Works even if curves are shifted like $(y-k)^2 = 4a(x-h)$ and $(x-h)^2 = 4b(y-k)$.',
        deriv: [
          'Intersection point $x_0 = 4a^{1/3}b^{2/3}$.',
          'Integrate $\\int_0^{x_0} (\\sqrt{4ax} - \\frac{x^2}{4b})\\,dx = \\frac{16ab}{3}$.'
        ],
        trap: 'Be careful with signs when the equation is $y^2 = 12x$ ($a=3$) vs $x^2 = -16y$ (take $|b|=4$ for area magnitude).'
      },
      {
        id: 16,
        subject: 'Mathematics',
        chapter: 'Conic Sections',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Focal Chord Properties of Standard Parabola',
        subtitle: 'Parabola $y^2 = 4ax$ with focal chord $PQ$ joining $P(at_1^2, 2at_1)$ and $Q(at_2^2, 2at_2)$',
        formula: 't_1 t_2 = -1, \\qquad PQ = a\\left(t_1 + \\frac{1}{t_1}\\right)^2 = 4a\\csc^2\\theta',
        variables: ['Harmonic mean of $SP, SQ$: $2a$', '$\\theta$: angle of chord with axis'],
        diagram: 'parabola_chord',
        testedYears: '2024, 2022, 2019',
        difficulty: 'Medium',
        trick: 'Four rapid-fire JEE identities for a focal chord: (1) $t_1 t_2 = -1$, (2) Tangents at $P, Q$ are perpendicular and intersect on the directrix $x = -a$, (3) Circle on $PQ$ as diameter touches the directrix, (4) $\\frac{1}{SP} + \\frac{1}{SQ} = \\frac{1}{a}$.',
        deriv: [
          'Chord joining $t_1, t_2$ passes through $(a,0)$: slope condition gives $t_1 t_2 = -1$.',
          'Distance $PQ = SP + SQ = a(1+t_1^2) + a(1+t_2^2) = a(t_1 - t_2)^2$.'
        ],
        trap: 'Minimum length of a focal chord is the latus rectum $4a$ (at $\\theta = 90^\\circ$), NEVER $2a$.'
      },
      {
        id: 17,
        subject: 'Mathematics',
        chapter: 'Conic Sections',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Director Circle & Asymptote Angle of Hyperbola',
        subtitle: 'Standard hyperbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ with eccentricity $e$',
        formula: 'x^2 + y^2 = a^2 - b^2, \\qquad \\theta_{\\text{asym}} = 2\\tan^{-1}\\!\\left(\\frac{b}{a}\\right), \\qquad e = \\sec\\left(\\frac{\\theta}{2}\\right)',
        variables: ['Asymptotes: $\\frac{x}{a} \\pm \\frac{y}{b} = 0$', 'Ellipse director circle: $x^2 + y^2 = a^2 + b^2$'],
        diagram: 'hyperbola_asym',
        testedYears: '2024, 2023, 2020',
        difficulty: 'Medium-Hard',
        trick: 'For a rectangular hyperbola ($a = b$), $e = \\sqrt{2}$, asymptotes are perpendicular ($\\theta = 90^\\circ$), and the director circle shrinks to just the origin $(0,0)$!',
        deriv: [
          'Equation of tangent $y = mx \\pm \\sqrt{a^2 m^2 - b^2}$.',
          'Taking two perpendicular tangents ($m_1 m_2 = -1$) and eliminating $m$ gives $x^2 + y^2 = a^2 - b^2$.'
        ],
        trap: 'If $b > a$ ($e > \\sqrt{2}$), then $a^2 - b^2 < 0$, meaning NO real point exists from which two perpendicular tangents can be drawn to the hyperbola!'
      },
      {
        id: 18,
        subject: 'Mathematics',
        chapter: 'Straight Lines',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Foot of Perpendicular & Image of a Point in a Line',
        subtitle: 'Point $P(x_1, y_1)$ reflected across line $ax + by + c = 0$ to image $Q(x, y)$',
        formula: '\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = -2\\,\\frac{ax_1 + by_1 + c}{a^2 + b^2}',
        variables: ['Foot of perpendicular $M$: replace $-2$ with $-1$', '3D Plane $ax+by+cz+d=0$: add $\\frac{z-z_1}{c}$ symmetrically!'],
        diagram: 'line_reflection',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Notice the exact same symmetric ratio works in BOTH 2D (line) and 3D (plane)! Just put $-1$ for Foot of Perpendicular and $-2$ for Image.',
        deriv: [
          'Vector $\\overrightarrow{PQ}$ is parallel to normal $(a, b)$, so $x - x_1 = \\lambda a, y - y_1 = \\lambda b$.',
          'Midpoint $\\left(\\frac{x+x_1}{2}, \\frac{y+y_1}{2}\\right)$ satisfies $ax+by+c=0$, solving for $\\lambda$.'
        ],
        trap: 'Do NOT use this formula for the image of a point in a 3D LINE! In 3D, a line needs parametric point $L(\\lambda)$ + dot product $\\overrightarrow{PM} \\cdot \\vec{b} = 0$.'
      },
      {
        id: 19,
        subject: 'Mathematics',
        chapter: '3D Geometry',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Shortest Distance Between Two Skew Lines',
        subtitle: 'Lines $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}_1$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}_2$ in 3D space',
        formula: 'd = \\left| \\frac{(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)}{|\\vec{b}_1 \\times \\vec{b}_2|} \\right|',
        variables: ['If $d = 0$: lines intersect (coplanar)', 'Parallel lines ($\\vec{b}_1 = \\vec{b}_2 = \\vec{b}$): $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$'],
        diagram: 'skew_lines',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'To verify coplanarity of two lines in 10 seconds, just check if the scalar triple product $[\\vec{a}_2 - \\vec{a}_1\\; \\vec{b}_1\\; \\vec{b}_2] = 0$ via a $3\\times 3$ determinant!',
        deriv: [
          'Common perpendicular direction is $\\hat{n} = \\frac{\\vec{b}_1 \\times \\vec{b}_2}{|\\vec{b}_1 \\times \\vec{b}_2|}$.',
          'Projecting vector $(\\vec{a}_2 - \\vec{a}_1)$ onto $\\hat{n}$ yields the shortest distance.'
        ],
        trap: 'When given Cartesian lines $\\frac{x-x_1}{l} = \\frac{y-y_1}{m} = \\frac{z-z_1}{n}$, ALWAYS ensure coefficients of $x, y, z$ are $+1$ before reading direction ratios!'
      },
      {
        id: 20,
        subject: 'Mathematics',
        chapter: 'Vectors',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Vector Triple Product & Lagrange’s Identity',
        subtitle: 'Expansion of $\\vec{a} \\times (\\vec{b} \\times \\vec{c})$ lying in the plane of $\\vec{b}$ and $\\vec{c}$',
        formula: '\\vec{a} \\times (\\vec{b} \\times \\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}',
        variables: ['$(\\vec{a} \\times \\vec{b}) \\times \\vec{c} = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a}$', 'Lagrange: $|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2$'],
        diagram: 'skew_lines',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Mnemonic: "1-3-2 minus 1-2-3" for $\\vec{1} \\times (\\vec{2} \\times \\vec{3}) = (\\vec{1}\\cdot\\vec{3})\\vec{2} - (\\vec{1}\\cdot\\vec{2})\\vec{3}$. Notice the vector outside the bracket is dotted with the FARTHEST vector first!',
        deriv: [
          '$\\vec{a}\\times(\\vec{b}\\times\\vec{c})$ is perpendicular to $\\vec{b}\\times\\vec{c}$, so it lies in the plane of $\\vec{b}$ and $\\vec{c}$: $\\lambda\\vec{b} + \\mu\\vec{c}$.',
          'Dotting with $\\vec{a}$ gives $\\lambda(\\vec{a}\\cdot\\vec{b}) + \\mu(\\vec{a}\\cdot\\vec{c}) = 0$.'
        ],
        trap: 'Cross product is NOT associative: $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) \\neq (\\vec{a}\\times\\vec{b})\\times\\vec{c}$ in general.'
      },
      {
        id: 21,
        subject: 'Mathematics',
        chapter: 'Binomial Theorem',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Binomial Coefficient Sums & Vandermonde Identity',
        subtitle: 'Key identities for $\\sum r\\binom{n}{r}$ and convolution sums $\\sum \\binom{n}{r}\\binom{m}{k-r}$',
        formula: '\\sum_{r=0}^n r\\binom{n}{r} = n 2^{n-1}, \\qquad \\sum_{r=0}^k \\binom{n}{r}\\binom{m}{k-r} = \\binom{n+m}{k}',
        variables: ['$\\sum r^2 \\binom{n}{r} = n(n+1)2^{n-2}$', '$\\sum_{r=0}^n \\binom{n}{r}^2 = \\binom{2n}{n}$'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'For any product of two binomial coefficients like $\\sum \\binom{n}{r}\\binom{n}{r+k}$, rewrite $\\binom{n}{r+k} = \\binom{n}{n-r-k}$ so the sum of bottom indices becomes constant ($n-k$), giving $\\binom{2n}{n-k}$ immediately!',
        deriv: [
          'Use $r\\binom{n}{r} = n\\binom{n-1}{r-1}$ or differentiate $(1+x)^n = \\sum \\binom{n}{r}x^r$ and put $x=1$.',
          'Vandermonde follows from comparing coefficient of $x^k$ in $(1+x)^n(1+x)^m = (1+x)^{n+m}$.'
        ],
        trap: 'Watch the starting index! Is the sum from $r=0$ or $r=1$? Missing the $r=0$ term changes $\\sum \\binom{n}{r}^2$ by $1$.'
      },
      {
        id: 22,
        subject: 'Mathematics',
        chapter: 'Complex Numbers',
        yieldLabel: 'High Yield (JEE Advanced)',
        title: 'Rotation Theorem (Coni Method) & Cube Roots of Unity',
        subtitle: 'Rotating vector $(z_1 - z_0)$ by angle $\\alpha$ anticlockwise to align with $(z_2 - z_0)$',
        formula: '\\frac{z_2 - z_0}{z_1 - z_0} = \\frac{|z_2 - z_0|}{|z_1 - z_0|}\\,e^{i\\alpha}, \\qquad 1 + \\omega + \\omega^2 = 0, \\;\\; \\omega^3 = 1',
        variables: ['Equilateral $\\triangle$: $z_1^2 + z_2^2 + z_3^2 = z_1 z_2 + z_2 z_3 + z_3 z_1$', '$\\omega = e^{i 2\\pi/3} = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$'],
        diagram: 'complex_rotation',
        testedYears: '2024, 2022, 2019',
        difficulty: 'Hard',
        trick: 'Factorization goldmine: $a^2 + ab + b^2 = (a - b\\omega)(a - b\\omega^2)$ and $a^2 - ab + b^2 = (a + b\\omega)(a + b\\omega^2)$. Also, $z_1, z_2, z_3$ form an equilateral triangle iff $z_1 + z_2\\omega + z_3\\omega^2 = 0$ (depending on orientation).',
        deriv: [
          'Write $z_2 - z_0 = r_2 e^{i(\\theta + \\alpha)}$ and $z_1 - z_0 = r_1 e^{i\\theta}$; dividing cancels $\\theta$ leaving $e^{i\\alpha}$.'
        ],
        trap: 'Always rotate from the TAIL-TO-HEAD direction with positive $\\alpha$ measured anticlockwise; reversing orientation flips $\\alpha \\to -\\alpha$.'
      },
      {
        id: 23,
        subject: 'Mathematics',
        chapter: 'Matrices & Determinants',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Adjoint Properties & Cayley–Hamilton Theorem',
        subtitle: 'For any $n \\times n$ square matrix $A$ ($n = 3$ most common in JEE)',
        formula: '|\\operatorname{adj}(A)| = |A|^{n-1}, \\quad \\operatorname{adj}(\\operatorname{adj}(A)) = |A|^{n-2}A, \\quad |\\operatorname{adj}(\\operatorname{adj}(A))| = |A|^{(n-1)^2}',
        variables: ['$A(\\operatorname{adj} A) = |A| I_n$', '$|k A| = k^n |A|$', 'Cayley-Hamilton: $A$ satisfies $\\det(A - \\lambda I)=0$'],
        diagram: 'line_reflection',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'For a $2\\times 2$ matrix $A$, Cayley-Hamilton gives $A^2 - (\\text{tr } A)A + (\\det A)I = 0$. For $3\\times 3$: $A^3 - (\\text{tr } A)A^2 + \\frac{1}{2}[(\\text{tr } A)^2 - \\text{tr}(A^2)]A - (\\det A)I = 0$!',
        deriv: [
          'Take determinant of $A(\\operatorname{adj} A) = |A|I_n \\implies |A|\\,|\\operatorname{adj} A| = |A|^n$.',
          'Replacing $A$ by $\\operatorname{adj} A$ yields the nested adjoint formulas.'
        ],
        trap: 'Note that $|\\operatorname{adj}(kA)| = (k^{n-1})^n |A|^{n-1} = k^{n(n-1)} |A|^{n-1}$, NOT $k^{n-1}|A|^{n-1}$!'
      },
      {
        id: 24,
        subject: 'Mathematics',
        chapter: 'Probability & P&C',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Derangements Formula & Bayes’ Theorem',
        subtitle: 'Number of permutations of $n$ distinct items where NONE goes to its original position',
        formula: 'D_n = n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\cdots + \\frac{(-1)^n}{n!}\\right)',
        variables: ['$D_1 = 0, \\; D_2 = 1, \\; D_3 = 2$', '$D_4 = 9, \\; D_5 = 44$', '$P(E_i|A) = \\frac{P(E_i)P(A|E_i)}{\\sum P(E_j)P(A|E_j)}$'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2020',
        difficulty: 'Medium',
        trick: 'Memorize $D_2=1, D_3=2, D_4=9, D_5=44$ directly! Also, $\\lim_{n\\to\\infty} \\frac{D_n}{n!} = \\frac{1}{e} \\approx 0.368$, and $D_n = \\text{nearest integer to } \\frac{n!}{e}$ for $n \\ge 1$.',
        deriv: [
          'Apply Principle of Inclusion–Exclusion (PIE) on sets $A_i$ where item $i$ sits in its own slot.'
        ],
        trap: 'For "exactly $k$ items in the right place", choose those $k$ in $\\binom{n}{k}$ ways and derange the rest: $\\binom{n}{k}D_{n-k}$.'
      },

      // --- CHEMISTRY (12 CARDS) ---
      {
        id: 25,
        subject: 'Chemistry',
        chapter: 'Chemical Kinetics',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'First-Order Kinetics & Pressure-Time Relation',
        subtitle: 'Gaseous reaction $A(g) \\to B(g) + C(g)$ ($1$ mole $\\to n$ moles) at constant $V$ and $T$',
        formula: 'k = \\frac{2.303}{t}\\log_{10}\\!\\left(\\frac{P_0}{P_A}\\right) = \\frac{2.303}{t}\\log_{10}\\!\\left(\\frac{(n-1)P_0}{nP_0 - P_{\\text{total}}}\\right)',
        variables: ['$t_{1/2} = \\frac{0.693}{k}$ (indep. of $[A]_0$)', '$t_{99.9\\%} \\approx 10\\,t_{1/2}$', '$t_{75\\%} = 2\\,t_{1/2}$'],
        diagram: 'chem_kinetics',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'Quick percentage ladder for 1st order: $50\\% \\to 1\\,t_{1/2}$, $75\\% \\to 2\\,t_{1/2}$, $87.5\\% \\to 3\\,t_{1/2}$, $93.75\\% \\to 4\\,t_{1/2}$, $99\\% \\to 6.64\\,t_{1/2}$, $99.9\\% \\to 10\\,t_{1/2}$.',
        deriv: [
          'At time $t$: $P_A = P_0 - x$ and $P_{\\text{total}} = (P_0 - x) + nx = P_0 + (n-1)x$.',
          'Solve for $x = \\frac{P_{\\text{total}} - P_0}{n-1}$, then substitute $P_A = P_0 - x$ into $k = \\frac{1}{t}\\ln(P_0/P_A)$.'
        ],
        trap: 'Remember $P_{\\text{total}}$ at $t = \\infty$ is $n P_0$ ONLY if all products are gaseous and there is no inert gas initially present!'
      },
      {
        id: 26,
        subject: 'Chemistry',
        chapter: 'Electrochemistry',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Nernst Equation at 298 K & Gibbs Free Energy',
        subtitle: 'Cell potential $E_{\\text{cell}}$ as a function of reaction quotient $Q$ at $25\\,^{\\circ}\\text{C}$',
        formula: 'E_{\\text{cell}} = E^{\\circ}_{\\text{cell}} - \\frac{0.0591}{n}\\log_{10} Q, \\qquad \\Delta G^{\\circ} = -n F E^{\\circ}_{\\text{cell}}',
        variables: ['At equilibrium: $E_{\\text{cell}} = 0$, $Q = K_{\\text{eq}}$', '$\\log_{10} K_{\\text{eq}} = \\frac{n E^{\\circ}_{\\text{cell}}}{0.0591}$', '$F = 96500\\text{ C/mol}$'],
        diagram: 'chem_kinetics',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Never add $E^{\\circ}$ values directly when combining two half-reactions to get a third half-reaction! Always add $\\Delta G^{\\circ} = -nFE^{\\circ}$, so $E^{\\circ}_3 = \\frac{n_1 E^{\\circ}_1 + n_2 E^{\\circ}_2}{n_3}$.',
        deriv: [
          'From thermodynamics: $\\Delta G = \\Delta G^{\\circ} + RT\\ln Q$.',
          'Substitute $\\Delta G = -nFE_{\\text{cell}}$ and $\\frac{2.303 RT}{F} \\approx 0.0591\\text{ V}$ at $298\\text{ K}$.'
        ],
        trap: 'Omit pure solids and pure liquids (like $\\text{Zn}(s), \\text{H}_2\\text{O}(l)$) from $Q$—only include aqueous ions (molarity) and gases (partial pressure in bar/atm)!'
      },
      {
        id: 27,
        subject: 'Chemistry',
        chapter: 'Solutions',
        yieldLabel: 'High Yield (JEE Main)',
        title: 'van ’t Hoff Factor ($i$) & Colligative Properties',
        subtitle: 'Correction for dissociation or association of solute in ideal dilute solutions',
        formula: '\\Delta T_b = i K_b m, \\quad \\pi = i C R T, \\quad \\alpha_{\\text{diss}} = \\frac{i - 1}{n - 1}, \\quad \\alpha_{\\text{assoc}} = \\frac{1 - i}{1 - \\frac{1}{n}}',
        variables: ['$n$: ions per unit (dissociation)', 'or $n$: molecules per aggregate (assoc.)', '$i = \\frac{M_{\\text{normal}}}{M_{\\text{observed}}}$'],
        diagram: 'thermo_pv',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Easy-Medium',
        trick: 'For strong electrolytes at 100% dissociation, $i = n$: $\\text{NaCl} \\to 2$, $\\text{CaCl}_2 \\to 3$, $\\text{K}_4[\\text{Fe(CN)}_6] \\to 5$. For benzoic acid dimerizing in benzene ($n=2$): $i = 1 - \\frac{\\alpha}{2}$.',
        deriv: [
          'Start with $1$ mole: $1 - \\alpha$ undissociated + $n\\alpha$ dissociated $= 1 + (n-1)\\alpha = i$.',
          'For association: $1 - \\alpha$ monomers + $\\frac{\\alpha}{n}$ aggregates $= 1 - (1 - \\frac{1}{n})\\alpha = i$.'
        ],
        trap: 'Watch complex ions! $\\text{K}_4[\\text{Fe(CN)}_6]$ gives $5$ ions, whereas $\\text{HgCl}_2$ or $\\text{CH}_3\\text{COOH}$ are weak electrolytes with $i < n$.'
      },
      {
        id: 28,
        subject: 'Chemistry',
        chapter: 'Thermodynamics & Real Gases',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Compressibility Factor ($Z$) & Boyle Temperature',
        subtitle: 'Deviation of van der Waals real gas from ideality at pressure $P$ and temperature $T$',
        formula: 'Z = \\frac{PV_m}{RT} = \\frac{V_m}{V_m - b} - \\frac{a}{V_m R T}, \\qquad T_B = \\frac{a}{R b}',
        variables: ['$Z < 1$: attractive forces dominate ($a$)', '$Z > 1$: repulsive volume dominates ($b$)', '$T_c = \\frac{8a}{27Rb} = \\frac{8}{27}T_B$'],
        diagram: 'thermo_pv',
        testedYears: '2024, 2022, 2020',
        difficulty: 'Medium-Hard',
        trick: 'At low $P$: $Z \\approx 1 - \\frac{a}{V_m RT} < 1$. At very high $P$: $Z \\approx 1 + \\frac{Pb}{RT} > 1$. For $\\text{H}_2$ & $\\text{He}$ at $298\\text{ K}$, $T > T_B$, so $Z > 1$ for ALL pressures!',
        deriv: [
          'Expand $(1 - b/V_m)^{-1} \\approx 1 + b/V_m + \\cdots$ to get $Z = 1 + (b - \\frac{a}{RT})\\frac{1}{V_m}$.',
          'Set the second virial coefficient $(b - \\frac{a}{RT}) = 0$ to obtain Boyle temperature $T_B = \\frac{a}{Rb}$.'
        ],
        trap: 'Liquefaction ease depends on $T_c \\propto a/b$ (primarily $a$), NOT $b$ alone! $\\text{NH}_3 > \\text{CO}_2 > \\text{CH}_4 > \\text{N}_2 > \\text{H}_2$.'
      },
      {
        id: 29,
        subject: 'Chemistry',
        chapter: 'Coordination Compounds',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Crystal Field Stabilization Energy (CFSE) & Splitting',
        subtitle: 'Octahedral splitting $\\Delta_o$ vs Tetrahedral splitting $\\Delta_t$ and spectrochemical series',
        formula: '\\text{CFSE}_{\\text{oct}} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + n_p P, \\qquad \\Delta_t = \\frac{4}{9}\\Delta_o',
        variables: ['Strong field if $\\Delta_o > P$ (low spin)', 'Weak field if $\\Delta_o < P$ (high spin)', 'Series: $\\text{I}^- < \\text{Cl}^- < \\text{F}^- < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}$'],
        diagram: 'cfse_splitting',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'EXCEPTIONS to remember: (1) $4d$ and $5d$ metal complexes are ALWAYS low spin even with weak ligands like $\\text{Cl}^-$; (2) $\\text{Co}^{3+}$ with $\\text{H}_2\\text{O}$ or $\\text{C}_2\\text{O}_4^{2-}$ acts as STRONG field (diamagnetic $[\\text{Co(H}_2\\text{O)}_6]^{3+}$), whereas $[\\text{CoF}_6]^{3-}$ is high spin!',
        deriv: [
          'Barycenter conservation: $3(-0.4\\Delta_o) + 2(+0.6\\Delta_o) = 0$.',
          'Tetrahedral has only 4 ligands and non-axial approach, reducing splitting to $\\frac{4}{9}\\Delta_o$ (always high spin for $3d$).'
        ],
        trap: 'In $[\\text{Ni(CO)}_4]$, $\\text{Ni}(0)$ is $d^{10}$ with $sp^3$ (tetrahedral, diamagnetic), whereas $[\\text{Ni(CN)}_4]^{2-}$ is $d^8$ with $dsp^2$ (square planar, diamagnetic), and $[\\text{NiCl}_4]^{2-}$ is $sp^3$ (paramagnetic, 2 unpaired $e^-$)!'
      },
      {
        id: 30,
        subject: 'Chemistry',
        chapter: 'p-Block Elements',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'p-Block Hydride Boiling Points & Inert Pair Effect',
        subtitle: 'Anomalous boiling point order & stability of lower oxidation states down groups 13–15',
        formula: '\\text{Group 15 BP: } \\text{PH}_3 < \\text{AsH}_3 < \\mathbf{\\text{NH}_3} < \\text{SbH}_3 < \\text{BiH}_3',
        variables: ['Group 16: $\\text{H}_2\\text{S} < \\text{H}_2\\text{Se} < \\text{H}_2\\text{Te} \\ll \\mathbf{\\text{H}_2\\text{O}}$', 'Group 17: $\\text{HCl} < \\text{HBr} < \\text{HI} < \\mathbf{\\text{HF}}$', 'Inert pair: $\\text{Tl}^+ > \\text{Tl}^{3+}$, $\\text{Pb}^{2+} > \\text{Pb}^{4+}$'],
        diagram: 'cfse_splitting',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'Notice $\\text{NH}_3$ is NOT the highest in Group 15! Heavy van der Waals forces in $\\text{SbH}_3$ and $\\text{BiH}_3$ beat $\\text{NH}_3$’s H-bonding. Only $\\text{H}_2\\text{O}$ and $\\text{HF}$ top their groups completely!',
        deriv: [
          'Poor shielding by $4f$ (lanthanoid contraction) and $3d/4d/5d$ electrons pulls the $ns^2$ valence pair tightly toward the nucleus in heavy elements ($\\text{Tl, Pb, Bi}$).'
        ],
        trap: 'Stability of oxidation states flips oxidizing/reducing power: $\\text{PbO}_2$ ($+4$) and $\\text{NaBiO}_3$ ($+5$) are powerful OXIDIZING agents, while $\\text{SnCl}_2$ ($+2$) is a REDUCING agent!'
      },
      {
        id: 31,
        subject: 'Chemistry',
        chapter: 'd & f Block Elements',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'KMnO₄ Oxidizing Stoichiometry & Cr/Mn Anomalies',
        subtitle: 'pH-dependent reduction products of permanganate & chromate–dichromate equilibrium',
        formula: '\\text{MnO}_4^- \\xrightarrow{\\text{H}^+\\,(5e^-)} \\text{Mn}^{2+}, \\quad \\xrightarrow{\\text{neutral}\\,(3e^-)} \\text{MnO}_2, \\quad \\xrightarrow{\\text{OH}^-\\,(1e^-)} \\text{MnO}_4^{2-}',
        variables: ['Neutral $\\text{MnO}_4^-$: $\\text{I}^- \\to \\text{IO}_3^-$ (NOT $\\text{I}_2$!)', 'Acidic $\\text{MnO}_4^-$: $\\text{I}^- \\to \\text{I}_2$, $\\text{C}_2\\text{O}_4^{2-} \\to \\text{CO}_2$', '$2\\text{CrO}_4^{2-} + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{O}$'],
        diagram: 'cfse_splitting',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Equivalent weights of $\\text{KMnO}_4$: Acidic $= M/5$, Neutral $= M/3$, Strongly Alkaline $= M/1$. Remember Chromate ($\\text{CrO}_4^{2-}$, yellow) turns into Dichromate ($\\text{Cr}_2\\text{O}_7^{2-}$, orange) on adding acid!',
        deriv: [
          'Color of $\\text{MnO}_4^-$ (purple), $\\text{CrO}_4^{2-}$ (yellow), $\\text{Cr}_2\\text{O}_7^{2-}$ (orange) arises from Ligand-to-Metal Charge Transfer (LMCT), NOT $d\\text{–}d$ transitions (they are $d^0$)!'
        ],
        trap: 'Never acidify $\\text{KMnO}_4$ with $\\text{HCl}$ in titrations—$\\text{MnO}_4^-$ oxidizes $\\text{Cl}^-$ to $\\text{Cl}_2$ gas! Always use dilute $\\text{H}_2\\text{SO}_4$.'
      },
      {
        id: 32,
        subject: 'Chemistry',
        chapter: 'Chemical Bonding',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Fajan’s Rules & Group 2 Solubility Trends',
        subtitle: 'Covalent character in ionic bonds & competing lattice vs hydration enthalpy',
        formula: '\\text{Covalent Character} \\propto \\text{Polarizing Power } \\left(\\frac{q_+}{r_+^2}\\right) \\times \\text{Polarizability } (r_-)',
        variables: ['$\\text{SO}_4^{2-}$ solubility: $\\text{Be} > \\text{Mg} > \\text{Ca} > \\text{Sr} > \\text{Ba}$', '$\\text{OH}^-$ solubility: $\\text{Be} < \\text{Mg} < \\text{Ca} < \\text{Sr} < \\text{Ba}$'],
        diagram: 'cfse_splitting',
        testedYears: '2024, 2023, 2020',
        difficulty: 'Medium',
        trick: 'Solubility rule of thumb: When anion is MUCH larger than cation ($\\text{SO}_4^{2-}, \\text{CO}_3^{2-}$), lattice energy stays roughly constant down the group, so hydration energy wins $\\implies$ solubility DECREASES down the group. When anion is small ($\\text{OH}^-, \\text{F}^-$), lattice energy drops faster $\\implies$ solubility INCREASES!',
        deriv: [
          'Pseudo-noble-gas configuration ($18\\,e^-$, e.g., $\\text{Cu}^+, \\text{Ag}^+, \\text{Zn}^{2+}$) polarizes anions far more strongly than $8\\,e^-$ noble-gas cations of similar size ($\\text{AgCl}$ vs $\\text{NaCl}$).'
        ],
        trap: '$\\text{LiF}$ is sparingly soluble in water (high lattice energy), while $\\text{LiCl, LiBr, LiI}$ are soluble even in organic solvents like acetone/pyridine due to high covalent character!'
      },
      {
        id: 33,
        subject: 'Chemistry',
        chapter: 'Aldehydes & Ketones',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Aldol Condensation vs Cannizzaro Reaction',
        subtitle: 'Reactivity of $\\alpha$-H vs no $\\alpha$-H carbonyls with dilute vs concentrated base',
        formula: '\\text{R-CH}_2\\text{CHO} \\xrightarrow{\\text{dil. NaOH},\\, \\Delta} \\alpha,\\beta\\text{-unsat. aldehyde}, \\qquad 2\\,\\text{Ar-CHO} \\xrightarrow{\\text{conc. NaOH}} \\text{Ar-CH}_2\\text{OH} + \\text{Ar-COO}^-',
        variables: ['Aldol requires $\\ge 1$ acidic $\\alpha$-H', 'Cannizzaro requires ZERO $\\alpha$-H', 'Cross-Cannizzaro: $\\text{HCHO}$ is ALWAYS oxidized'],
        diagram: 'organic_mech',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium-Hard',
        trick: 'In Cross-Cannizzaro between $\\text{HCHO}$ and $\\text{Ph-CHO}$, $\\text{HCHO}$ is more electrophilic so $\\text{OH}^-$ attacks $\\text{HCHO}$ first, transferring $\\text{H}^-$ to $\\text{Ph-CHO}$ $\\implies$ products are $\\text{HCOONa}$ + $\\text{Ph-CH}_2\\text{OH}$!',
        deriv: [
          'Aldol RDS: nucleophilic attack of enolate on second carbonyl (or enolate formation in dilute base).',
          'Cannizzaro RDS: hydride ($\\text{H}^-$) transfer from tetrahedral dianion/monoanion to the second aldehyde.'
        ],
        trap: 'Isobutyraldehyde $(\\text{CH}_3)_2\\text{CH-CHO}$ HAS an $\\alpha$-H, yet at high temperature with conc. $\\text{NaOH}$ it undergoes Cannizzaro instead of aldol condensation (steric hindrance + no $\\alpha$-H left for dehydration in aldol product)!'
      },
      {
        id: 34,
        subject: 'Chemistry',
        chapter: 'Haloalkanes & Mechanism',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'SN1 vs SN2 Stereochemistry & Bridgehead Trap',
        subtitle: 'Carbocation stability vs steric hindrance & solvent effects',
        formula: 'r_{S_N1} = k[\\text{R-X}] \\; (3^\\circ > 2^\\circ > 1^\\circ), \\qquad r_{S_N2} = k[\\text{R-X}][\\text{Nu}^-] \\; (\\text{Me} > 1^\\circ > 2^\\circ \\gg 3^\\circ)',
        variables: ['$S_N1$: Polar protic solvent, racemization + rearrangement', '$S_N2$: Polar aprotic (DMSO, DMF, acetone), 100% inversion'],
        diagram: 'organic_mech',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'Bridgehead halides (like 1-bromobicyclo[2.2.1]heptane) undergo NEITHER $S_N1$ (Bredt’s rule: bridgehead $C^+$ cannot become planar $sp^2$) NOR $S_N2$ (backside attack blocked by cage)!',
        deriv: [
          'In $S_N1$, ion-pair shielding slightly favors inversion over retention (partial racemization, NOT exact 50:50).',
          'In $S_N2$, nucleophile attacks $180^\\circ$ opposite to leaving group via a pentavalent trigonal bipyramidal transition state.'
        ],
        trap: '$\\alpha$-haloketones ($\\text{R-CO-CH}_2\\text{-X}$) and benzyl/allyl halides react extraordinarily FAST in $S_N2$ due to transition-state conjugation, AND fast in $S_N1$ (benzyl/allyl) via resonance-stabilized carbocations!'
      },
      {
        id: 35,
        subject: 'Chemistry',
        chapter: 'Alcohols, Phenols & Ethers',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Reimer–Tiemann Reaction & Phenol Reactions',
        subtitle: 'Formylation of phenol using $\\text{CHCl}_3$ / aq. $\\text{NaOH}$ via dichlorocarbene intermediate',
        formula: '\\text{Ph-OH} \\xrightarrow{\\text{CHCl}_3,\\, \\text{NaOH},\\; 340\\text{ K}} \\xrightarrow{\\text{H}^+} \\text{Salicylaldehyde } (\\text{ortho major})',
        variables: ['Electrophile: neutral $: \\text{CCl}_2$ (singlet carbene, $6\\,e^-$)', 'If $\\text{CCl}_4 / \\text{NaOH}$ used $\\implies$ Salicylic acid'],
        diagram: 'phenol_ring',
        testedYears: '2024, 2022, 2020',
        difficulty: 'Medium',
        trick: 'Ortho-salicylaldehyde is major over para due to intramolecular H-bonding and chelation of $\\text{Na}^+$ between phenoxide $\\text{O}^-$ and the carbene! With $\\text{Br}_2 / \\text{H}_2\\text{O}$, phenol gives white ppt of 2,4,6-tribromophenol; with $\\text{Br}_2 / \\text{CS}_2$ at $273\\text{ K}$, it gives mono-bromo ($p$-major).',
        deriv: [
          '$\\text{CHCl}_3 + \\text{OH}^- \\rightleftharpoons \\text{CCl}_3^- + \\text{H}_2\\text{O} \\to :\\text{CCl}_2 + \\text{Cl}^-$.',
          'Phenoxide attacks electron-deficient $: \\text{CCl}_2$ at ortho position, followed by hydrolysis.'
        ],
        trap: 'If both ortho and para positions are occupied by methyl groups (e.g., 2,4,6-trimethylphenol or $p$-cresol), Reimer–Tiemann stops at a cyclohexadienone side-product containing a $-\\text{CHCl}_2$ group!'
      },
      {
        id: 36,
        subject: 'Chemistry',
        chapter: 'Amines',
        yieldLabel: 'High Yield (JEE Main & Advanced)',
        title: 'Hofmann Bromamide vs Gabriel Phthalimide Synthesis',
        subtitle: 'Preparation of pure $1^{\\circ}$ amines with one carbon step-down (Hofmann) or $S_N2$ (Gabriel)',
        formula: '\\text{R-CONH}_2 + \\text{Br}_2 + 4\\text{KOH} \\longrightarrow \\text{R-NH}_2 + \\text{K}_2\\text{CO}_3 + 2\\text{KBr} + 2\\text{H}_2\\text{O}',
        variables: ['Hofmann: 100% RETENTION at chiral $R$', 'RDS: $R$ migration via isocyanate ($\\text{R-N=C=O}$)', 'Gabriel: pure aliphatic $1^\\circ$ amines ONLY'],
        diagram: 'organic_mech',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'Mnemonic for Hofmann stoichiometry: **1-1-4** ($1$ amide, $1\\text{ Br}_2$, $4\\text{ KOH}$). Because $R$ migrates intramolecularly with its bonding pair, chiral stereocenters retain 100% configuration!',
        deriv: [
          'Gabriel uses Phthalimide + $\\text{KOH}$ $\\to$ Potassium phthalimide + $\\text{R-X}$ ($S_N2$) $\\to$ $N$-alkylphthalimide $\\xrightarrow{\\text{N}_2\\text{H}_4\\text{ or OH}^-}$ $\\text{R-NH}_2$.'
        ],
        trap: 'Gabriel Phthalimide synthesis CANNOT prepare aniline ($\\text{Ar-NH}_2$) because aryl halides ($\\text{Ar-X}$) do not undergo $S_N2$ nucleophilic substitution!'
      }
    ];

    // =========================================================================
    // 5. STATE MANAGEMENT & PERSISTENCE (localStorage)
    // =========================================================================
    const STORAGE_KEYS = {
      CARDS: 'momentum_custom_cards_v1',
      BOOKMARKS: 'momentum_bookmarks_v1',
      REVIEWED: 'momentum_reviewed_v1',
      STREAK: 'momentum_streak_v1',
      API_KEY: 'momentum_gemini_apikey_v1',
      THEME: 'momentum_theme_cfg_v1'
    };

    const TOTAL_BLUEPRINT_CARDS = 850;
    const DAILY_GOAL = 50;

    function loadJSON(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    }

    function saveJSON(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        console.warn('localStorage write failed:', e);
      }
    }

    function getTodayDateString() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function initStreakData() {
      const today = getTodayDateString();
      const saved = loadJSON(STORAGE_KEYS.STREAK, null);

      if (!saved) {
        const initial = { streakDays: 12, lastDate: today, dailyCount: 1 };
        saveJSON(STORAGE_KEYS.STREAK, initial);
        return initial;
      }

      if (saved.lastDate !== today) {
        const prev = new Date(saved.lastDate + 'T00:00:00');
        const curr = new Date(today + 'T00:00:00');
        const diffDays = Math.round((curr - prev) / 86400000);
        const updated = {
          streakDays: diffDays === 1 ? saved.streakDays + 1 : (diffDays === 0 ? saved.streakDays : 1),
          lastDate: today,
          dailyCount: 1
        };
        saveJSON(STORAGE_KEYS.STREAK, updated);
        return updated;
      }

      return saved;
    }

    const DEFAULT_THEME = {
  presetId: 'gruvbox-dark',
  bg: '#282828',
  card: '#32302F',
  accent: '#FE8019',
  text: '#EBDBB2',
  bgMode: 'globe',
  bgOpacity: 72
};

    };

    let themeConfig = { ...DEFAULT_THEME, ...loadJSON(STORAGE_KEYS.THEME, {}) };
    let customCards = loadJSON(STORAGE_KEYS.CARDS, []);
    let allCards = [...BASE_CARDS, ...customCards];
    let bookmarks = new Set(loadJSON(STORAGE_KEYS.BOOKMARKS, []));
    let reviewedIds = new Set(loadJSON(STORAGE_KEYS.REVIEWED, []));
    let streakData = initStreakData();

    let activeSubject = 'All';
    let showBookmarksOnly = false;
    let currentCard = null;
    let isFlipped = false;

    // =========================================================================
    // 6. KATEX SAFE RENDERING UTILITIES (HUMAN-READABLE MATH GUARANTEED)
    // =========================================================================
    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function renderDisplayMath(latex) {
      if (!latex) return '';
      if (typeof katex !== 'undefined') {
        try {
          return katex.renderToString(latex, {
            displayMode: true,
            throwOnError: false,
            strict: false
          });
        } catch (err) {
          console.warn('KaTeX display error:', err);
        }
      }
      return escapeHtml(latex);
    }

    function renderInlineMath(text) {
      if (!text) return '';
      if (typeof katex === 'undefined') return escapeHtml(text);

      const parts = String(text).split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g);
      return parts
        .map((part) => {
          if (part.startsWith('$$') && part.endsWith('$$')) {
            const latex = part.slice(2, -2);
            try {
              return katex.renderToString(latex, {
                displayMode: true,
                throwOnError: false,
                strict: false
              });
            } catch {
              return escapeHtml(part);
            }
          }
          if (part.startsWith('$') && part.endsWith('$')) {
            const latex = part.slice(1, -1);
            try {
              return katex.renderToString(latex, {
                displayMode: false,
                throwOnError: false,
                strict: false
              });
            } catch {
              return escapeHtml(part);
            }
          }
          return escapeHtml(part);
        })
        .join('');
    }

    // =========================================================================
    // 7. 3D ROTATING FORMULA GLOBE & PERSPECTIVE RIBBON ENGINE
    // =========================================================================
    let bgNodes = [];
    let bgAnimFrame = null;
    let bgAngle = Math.random() * Math.PI * 2; // Random starting rotation on every refresh!
    let bgScrollOffset = Math.random() * 100;

    function shuffleArray(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function buildBackdropCards() {
      const layer = document.getElementById('bg-scene-layer');
      const stage = document.getElementById('bg-stage');
      layer.innerHTML = '';
      bgNodes = [];

      if (bgAnimFrame) {
        cancelAnimationFrame(bgAnimFrame);
        bgAnimFrame = null;
      }

      if (themeConfig.bgMode === 'off') {
        stage.style.display = 'none';
        return;
      }

      stage.style.display = 'block';

      // Pick a freshly shuffled subset of formula cards on every page refresh / mode rebuild
      const count = themeConfig.bgMode === 'globe' ? 28 : 16;
      const sample = shuffleArray(allCards).slice(0, Math.min(count, allCards.length));

      // Fibonacci Sphere Lattice for Globe mode
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));

      sample.forEach((card, i) => {
        const el = document.createElement('div');
        el.className = `bg-mini-card ${themeConfig.bgMode === 'globe' ? 'globe-item' : 'ribbon-item'}`;

        // Take only the primary formula clause before \quad or \qquad so mini cards stay clean & readable
        const shortFormula = card.formula.split(/\\q?quad/)[0].trim();
        const tag = `${card.subject} • ${card.chapter}`;

        el.innerHTML = `
          <div class="bg-mini-tag">${escapeHtml(tag)}</div>
          <div class="bg-mini-formula">${renderDisplayMath(shortFormula)}</div>
        `;
        layer.appendChild(el);

        // Fibonacci sphere unit coordinates
        const y = 1 - (i / Math.max(1, sample.length - 1)) * 2;
        const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * i;

        bgNodes.push({
          el,
          ux: Math.cos(theta) * radiusAtY,
          uy: y,
          uz: Math.sin(theta) * radiusAtY,
          index: i,
          total: sample.length
        });
      });

      animateBackdrop();
    }

    function animateBackdrop() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (themeConfig.bgMode === 'globe') {
        const radius = Math.min(vw, vh) * 0.44;
        const tiltX = 0.24; // Subtle Earth-like axial tilt
        const cosTilt = Math.cos(tiltX);
        const sinTilt = Math.sin(tiltX);

        bgAngle += 0.0022;
        const cosA = Math.cos(bgAngle);
        const sinA = Math.sin(bgAngle);

        bgNodes.forEach((node) => {
          // Rotate around Y axis
          const x1 = node.ux * cosA - node.uz * sinA;
          const z1 = node.ux * sinA + node.uz * cosA;
          const y1 = node.uy;

          // Tilt around X axis
          const y2 = y1 * cosTilt - z1 * sinTilt;
          const z2 = y1 * sinTilt + z1 * cosTilt;

          const perspective = 950 / (950 - z2 * radius);
          const screenX = x1 * radius * perspective;
          const screenY = y2 * radius * perspective * 0.92;
          const scale = 0.62 + ((z2 + 1) * 0.28);

          // Front hemisphere crisper, back hemisphere faded
          const alpha = Math.max(0.08, Math.min(0.76, 0.12 + ((z2 + 1) * 0.34)));

          node.el.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          node.el.style.opacity = alpha.toFixed(3);
          node.el.style.zIndex = Math.round((z2 + 1) * 100);
        });
      } else if (themeConfig.bgMode === 'ribbon') {
        // 3D Perspective Tunnel / Ribbon inspired by Screenshot 3 (Melius)
        bgScrollOffset += 0.008;
        const n = bgNodes.length;
        const halfSpread = Math.min(vw * 0.46, 620);

        bgNodes.forEach((node, idx) => {
          // Normalized position t in [-1, 1] drifting gently left-to-right
          let raw = ((idx / n) + (bgScrollOffset * 0.02)) % 1;
          const t = raw * 2 - 1; // -1 (far left) -> 0 (center vanishing) -> +1 (far right)
          const absT = Math.abs(t);

          // Perspective curve: large near outer edges, converging inward toward center
          const sign = t < 0 ? -1 : 1;
          const x = sign * Math.pow(absT, 0.85) * halfSpread;
          const y = Math.sin(t * Math.PI * 1.1) * 18;
          const scale = 0.44 + Math.pow(absT, 1.15) * 0.86;
          const rotateY = -sign * (1 - absT * 0.45) * 26;
          const alpha = 0.16 + Math.pow(absT, 0.9) * 0.64;

          node.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
          node.el.style.opacity = alpha.toFixed(3);
          node.el.style.zIndex = Math.round(absT * 100);
        });
      }

      bgAnimFrame = requestAnimationFrame(animateBackdrop);
    }

    // =========================================================================
    // 8. DECK FILTERING & CARD RENDERING
    // =========================================================================
    function getFilteredDeck() {
      return allCards.filter((card) => {
        const subjectMatch = activeSubject === 'All' || card.subject === activeSubject;
        const bookmarkMatch = !showBookmarksOnly || bookmarks.has(card.id);
        return subjectMatch && bookmarkMatch;
      });
    }

    function pickRandomCard(excludeId = null) {
      const deck = getFilteredDeck();
      if (deck.length === 0) return null;
      if (deck.length === 1) return deck[0];

      const pool = excludeId !== null ? deck.filter((c) => c.id !== excludeId) : deck;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function renderStage() {
      const stageContainer = document.getElementById('stage-container');

      if (!currentCard) {
        let emptyEl = document.getElementById('empty-bookmarks-state');
        if (!emptyEl) {
          emptyEl = document.createElement('div');
          emptyEl.id = 'empty-bookmarks-state';
          emptyEl.className = 'empty-state';
          emptyEl.innerHTML = `
            <h3>No bookmarked cards yet</h3>
            <p>Tap the bookmark ribbon on any flashcard to save high-yield formulas or tricky exceptions here.</p>
            <button class="btn-action btn-primary" style="min-width: 190px;" onclick="toggleBookmarksFilter(false)">Return to All Cards</button>
          `;
          stageContainer.appendChild(emptyEl);
        }
        document.querySelector('.flashcard-scene').style.display = 'none';
        document.querySelector('.controls-area').style.display = 'none';
        emptyEl.style.display = 'block';
        updateCountersUI();
        return;
      }

      const emptyEl = document.getElementById('empty-bookmarks-state');
      if (emptyEl) emptyEl.style.display = 'none';
      document.querySelector('.flashcard-scene').style.display = 'block';
      document.querySelector('.controls-area').style.display = 'flex';

      if (!reviewedIds.has(currentCard.id)) {
        reviewedIds.add(currentCard.id);
        saveJSON(STORAGE_KEYS.REVIEWED, [...reviewedIds]);
      }

      isFlipped = false;
      const flashcardEl = document.getElementById('flashcard');
      flashcardEl.classList.remove('is-flipped');
      document.getElementById('btn-flip-text').textContent = 'Flip for Trick / Derivation';

      // Populate Front
      document.getElementById('front-taxonomy').textContent =
        `${currentCard.subject.toUpperCase()} • ${currentCard.chapter.toUpperCase()}`;
      document.getElementById('front-badge').textContent =
        `Card #${currentCard.id} • ${currentCard.yieldLabel || 'High Yield (JEE Main & Advanced)'}`;

      document.getElementById('front-title').innerHTML = renderInlineMath(currentCard.title);
      document.getElementById('front-subtitle').innerHTML = renderInlineMath(currentCard.subtitle);

      const formulaEl = document.getElementById('front-formula');
      formulaEl.innerHTML = renderDisplayMath(currentCard.formula);

      const varsEl = document.getElementById('front-variables');
      varsEl.innerHTML = (currentCard.variables || [])
        .map((v) => `<span class="var-item">${renderInlineMath(v)}</span>`)
        .join('');

      document.getElementById('front-diagram').innerHTML = getDiagramSVG(currentCard.diagram);
      document.getElementById('front-tested').textContent = `Tested in JEE: ${currentCard.testedYears}`;

      const diffClass = currentCard.difficulty.toLowerCase().includes('hard')
        ? 'hard'
        : currentCard.difficulty.toLowerCase().includes('easy')
        ? 'easy'
        : 'medium';
      document.getElementById('front-difficulty').innerHTML = `
        <span class="diff-dot ${diffClass}"></span>
        <span>Difficulty: ${escapeHtml(currentCard.difficulty)}</span>
      `;

      const cardBookmarkBtn = document.getElementById('card-bookmark-btn');
      const isSaved = bookmarks.has(currentCard.id);
      cardBookmarkBtn.classList.toggle('saved', isSaved);
      cardBookmarkBtn.querySelector('svg').setAttribute('fill', isSaved ? 'currentColor' : 'none');

      // Populate Back
      document.getElementById('back-taxonomy').textContent =
        `${currentCard.subject.toUpperCase()} • ${currentCard.chapter.toUpperCase()}`;
      document.getElementById('back-badge').textContent = `Card #${currentCard.id}`;
      document.getElementById('back-title').innerHTML = renderInlineMath(currentCard.title);

      document.getElementById('back-trick').innerHTML = renderInlineMath(currentCard.trick);

      const derivSteps = Array.isArray(currentCard.deriv) ? currentCard.deriv : [currentCard.deriv];
      document.getElementById('back-deriv').innerHTML = `
        <ul class="deriv-steps">
          ${derivSteps.map((step) => `<li>${renderInlineMath(step)}</li>`).join('')}
        </ul>
      `;

      document.getElementById('back-trap').innerHTML = renderInlineMath(currentCard.trap);
      document.getElementById('back-tested').textContent = `Tested in JEE: ${currentCard.testedYears}`;

      updateCountersUI();
    }

    function updateCountersUI() {
      const reviewedCount = reviewedIds.size;
      document.getElementById('nav-progress').innerHTML =
        `Progress: <strong>${reviewedCount} / ${TOTAL_BLUEPRINT_CARDS}</strong> cards`;

      document.getElementById('bookmark-count').textContent = bookmarks.size;
      document.getElementById('toggle-bookmarks').classList.toggle('active', showBookmarksOnly);

      const daily = Math.min(streakData.dailyCount, DAILY_GOAL);
      document.getElementById('daily-goal-text').textContent = `${streakData.dailyCount} / ${DAILY_GOAL} Cards`;
      document.getElementById('daily-goal-bar').style.width = `${Math.max(2, (daily / DAILY_GOAL) * 100)}%`;
      document.getElementById('streak-days-text').textContent = `${streakData.streakDays} days`;

      document.getElementById('stat-total-deck').textContent = allCards.length;
      document.getElementById('stat-reviewed').textContent = reviewedCount;
      document.getElementById('stat-bookmarked').textContent = bookmarks.size;
    }

    // =========================================================================
    // 9. INTERACTIONS: FLIP, NEXT, FILTER, THEME STUDIO & KEYBOARD
    // =========================================================================
    function flipCard() {
      if (!currentCard) return;
      isFlipped = !isFlipped;
      document.getElementById('flashcard').classList.toggle('is-flipped', isFlipped);
      document.getElementById('btn-flip-text').textContent = isFlipped
        ? 'Flip back to Formula'
        : 'Flip for Trick / Derivation';
    }

    function nextRandomCard() {
      const next = pickRandomCard(currentCard ? currentCard.id : null);
      currentCard = next;

      if (next) {
        streakData.dailyCount += 1;
        saveJSON(STORAGE_KEYS.STREAK, streakData);
      }
      renderStage();
    }

    function setSubjectFilter(subject) {
      activeSubject = subject;
      document.querySelectorAll('.subject-tab').forEach((tab) => {
        tab.classList.toggle('active', tab.dataset.subject === subject);
      });
      currentCard = pickRandomCard();
      renderStage();
    }

    function toggleBookmarksFilter(forceState = null) {
      showBookmarksOnly = forceState !== null ? forceState : !showBookmarksOnly;
      currentCard = pickRandomCard();
      renderStage();
    }

    function toggleCurrentBookmark(e) {
      if (e) e.stopPropagation();
      if (!currentCard) return;
      if (bookmarks.has(currentCard.id)) {
        bookmarks.delete(currentCard.id);
      } else {
        bookmarks.add(currentCard.id);
      }
      saveJSON(STORAGE_KEYS.BOOKMARKS, [...bookmarks]);

      if (showBookmarksOnly && !bookmarks.has(currentCard.id)) {
        currentCard = pickRandomCard();
        renderStage();
      } else {
        const isSaved = bookmarks.has(currentCard.id);
        const btn = document.getElementById('card-bookmark-btn');
        btn.classList.toggle('saved', isSaved);
        btn.querySelector('svg').setAttribute('fill', isSaved ? 'currentColor' : 'none');
        updateCountersUI();
      }
    }

    function setBgMode(mode) {
      themeConfig.bgMode = mode;
      saveJSON(STORAGE_KEYS.THEME, themeConfig);
      syncThemeControlsUI();
      buildBackdropCards();
    }

    function syncThemeControlsUI() {
      // Bottom-right dock buttons
      document.querySelectorAll('.dock-btn[data-bgmode]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.bgmode === themeConfig.bgMode);
      });

      // Modal inputs
      document.getElementById('pick-bg').value = themeConfig.bg;
      document.getElementById('pick-card').value = themeConfig.card;
      document.getElementById('pick-accent').value = themeConfig.accent;
      document.getElementById('pick-text').value = themeConfig.text;
      document.getElementById('bg-mode-select').value = themeConfig.bgMode;
      document.getElementById('bg-opacity-range').value = themeConfig.bgOpacity;
      document.getElementById('bg-opacity-val').textContent = `${themeConfig.bgOpacity}%`;

      document.querySelectorAll('.preset-chip').forEach((chip) => {
        chip.classList.toggle('active', chip.dataset.preset === themeConfig.presetId);
      });
    }

    function initThemeStudio() {
      const grid = document.getElementById('preset-grid');
      grid.innerHTML = THEME_PRESETS.map((p) => `
        <button type="button" class="preset-chip" data-preset="${p.id}">
          <span class="preset-swatch" style="background: linear-gradient(135deg, ${p.bg} 50%, ${p.accent} 50%);"></span>
          <span>${p.name}</span>
        </button>
      `).join('');

      grid.querySelectorAll('.preset-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          const preset = THEME_PRESETS.find((p) => p.id === chip.dataset.preset);
          if (!preset) return;
          themeConfig = {
            ...themeConfig,
            presetId: preset.id,
            bg: preset.bg,
            card: preset.card,
            accent: preset.accent,
            text: preset.text
          };
          saveJSON(STORAGE_KEYS.THEME, themeConfig);
          applyThemeConfig(themeConfig);
          syncThemeControlsUI();
        });
      });

      const bindPicker = (id, key) => {
        document.getElementById(id).addEventListener('input', (e) => {
          themeConfig[key] = e.target.value;
          themeConfig.presetId = 'custom';
          saveJSON(STORAGE_KEYS.THEME, themeConfig);
          applyThemeConfig(themeConfig);
          syncThemeControlsUI();
        });
      };

      bindPicker('pick-bg', 'bg');
      bindPicker('pick-card', 'card');
      bindPicker('pick-accent', 'accent');
      bindPicker('pick-text', 'text');

      document.getElementById('bg-mode-select').addEventListener('change', (e) => {
        setBgMode(e.target.value);
      });

      document.getElementById('bg-opacity-range').addEventListener('input', (e) => {
        themeConfig.bgOpacity = Number(e.target.value);
        saveJSON(STORAGE_KEYS.THEME, themeConfig);
        applyThemeConfig(themeConfig);
        syncThemeControlsUI();
      });

      document.getElementById('theme-reset-btn').addEventListener('click', () => {
        themeConfig = { ...DEFAULT_THEME };
        saveJSON(STORAGE_KEYS.THEME, themeConfig);
        applyThemeConfig(themeConfig);
        syncThemeControlsUI();
        buildBackdropCards();
      });
    }

    // Event Listeners
    document.querySelectorAll('.subject-tab').forEach((tab) => {
      tab.addEventListener('click', () => setSubjectFilter(tab.dataset.subject));
    });

    document.querySelectorAll('.dock-btn[data-bgmode]').forEach((btn) => {
      btn.addEventListener('click', () => setBgMode(btn.dataset.bgmode));
    });

    document.getElementById('flashcard').addEventListener('click', (e) => {
      if (e.target.closest('#card-bookmark-btn')) return;
      flipCard();
    });

    document.getElementById('card-bookmark-btn').addEventListener('click', toggleCurrentBookmark);
    document.getElementById('btn-flip').addEventListener('click', (e) => {
      e.currentTarget.blur();
      flipCard();
    });
    document.getElementById('btn-next').addEventListener('click', (e) => {
      e.currentTarget.blur();
      nextRandomCard();
    });
    document.getElementById('toggle-bookmarks').addEventListener('click', () => toggleBookmarksFilter());

    // Keyboard Shortcuts: [Space] to Flip • [Right Arrow] for Next
    document.addEventListener('keydown', (e) => {
      const anyModalOpen = document.querySelector('.modal-backdrop.open');
      if (anyModalOpen) {
        if (e.key === 'Escape') anyModalOpen.classList.remove('open');
        return;
      }

      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.code === 'Space') {
        e.preventDefault();
        flipCard();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        nextRandomCard();
      }
    });

    // =========================================================================
    // 10. MODALS & GEMINI API INTEGRATION
    // =========================================================================
    function openModal(id) {
      document.getElementById(id).classList.add('open');
    }
    function closeModal(id) {
      document.getElementById(id).classList.remove('open');
    }

    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.close));
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('open');
      });
    });

    document.getElementById('open-theme-modal').addEventListener('click', () => {
      syncThemeControlsUI();
      openModal('theme-modal');
    });

    document.getElementById('dock-open-theme').addEventListener('click', () => {
      syncThemeControlsUI();
      openModal('theme-modal');
    });

    document.getElementById('open-ai-modal').addEventListener('click', () => {
      const savedKey = localStorage.getItem(STORAGE_KEYS.API_KEY) || '';
      document.getElementById('ai-apikey').value = savedKey;
      document.getElementById('ai-status').className = 'status-msg';
      openModal('ai-modal');
    });

    document.getElementById('open-profile-modal').addEventListener('click', () => {
      updateCountersUI();
      openModal('profile-modal');
    });

    document.getElementById('reset-progress-btn').addEventListener('click', () => {
      reviewedIds = new Set(currentCard ? [currentCard.id] : []);
      saveJSON(STORAGE_KEYS.REVIEWED, [...reviewedIds]);
      streakData.dailyCount = 1;
      saveJSON(STORAGE_KEYS.STREAK, streakData);
      updateCountersUI();
      closeModal('profile-modal');
    });

    function addGeneratedCards(newCards) {
      let maxId = allCards.reduce((m, c) => Math.max(m, c.id), 0);
      const formatted = newCards.map((c) => {
        maxId += 1;
        return {
          id: maxId,
          subject: c.subject || 'Physics',
          chapter: c.chapter || 'General',
          yieldLabel: c.yieldLabel || 'AI Generated • High Yield',
          title: c.title,
          subtitle: c.subtitle,
          formula: c.formula,
          variables: Array.isArray(c.variables) ? c.variables : [],
          diagram: c.diagram || 'definite_integral',
          testedYears: c.testedYears || '2024, 2022',
          difficulty: c.difficulty || 'Medium-Hard',
          trick: c.trick,
          deriv: Array.isArray(c.deriv) ? c.deriv : [c.deriv],
          trap: c.trap
        };
      });

      customCards = [...customCards, ...formatted];
      allCards = [...BASE_CARDS, ...customCards];
      saveJSON(STORAGE_KEYS.CARDS, customCards);

      activeSubject = formatted[0].subject;
      document.querySelectorAll('.subject-tab').forEach((tab) => {
        tab.classList.toggle('active', tab.dataset.subject === activeSubject);
      });
      showBookmarksOnly = false;
      currentCard = formatted[0];
      renderStage();
      buildBackdropCards();
    }

    document.getElementById('ai-demo-btn').addEventListener('click', () => {
      const subject = document.getElementById('ai-subject').value;
      const chapter = document.getElementById('ai-chapter').value.trim() || 'High-Yield Supplement';

      const samplePacks = {
        Physics: [
          {
            subject: 'Physics',
            chapter,
            title: 'Mayer’s Relation & Effective Gamma of Gas Mixture',
            subtitle: 'Molar specific heats of a non-reacting ideal gas mixture ($n_1, n_2$ moles)',
            formula: 'C_{V,\\text{mix}} = \\frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}, \\qquad \\frac{n_1 + n_2}{\\gamma_{\\text{mix}} - 1} = \\frac{n_1}{\\gamma_1 - 1} + \\frac{n_2}{\\gamma_2 - 1}',
            variables: ['$C_P - C_V = R$', '$C_V = \\frac{f}{2}R$', '$\\gamma = 1 + \\frac{2}{f}$'],
            diagram: 'thermo_pv',
            testedYears: '2024, 2023, 2021',
            difficulty: 'Medium',
            trick: 'Never average $\\gamma$ directly! Always use $\\frac{n_1+n_2}{\\gamma_{\\text{mix}}-1} = \\frac{n_1}{\\gamma_1-1} + \\frac{n_2}{\\gamma_2-1}$ because internal energy $U$ is additive.',
            deriv: [
              'Total internal energy $U = n_1 C_{V1}T + n_2 C_{V2}T = (n_1+n_2)C_{V,\\text{mix}}T$.',
              'Substitute $C_V = \\frac{R}{\\gamma - 1}$ to get the mixture $\\gamma$ equation.'
            ],
            trap: 'At very high temperatures, vibrational degrees of freedom activate ($+R$ per vibrational mode to $C_V$), lowering $\\gamma$.'
          }
        ],
        Mathematics: [
          {
            subject: 'Mathematics',
            chapter,
            title: 'Wallis’s Reduction Formula for Definite Integrals',
            subtitle: 'Rapid evaluation of $\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx$ for integer powers $m, n$',
            formula: '\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx = \\frac{[(m-1)(m-3)\\cdots][(n-1)(n-3)\\cdots]}{(m+n)(m+n-2)\\cdots} \\cdot K',
            variables: ['$K = \\frac{\\pi}{2}$ if BOTH $m, n$ are even', '$K = 1$ otherwise'],
            diagram: 'definite_integral',
            testedYears: '2024, 2022, 2020',
            difficulty: 'Easy-Medium',
            trick: 'Evaluates huge trig integrals in 5 seconds! Just remember the extra factor $\\frac{\\pi}{2}$ ONLY appears when both $m$ and $n$ are even integers.',
            deriv: [
              'Using Beta–Gamma relation: $\\frac{1}{2} B\\left(\\frac{m+1}{2}, \\frac{n+1}{2}\\right) = \\frac{\\Gamma(\\frac{m+1}{2})\\Gamma(\\frac{n+1}{2})}{2\\Gamma(\\frac{m+n+2}{2})}$.'
            ],
            trap: 'Limits MUST be $0$ to $\\pi/2$! If limits are $0$ to $\\pi$ or $0$ to $2\\pi$, first fold limits using symmetry and parity.'
          }
        ],
        Chemistry: [
          {
            subject: 'Chemistry',
            chapter,
            title: 'Ellingham Diagram & Carbon/CO Reduction Slope',
            subtitle: 'Free energy vs temperature criteria for metallurgical reduction of metal oxides',
            formula: '\\Delta G^{\\circ} = \\Delta H^{\\circ} - T\\Delta S^{\\circ}, \\qquad \\text{Slope} = -\\Delta S^{\\circ}',
            variables: ['$\\text{C} + \\frac{1}{2}\\text{O}_2 \\to \\text{CO}$: slope $< 0$', '$2\\text{CO} + \\text{O}_2 \\to 2\\text{CO}_2$: slope $> 0$'],
            diagram: 'thermo_pv',
            testedYears: '2024, 2021, 2019',
            difficulty: 'Medium',
            trick: 'Any metal/reducing agent whose Ellingham line lies BELOW a metal oxide line can reduce that oxide! Because $\\text{C} \\to \\text{CO}$ slopes DOWNWARD, carbon can reduce almost ANY oxide at sufficiently high $T$.',
            deriv: [
              'For $2\\text{M} + \\text{O}_2 \\to 2\\text{MO}$, gas moles decrease ($\\Delta n_g = -1$), so $\\Delta S^{\\circ} < 0$ and slope ($-\\Delta S^{\\circ}$) is positive.',
              'At phase change (melting/boiling of metal), $\\Delta S^{\\circ}$ becomes more negative so slope increases sharply upward.'
            ],
            trap: 'Below $983\\text{ K}$, $\\text{CO}$ is a BETTER reducing agent than $\\text{C}$ for $\\text{Fe}_2\\text{O}_3$; above $983\\text{ K}$, $\\text{C}$ ($\\to \\text{CO}$) becomes stronger!'
          }
        ]
      };

      addGeneratedCards(samplePacks[subject]);
      closeModal('ai-modal');
    });

    document.getElementById('ai-generate-btn').addEventListener('click', async () => {
      const subject = document.getElementById('ai-subject').value;
      const chapter = document.getElementById('ai-chapter').value.trim();
      const apiKey = document.getElementById('ai-apikey').value.trim();
      const statusEl = document.getElementById('ai-status');
      const genBtn = document.getElementById('ai-generate-btn');

      if (!chapter) {
        statusEl.textContent = 'Please enter a JEE chapter or topic name.';
        statusEl.className = 'status-msg error';
        return;
      }

      if (!apiKey) {
        statusEl.textContent = 'Enter a Gemini API key above, or click "Load Instant Sample Pack" to preview.';
        statusEl.className = 'status-msg error';
        return;
      }

      localStorage.setItem(STORAGE_KEYS.API_KEY, apiKey);
      genBtn.disabled = true;
      genBtn.textContent = 'Synthesizing...';
      statusEl.className = 'status-msg';

      const prompt = `Generate 3 authentic, high-yield JEE Main & Advanced revision flashcards for Subject: "${subject}", Chapter: "${chapter}".
Return ONLY a valid JSON array of 3 objects. Each object must have these exact keys:
- "subject": "${subject}"
- "chapter": "${chapter}"
- "yieldLabel": string (e.g. "High Yield (JEE Main & Advanced)")
- "title": string (concise editorial title)
- "subtitle": string (conditions/reagent/axis, wrap any math in $...$)
- "formula": string (pure KaTeX-compatible LaTeX expression without surrounding $ signs)
- "variables": array of 2-3 short strings explaining variables (wrap inline math in $...$)
- "diagram": one of ["rolling_incline","sphere_moi","orbit_gravity","charged_sphere","gauss_cavity","capacitor_dielectric","magnetic_loop","rotating_rod","lcr_resonance","optics_lens","ydse_slab","bohr_modern","definite_integral","two_parabolas","parabola_chord","hyperbola_asym","line_reflection","skew_lines","complex_rotation","chem_kinetics","cfse_splitting","organic_mech","phenol_ring","thermo_pv"]
- "testedYears": string (e.g. "2024, 2022, 2020")
- "difficulty": "Medium" or "Medium-Hard" or "Hard"
- "trick": string (10-second JEE shortcut or key exception, inline math wrapped in $...$)
- "deriv": array of 2 concise strings showing derivation or mechanism steps (inline math in $...$)
- "trap": string (common JEE exam trap, inline math in $...$)`;

      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                responseMimeType: 'application/json',
                temperature: 0.4
              }
            })
          }
        );

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData?.error?.message || `HTTP ${res.status}`);
        }

        const data = await res.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawText) throw new Error('Empty response from Gemini.');

        const parsed = JSON.parse(rawText);
        if (!Array.isArray(parsed) || parsed.length === 0) {
          throw new Error('Unexpected JSON structure returned.');
        }

        addGeneratedCards(parsed);
        closeModal('ai-modal');
      } catch (err) {
        statusEl.textContent = `Generation failed: ${err.message}`;
        statusEl.className = 'status-msg error';
      } finally {
        genBtn.disabled = false;
        genBtn.textContent = 'Generate 3 Cards';
      }
    });

    // =========================================================================
    // 11. BOOTSTRAP APP
    // =========================================================================
    window.addEventListener('DOMContentLoaded', () => {
      // Fresh Claude-style study line on every refresh
      const mantra = STUDY_MANTRAS[Math.floor(Math.random() * STUDY_MANTRAS.length)];
      document.getElementById('daily-mantra').textContent = `“${mantra}”`;

      applyThemeConfig(themeConfig);
      initThemeStudio();
      syncThemeControlsUI();

      const boot = () => {
        if (typeof katex === 'undefined') {
          setTimeout(boot, 40);
          return;
        }
        currentCard = pickRandomCard();
        renderStage();
        buildBackdropCards();
      };
      boot();
    });
  </script>
    </script>

  <!-- Floating GitHub Corner Button -->
  <a
    href="https://github.com/prathampspspspps/Momentum-1"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="View source on GitHub"
    class="github-corner-link"
  >
    <svg height="20" width="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
    </svg>
  </a>
</body>
</html>

</body>
</html>
```
