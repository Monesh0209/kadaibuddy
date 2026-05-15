import { useState, useEffect, useRef, createContext, useContext } from "react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const style = `
  @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800&family=Noto+Sans+Tamil:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --green-900: #1B5E20;
    --green-700: #2E7D32;
    --green-500: #4CAF50;
    --green-100: #E8F5E9;
    --orange: #FF6D00;
    --orange-light: #FFF3E0;
    --red: #C62828;
    --red-light: #FFEBEE;
    --yellow: #F9A825;
    --surface: #FFFFFF;
    --bg: #F0F4F0;
    --text: #1A2E1A;
    --text-2: #4A6045;
    --text-3: #7A9075;
    --border: #D0E4D0;
    --shadow-sm: 0 2px 8px rgba(30,80,30,0.08);
    --shadow-md: 0 4px 20px rgba(30,80,30,0.12);
    --shadow-lg: 0 8px 40px rgba(30,80,30,0.18);
    --r-sm: 10px;
    --r-md: 16px;
    --r-lg: 24px;
    --r-xl: 32px;
    --font-head: 'Baloo 2', cursive;
    --font-body: 'DM Sans', sans-serif;
  }

  body {
    font-family: var(--font-body);
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  /* MAIN APP SHELL */
  .app-shell {
    max-width: 430px;
    margin: 0 auto;
    min-height: 100vh;
    position: relative;
    background: var(--bg);
    overflow-x: hidden;
  }

  /* TOP NAV */
  .top-nav {
    background: var(--green-700);
    padding: 14px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: 0 2px 12px rgba(0,0,0,0.2);
  }
  .logo {
    font-family: var(--font-head);
    font-size: 22px;
    font-weight: 800;
    color: #fff;
    letter-spacing: -0.5px;
  }
  .logo span { color: #FFCC02; }
  .nav-right { display: flex; align-items: center; gap: 12px; }
  .lang-btn {
    background: rgba(255,255,255,0.18);
    border: none;
    color: #fff;
    padding: 5px 10px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    font-family: var(--font-body);
    letter-spacing: 0.5px;
    transition: background 0.2s;
  }
  .lang-btn:hover { background: rgba(255,255,255,0.28); }
  .notif-btn {
    background: none;
    border: none;
    color: #fff;
    cursor: pointer;
    position: relative;
    font-size: 20px;
    padding: 2px;
    line-height: 1;
  }
  .notif-dot {
    position: absolute;
    top: 0; right: 0;
    width: 8px; height: 8px;
    background: #FFCC02;
    border-radius: 50%;
    border: 1.5px solid var(--green-700);
  }

  /* PAGE CONTENT */
  .page { padding: 0 0 90px; animation: fadeIn 0.3s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

  /* HERO SECTION */
  .hero {
    background: linear-gradient(160deg, var(--green-700) 0%, var(--green-900) 100%);
    padding: 24px 20px 32px;
    position: relative;
    overflow: hidden;
  }
  .hero::before {
    content: '';
    position: absolute;
    top: -30px; right: -40px;
    width: 180px; height: 180px;
    background: rgba(255,255,255,0.05);
    border-radius: 50%;
  }
  .hero::after {
    content: '';
    position: absolute;
    bottom: -20px; left: -30px;
    width: 120px; height: 120px;
    background: rgba(255,255,255,0.04);
    border-radius: 50%;
  }
  .hero-greeting {
    color: rgba(255,255,255,0.75);
    font-size: 13px;
    font-weight: 500;
    margin-bottom: 2px;
    letter-spacing: 0.3px;
  }
  .hero-title {
    font-family: var(--font-head);
    color: #fff;
    font-size: 24px;
    font-weight: 800;
    margin-bottom: 16px;
  }
  .hero-title span { color: #FFCC02; }

  /* SEARCH BAR */
  .search-wrap {
    background: #fff;
    border-radius: var(--r-md);
    display: flex;
    align-items: center;
    padding: 4px 4px 4px 16px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    position: relative;
  }
  .search-input {
    flex: 1;
    border: none;
    outline: none;
    font-size: 15px;
    font-family: var(--font-body);
    color: var(--text);
    background: none;
    padding: 8px 0;
  }
  .search-input::placeholder { color: var(--text-3); }
  .voice-btn {
    background: var(--green-100);
    border: none;
    width: 40px; height: 40px;
    border-radius: 10px;
    cursor: pointer;
    font-size: 18px;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.2s;
    margin-right: 4px;
  }
  .voice-btn:hover { background: var(--green-500); }
  .voice-btn.listening { background: var(--red); animation: pulse 0.8s infinite; }
  @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.08); } }
  .search-btn {
    background: var(--green-700);
    border: none;
    color: #fff;
    padding: 8px 20px;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    font-family: var(--font-body);
    height: 40px;
    transition: background 0.2s;
  }
  .search-btn:hover { background: var(--green-900); }

  /* EMERGENCY BUTTON */
  .emergency-btn {
    background: linear-gradient(135deg, #C62828, #E53935);
    border: none;
    color: #fff;
    padding: 10px 20px;
    border-radius: var(--r-sm);
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    font-family: var(--font-body);
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
    margin-top: 12px;
    letter-spacing: 0.3px;
    box-shadow: 0 4px 12px rgba(198,40,40,0.35);
    transition: transform 0.2s, box-shadow 0.2s;
    position: relative;
    z-index: 1;
  }
  .emergency-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 16px rgba(198,40,40,0.45); }

  /* SECTIONS */
  .section { padding: 20px 16px 0; }
  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
  }
  .section-title {
    font-family: var(--font-head);
    font-size: 17px;
    font-weight: 700;
    color: var(--text);
  }
  .see-all {
    font-size: 12px;
    color: var(--green-700);
    font-weight: 600;
    cursor: pointer;
    border: none;
    background: none;
    font-family: var(--font-body);
  }

  /* CATEGORY PILLS */
  .categories {
    display: flex;
    gap: 10px;
    overflow-x: auto;
    padding: 0 0 4px;
    scrollbar-width: none;
  }
  .categories::-webkit-scrollbar { display: none; }
  .cat-pill {
    background: var(--surface);
    border: 1.5px solid var(--border);
    border-radius: 50px;
    padding: 8px 16px;
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-2);
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.2s;
    flex-shrink: 0;
  }
  .cat-pill:hover, .cat-pill.active {
    background: var(--green-700);
    border-color: var(--green-700);
    color: #fff;
    box-shadow: var(--shadow-sm);
  }
  .cat-pill span { font-size: 16px; }

  /* KADAI MELA BANNER */
  .mela-banner {
    background: linear-gradient(135deg, #E65100 0%, #FF6D00 50%, #FF8F00 100%);
    border-radius: var(--r-md);
    padding: 16px 18px;
    position: relative;
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.2s;
  }
  .mela-banner:hover { transform: translateY(-2px); }
  .mela-banner::before {
    content: '🎪';
    position: absolute;
    right: -10px; top: -10px;
    font-size: 70px;
    opacity: 0.15;
  }
  .mela-tag {
    background: rgba(255,255,255,0.25);
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.5px;
    padding: 3px 10px;
    border-radius: 20px;
    display: inline-block;
    margin-bottom: 6px;
    text-transform: uppercase;
  }
  .mela-title {
    font-family: var(--font-head);
    color: #fff;
    font-size: 20px;
    font-weight: 800;
  }
  .mela-subtitle {
    color: rgba(255,255,255,0.85);
    font-size: 12px;
    margin-top: 4px;
  }
  .mela-countdown {
    display: flex;
    gap: 8px;
    margin-top: 10px;
  }
  .countdown-box {
    background: rgba(0,0,0,0.2);
    border-radius: 8px;
    padding: 4px 10px;
    text-align: center;
    min-width: 44px;
  }
  .countdown-num { color: #fff; font-size: 18px; font-weight: 800; line-height: 1; font-family: var(--font-head); }
  .countdown-lbl { color: rgba(255,255,255,0.7); font-size: 9px; text-transform: uppercase; letter-spacing: 0.5px; }

  /* SHOP CARDS */
  .shops-grid { display: flex; flex-direction: column; gap: 12px; }
  .shop-card {
    background: var(--surface);
    border-radius: var(--r-md);
    overflow: hidden;
    box-shadow: var(--shadow-sm);
    cursor: pointer;
    transition: all 0.2s;
    border: 1.5px solid transparent;
  }
  .shop-card:hover {
    box-shadow: var(--shadow-md);
    border-color: var(--green-100);
    transform: translateY(-1px);
  }
  .shop-card-header {
    background: linear-gradient(135deg, var(--green-100) 0%, #fff 100%);
    padding: 14px 16px 10px;
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }
  .shop-avatar {
    width: 52px; height: 52px;
    background: var(--green-700);
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    flex-shrink: 0;
    box-shadow: 0 2px 8px rgba(46,125,50,0.3);
  }
  .shop-info { flex: 1; min-width: 0; }
  .shop-name {
    font-family: var(--font-head);
    font-size: 16px;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .shop-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .shop-area { font-size: 12px; color: var(--text-3); }
  .rating-chip {
    background: var(--yellow);
    color: var(--text);
    font-size: 11px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 20px;
    display: flex;
    align-items: center;
    gap: 3px;
  }
  .open-chip {
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 20px;
  }
  .open-chip.open { background: #E8F5E9; color: var(--green-700); }
  .open-chip.closed { background: var(--red-light); color: var(--red); }
  .shop-card-body {
    padding: 10px 16px 14px;
    border-top: 1px solid var(--border);
  }
  .shop-card-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }
  .distance-badge {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    color: var(--text-2);
    font-weight: 500;
  }
  .kadai-score {
    background: var(--green-100);
    color: var(--green-700);
    font-size: 11px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 20px;
    letter-spacing: 0.3px;
  }
  .products-preview {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }
  .prod-chip {
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 4px 10px;
    font-size: 11px;
    color: var(--text-2);
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .stock-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    flex-shrink: 0;
    animation: stockPulse 2s infinite;
  }
  @keyframes stockPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
  .stock-dot.instock { background: var(--green-500); }
  .stock-dot.lowstock { background: var(--yellow); }
  .stock-dot.outofstock { background: var(--red); animation: none; opacity: 0.5; }
  .view-shop-btn {
    background: var(--green-700);
    color: #fff;
    border: none;
    width: 100%;
    padding: 10px;
    border-radius: var(--r-sm);
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    font-family: var(--font-body);
    margin-top: 10px;
    transition: background 0.2s;
    letter-spacing: 0.3px;
  }
  .view-shop-btn:hover { background: var(--green-900); }

  /* SEARCH PAGE */
  .search-page-bar {
    background: var(--green-700);
    padding: 12px 16px;
    display: flex;
    gap: 10px;
    align-items: center;
  }
  .back-btn {
    background: rgba(255,255,255,0.18);
    border: none;
    color: #fff;
    width: 36px; height: 36px;
    border-radius: 10px;
    font-size: 18px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
    transition: background 0.2s;
  }
  .back-btn:hover { background: rgba(255,255,255,0.3); }
  .search-page-input {
    flex: 1;
    background: rgba(255,255,255,0.15);
    border: 1.5px solid rgba(255,255,255,0.3);
    border-radius: 10px;
    padding: 8px 14px;
    color: #fff;
    font-size: 15px;
    font-family: var(--font-body);
    outline: none;
  }
  .search-page-input::placeholder { color: rgba(255,255,255,0.6); }

  /* FILTER TABS */
  .filter-tabs {
    display: flex;
    gap: 8px;
    padding: 12px 16px;
    overflow-x: auto;
    scrollbar-width: none;
    background: #fff;
    border-bottom: 1px solid var(--border);
  }
  .filter-tabs::-webkit-scrollbar { display: none; }
  .filter-tab {
    padding: 6px 14px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    border: 1.5px solid var(--border);
    background: none;
    color: var(--text-2);
    white-space: nowrap;
    font-family: var(--font-body);
    transition: all 0.2s;
  }
  .filter-tab.active {
    background: var(--green-700);
    border-color: var(--green-700);
    color: #fff;
  }
  .distance-tabs {
    display: flex;
    gap: 8px;
    padding: 8px 16px 12px;
    background: #fff;
  }
  .dist-tab {
    flex: 1;
    padding: 8px;
    border-radius: 10px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    border: 1.5px solid var(--border);
    background: none;
    color: var(--text-2);
    font-family: var(--font-body);
    transition: all 0.2s;
    text-align: center;
  }
  .dist-tab.active {
    background: var(--green-100);
    border-color: var(--green-700);
    color: var(--green-700);
  }

  /* RESULT CARDS */
  .result-item {
    background: var(--surface);
    border-radius: var(--r-md);
    margin: 0 16px 12px;
    overflow: hidden;
    box-shadow: var(--shadow-sm);
    cursor: pointer;
    transition: all 0.2s;
    border: 1.5px solid transparent;
  }
  .result-item:hover {
    box-shadow: var(--shadow-md);
    border-color: var(--green-100);
    transform: translateY(-1px);
  }
  .result-header {
    padding: 14px 16px 10px;
    display: flex;
    gap: 12px;
    align-items: flex-start;
  }
  .result-shop-icon {
    width: 44px; height: 44px;
    background: var(--green-700);
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
    flex-shrink: 0;
  }
  .result-main { flex: 1; min-width: 0; }
  .result-shop-name {
    font-weight: 700;
    font-size: 15px;
    color: var(--text);
    margin-bottom: 2px;
    font-family: var(--font-head);
  }
  .result-shop-sub { font-size: 12px; color: var(--text-3); }
  .result-price-col { text-align: right; }
  .result-price {
    font-size: 18px;
    font-weight: 800;
    color: var(--green-700);
    font-family: var(--font-head);
  }
  .result-mrp {
    font-size: 11px;
    color: var(--text-3);
    text-decoration: line-through;
  }
  .result-footer {
    padding: 8px 16px 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 1px solid var(--border);
    gap: 8px;
  }
  .result-tags { display: flex; gap: 6px; flex-wrap: wrap; }
  .stock-badge {
    font-size: 10px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 20px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  .stock-badge.instock { background: #E8F5E9; color: var(--green-700); }
  .stock-badge.lowstock { background: #FFF8E1; color: #F57F17; }
  .stock-badge.outofstock { background: var(--red-light); color: var(--red); }
  .add-btn {
    background: var(--green-700);
    color: #fff;
    border: none;
    padding: 7px 16px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    font-family: var(--font-body);
    transition: background 0.2s;
    flex-shrink: 0;
  }
  .add-btn:hover { background: var(--green-900); }
  .add-btn.added { background: var(--green-500); }

  /* SHOP PROFILE */
  .shop-profile-hero {
    background: linear-gradient(160deg, var(--green-700) 0%, var(--green-900) 100%);
    padding: 20px 16px 24px;
  }
  .shop-profile-top {
    display: flex;
    gap: 14px;
    align-items: flex-start;
  }
  .shop-profile-avatar {
    width: 64px; height: 64px;
    background: rgba(255,255,255,0.2);
    border-radius: 18px;
    display: flex; align-items: center; justify-content: center;
    font-size: 30px;
    flex-shrink: 0;
  }
  .shop-profile-info { flex: 1; }
  .shop-profile-name {
    font-family: var(--font-head);
    font-size: 20px;
    font-weight: 800;
    color: #fff;
    margin-bottom: 4px;
  }
  .verified-chip {
    background: rgba(255,204,0,0.25);
    color: #FFCC02;
    font-size: 11px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 20px;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    margin-bottom: 6px;
  }
  .shop-profile-sub {
    color: rgba(255,255,255,0.75);
    font-size: 12px;
  }
  .shop-actions {
    display: flex;
    gap: 8px;
    margin-top: 14px;
  }
  .shop-action-btn {
    flex: 1;
    background: rgba(255,255,255,0.15);
    border: 1.5px solid rgba(255,255,255,0.25);
    color: #fff;
    padding: 8px 4px;
    border-radius: 10px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    font-family: var(--font-body);
    text-align: center;
    transition: background 0.2s;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
  }
  .shop-action-btn:hover { background: rgba(255,255,255,0.25); }
  .shop-action-icon { font-size: 18px; }
  .shop-tabs {
    display: flex;
    background: #fff;
    border-bottom: 1px solid var(--border);
  }
  .shop-tab {
    flex: 1;
    padding: 12px;
    border: none;
    background: none;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-3);
    cursor: pointer;
    font-family: var(--font-body);
    border-bottom: 2.5px solid transparent;
    transition: all 0.2s;
  }
  .shop-tab.active {
    color: var(--green-700);
    border-bottom-color: var(--green-700);
  }
  .product-row {
    background: var(--surface);
    margin: 0 16px 10px;
    border-radius: var(--r-sm);
    padding: 12px 14px;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow: var(--shadow-sm);
    transition: all 0.2s;
  }
  .product-row:hover { box-shadow: var(--shadow-md); }
  .product-emoji { font-size: 24px; width: 36px; text-align: center; flex-shrink: 0; }
  .product-info { flex: 1; min-width: 0; }
  .product-name { font-weight: 600; font-size: 14px; color: var(--text); margin-bottom: 2px; }
  .product-unit { font-size: 11px; color: var(--text-3); }
  .product-right { text-align: right; }
  .product-price { font-size: 16px; font-weight: 800; color: var(--green-700); font-family: var(--font-head); }

  /* BOTTOM NAV */
  .bottom-nav {
    position: fixed;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: 430px;
    background: #fff;
    border-top: 1px solid var(--border);
    display: flex;
    box-shadow: 0 -4px 20px rgba(0,0,0,0.08);
    z-index: 100;
  }
  .nav-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 10px 8px;
    border: none;
    background: none;
    cursor: pointer;
    font-family: var(--font-body);
    transition: all 0.2s;
    color: var(--text-3);
    gap: 3px;
  }
  .nav-item.active { color: var(--green-700); }
  .nav-icon { font-size: 22px; line-height: 1; }
  .nav-label { font-size: 10px; font-weight: 600; letter-spacing: 0.2px; }
  .nav-item.active .nav-icon { transform: scale(1.1); }

  /* CART FAB */
  .cart-fab {
    position: fixed;
    bottom: 72px;
    right: calc(50% - 210px);
    background: var(--green-700);
    color: #fff;
    border: none;
    border-radius: 50px;
    padding: 12px 20px;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: 0 4px 20px rgba(46,125,50,0.4);
    cursor: pointer;
    font-family: var(--font-body);
    font-weight: 700;
    font-size: 14px;
    z-index: 99;
    transition: all 0.3s;
    animation: slideUp 0.3s ease;
  }
  @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
  .cart-fab:hover { background: var(--green-900); transform: translateY(-2px); }
  .cart-count {
    background: #fff;
    color: var(--green-700);
    width: 22px; height: 22px;
    border-radius: 50%;
    font-size: 12px;
    display: flex; align-items: center; justify-content: center;
    font-weight: 800;
  }

  /* DASHBOARD */
  .dash-hero {
    background: linear-gradient(160deg, var(--green-700), var(--green-900));
    padding: 20px 20px 30px;
  }
  .dash-greeting { color: rgba(255,255,255,0.8); font-size: 13px; }
  .dash-name { font-family: var(--font-head); color: #fff; font-size: 22px; font-weight: 800; margin-bottom: 14px; }
  .dash-stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
  .dash-stat {
    background: rgba(255,255,255,0.15);
    border-radius: 12px;
    padding: 12px 14px;
    color: #fff;
  }
  .dash-stat-num { font-size: 20px; font-weight: 800; font-family: var(--font-head); }
  .dash-stat-lbl { font-size: 11px; opacity: 0.8; margin-top: 2px; }
  .quick-actions { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; padding: 16px; }
  .quick-action {
    background: var(--surface);
    border-radius: var(--r-sm);
    padding: 14px 8px;
    text-align: center;
    cursor: pointer;
    box-shadow: var(--shadow-sm);
    transition: all 0.2s;
    border: 1.5px solid transparent;
  }
  .quick-action:hover {
    border-color: var(--green-100);
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
  }
  .qa-icon { font-size: 26px; display: block; margin-bottom: 6px; }
  .qa-label { font-size: 10px; font-weight: 600; color: var(--text-2); letter-spacing: 0.2px; }

  /* AUTH FORMS */
  .auth-page { padding: 24px 20px; }
  .auth-title {
    font-family: var(--font-head);
    font-size: 26px;
    font-weight: 800;
    margin-bottom: 6px;
  }
  .auth-sub { color: var(--text-3); font-size: 14px; margin-bottom: 28px; }
  .form-group { margin-bottom: 16px; }
  .form-label {
    display: block;
    font-size: 12px;
    font-weight: 700;
    color: var(--text-2);
    margin-bottom: 6px;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }
  .form-input {
    width: 100%;
    background: var(--surface);
    border: 1.5px solid var(--border);
    border-radius: 10px;
    padding: 12px 16px;
    font-size: 15px;
    font-family: var(--font-body);
    color: var(--text);
    outline: none;
    transition: border-color 0.2s;
  }
  .form-input:focus { border-color: var(--green-700); }
  .form-select {
    width: 100%;
    background: var(--surface);
    border: 1.5px solid var(--border);
    border-radius: 10px;
    padding: 12px 16px;
    font-size: 15px;
    font-family: var(--font-body);
    color: var(--text);
    outline: none;
    appearance: none;
    cursor: pointer;
  }
  .role-selector {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-bottom: 20px;
  }
  .role-card {
    background: var(--surface);
    border: 2px solid var(--border);
    border-radius: 12px;
    padding: 14px 8px;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s;
  }
  .role-card.selected {
    border-color: var(--green-700);
    background: var(--green-100);
  }
  .role-icon { font-size: 28px; display: block; margin-bottom: 6px; }
  .role-name { font-size: 12px; font-weight: 700; color: var(--text); }
  .primary-btn {
    width: 100%;
    background: var(--green-700);
    color: #fff;
    border: none;
    padding: 14px;
    border-radius: 12px;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    font-family: var(--font-body);
    transition: all 0.2s;
    margin-top: 4px;
    letter-spacing: 0.3px;
  }
  .primary-btn:hover { background: var(--green-900); }
  .auth-switch {
    text-align: center;
    margin-top: 16px;
    font-size: 13px;
    color: var(--text-3);
  }
  .auth-switch a {
    color: var(--green-700);
    font-weight: 700;
    cursor: pointer;
    text-decoration: none;
  }

  /* TOAST */
  .toast {
    position: fixed;
    bottom: 90px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--text);
    color: #fff;
    padding: 12px 24px;
    border-radius: 50px;
    font-size: 13px;
    font-weight: 600;
    z-index: 999;
    animation: toastIn 0.3s ease, toastOut 0.3s ease 2.2s forwards;
    white-space: nowrap;
    max-width: 320px;
    box-shadow: var(--shadow-lg);
  }
  @keyframes toastIn { from { opacity: 0; transform: translateX(-50%) translateY(20px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
  @keyframes toastOut { from { opacity: 1; } to { opacity: 0; } }

  /* EMPTY STATE */
  .empty-state { text-align: center; padding: 48px 24px; }
  .empty-icon { font-size: 56px; display: block; margin-bottom: 14px; opacity: 0.6; }
  .empty-title { font-family: var(--font-head); font-size: 18px; font-weight: 700; margin-bottom: 8px; }
  .empty-sub { font-size: 13px; color: var(--text-3); line-height: 1.6; }

  /* RESULTS COUNT */
  .results-header {
    padding: 12px 16px 4px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .results-count { font-size: 13px; color: var(--text-3); font-weight: 500; }
  .results-sort { font-size: 12px; color: var(--green-700); font-weight: 600; cursor: pointer; }

  /* PRICE COMPARE MODAL */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.5);
    z-index: 200;
    display: flex;
    align-items: flex-end;
    animation: fadeIn 0.2s ease;
  }
  .modal-sheet {
    background: #fff;
    border-radius: 24px 24px 0 0;
    padding: 20px 20px 40px;
    width: 100%;
    max-width: 430px;
    margin: 0 auto;
    animation: slideUp 0.3s ease;
    max-height: 80vh;
    overflow-y: auto;
  }
  .modal-handle {
    width: 40px; height: 4px;
    background: var(--border);
    border-radius: 4px;
    margin: 0 auto 16px;
  }
  .modal-title { font-family: var(--font-head); font-size: 18px; font-weight: 800; margin-bottom: 16px; }
  .compare-row {
    display: flex;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid var(--border);
    gap: 12px;
  }
  .compare-row:last-child { border-bottom: none; }
  .compare-rank {
    width: 28px; height: 28px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px;
    font-weight: 800;
    flex-shrink: 0;
  }
  .rank-1 { background: #FFF8E1; color: #F57F17; }
  .rank-2 { background: #F3E5F5; color: #6A1B9A; }
  .rank-3 { background: #E8F5E9; color: var(--green-700); }
  .compare-shop { flex: 1; }
  .compare-shop-name { font-weight: 700; font-size: 14px; }
  .compare-dist { font-size: 11px; color: var(--text-3); }
  .compare-price { font-family: var(--font-head); font-size: 18px; font-weight: 800; color: var(--green-700); }

  /* LOADING */
  .loading-wrap { display: flex; flex-direction: column; align-items: center; padding: 48px 24px; gap: 12px; }
  .spinner {
    width: 36px; height: 36px;
    border: 3px solid var(--border);
    border-top-color: var(--green-700);
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .loading-text { font-size: 13px; color: var(--text-3); font-weight: 500; }

  /* SHOP OWNER DASH */
  .owner-stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 0 16px 16px; }
  .owner-stat {
    background: var(--surface);
    border-radius: var(--r-sm);
    padding: 14px;
    box-shadow: var(--shadow-sm);
  }
  .owner-stat-num { font-size: 22px; font-weight: 800; color: var(--green-700); font-family: var(--font-head); }
  .owner-stat-lbl { font-size: 11px; color: var(--text-3); margin-top: 2px; }
  .open-toggle {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: var(--surface);
    margin: 0 16px 12px;
    padding: 14px 16px;
    border-radius: var(--r-sm);
    box-shadow: var(--shadow-sm);
  }
  .toggle-label { font-weight: 700; font-size: 14px; }
  .toggle-sub { font-size: 11px; color: var(--text-3); margin-top: 2px; }
  .toggle-switch {
    width: 52px; height: 28px;
    background: var(--border);
    border-radius: 14px;
    position: relative;
    cursor: pointer;
    transition: background 0.3s;
    border: none;
    outline: none;
  }
  .toggle-switch.on { background: var(--green-500); }
  .toggle-switch::after {
    content: '';
    position: absolute;
    top: 3px; left: 3px;
    width: 22px; height: 22px;
    background: #fff;
    border-radius: 50%;
    transition: transform 0.3s;
    box-shadow: 0 1px 4px rgba(0,0,0,0.2);
  }
  .toggle-switch.on::after { transform: translateX(24px); }
`;

// ─── SEED DATA ────────────────────────────────────────────────────────────────
const SHOPS = [
  {
    id: "s1",
    name: "Sri Murugan Stores",
    area: "Anna Nagar, Chennai",
    category: "grocery",
    icon: "🛒",
    rating: 4.7,
    reviewCount: 184,
    distance: 0.4,
    kadaiScore: 87,
    isOpen: true,
    timings: "8:00 AM – 10:00 PM",
    phone: "044-26123456",
    isVerified: true,
    products: [
      { id: "p1", name: "Ponni Rice", brand: "Kaveri", price: 280, mrp: 310, unit: "5 kg", stock: "instock", qty: 20, emoji: "🌾" },
      { id: "p2", name: "Tata Salt", brand: "Tata", price: 22, mrp: 22, unit: "1 kg", stock: "instock", qty: 50, emoji: "🧂" },
      { id: "p3", name: "Fortune Oil", brand: "Fortune", price: 145, mrp: 155, unit: "1 L", stock: "lowstock", qty: 3, emoji: "🫙" },
      { id: "p4", name: "Sugar", brand: "Generic", price: 42, mrp: 45, unit: "1 kg", stock: "instock", qty: 30, emoji: "🍬" },
      { id: "p5", name: "Toor Dal", brand: "Generic", price: 120, mrp: 130, unit: "1 kg", stock: "instock", qty: 15, emoji: "🫘" },
      { id: "p6", name: "Aashirvaad Atta", brand: "ITC", price: 265, mrp: 280, unit: "5 kg", stock: "instock", qty: 8, emoji: "🌾" },
      { id: "p7", name: "MDH Sambar Masala", brand: "MDH", price: 55, mrp: 60, unit: "100 g", stock: "instock", qty: 10, emoji: "🌶️" },
      { id: "p8", name: "Amul Butter", brand: "Amul", price: 58, mrp: 58, unit: "100 g", stock: "instock", qty: 12, emoji: "🧈" },
      { id: "p9", name: "Britannia Good Day", brand: "Britannia", price: 35, mrp: 35, unit: "150 g", stock: "instock", qty: 25, emoji: "🍪" },
      { id: "p10", name: "Idhayam Oil", brand: "Idhayam", price: 95, mrp: 100, unit: "500 ml", stock: "outofstock", qty: 0, emoji: "🫙" },
    ]
  },
  {
    id: "s2",
    name: "Kumar Medical Store",
    area: "Adyar, Chennai",
    category: "medical",
    icon: "💊",
    rating: 4.9,
    reviewCount: 312,
    distance: 1.2,
    kadaiScore: 94,
    isOpen: true,
    timings: "24 Hours",
    phone: "044-24567890",
    isVerified: true,
    products: [
      { id: "p11", name: "Paracetamol", brand: "Crocin", price: 15, mrp: 15, unit: "Strip 10", stock: "instock", qty: 100, emoji: "💊" },
      { id: "p12", name: "Dettol", brand: "Dettol", price: 75, mrp: 85, unit: "100 ml", stock: "instock", qty: 20, emoji: "🧴" },
      { id: "p13", name: "Vicks VapoRub", brand: "Vicks", price: 85, mrp: 95, unit: "25 g", stock: "instock", qty: 15, emoji: "🫙" },
      { id: "p14", name: "Disprin", brand: "Bayer", price: 12, mrp: 12, unit: "Strip 10", stock: "lowstock", qty: 5, emoji: "💊" },
      { id: "p15", name: "Band-Aid", brand: "Johnson", price: 45, mrp: 50, unit: "Box 20", stock: "instock", qty: 30, emoji: "🩹" },
      { id: "p16", name: "Glucon-D", brand: "Heinz", price: 95, mrp: 105, unit: "500 g", stock: "instock", qty: 10, emoji: "🟡" },
    ]
  },
  {
    id: "s3",
    name: "Fresh Vegetables Corner",
    area: "Mylapore, Chennai",
    category: "vegetables",
    icon: "🥦",
    rating: 4.5,
    reviewCount: 98,
    distance: 0.8,
    kadaiScore: 72,
    isOpen: false,
    timings: "6:00 AM – 12:00 PM",
    phone: "044-24789012",
    isVerified: false,
    products: [
      { id: "p17", name: "Tomato", brand: "Fresh", price: 40, mrp: 45, unit: "1 kg", stock: "instock", qty: 15, emoji: "🍅" },
      { id: "p18", name: "Onion", brand: "Fresh", price: 35, mrp: 40, unit: "1 kg", stock: "instock", qty: 20, emoji: "🧅" },
      { id: "p19", name: "Potato", brand: "Fresh", price: 30, mrp: 35, unit: "1 kg", stock: "instock", qty: 25, emoji: "🥔" },
      { id: "p20", name: "Coriander", brand: "Fresh", price: 10, mrp: 12, unit: "Bunch", stock: "instock", qty: 30, emoji: "🌿" },
      { id: "p21", name: "Curry Leaves", brand: "Fresh", price: 5, mrp: 5, unit: "Bunch", stock: "lowstock", qty: 5, emoji: "🍃" },
      { id: "p22", name: "Carrot", brand: "Fresh", price: 25, mrp: 28, unit: "500 g", stock: "instock", qty: 10, emoji: "🥕" },
    ]
  }
];

const TRANSLATIONS = {
  en: {
    appName: "Kadai", buddy: "Buddy",
    greeting: "Good morning!",
    hero: "What are you looking for",
    heroAccent: "today?",
    search: "Search products, shops...",
    emergency: "🚨 Emergency Mode — 24hr Shops Near You",
    categories: "Categories",
    nearby: "Nearby Shops",
    mela: "Kadai Mela",
    melaSub: "Saturday Flash Deals — Today 5PM to 8PM",
    seeAll: "See all",
    home: "Home", discover: "Search", shop: "My Shop", account: "Account",
    instock: "In Stock", lowstock: "Low Stock", outofstock: "Out of Stock",
    addCart: "Add", added: "Added ✓",
    login: "Log In", register: "Sign Up",
    welcome: "Welcome back!", loginSub: "Log in to your KadaiBuddy account",
    email: "Email Address", password: "Password", name: "Full Name",
    phone: "Phone Number",
    selectRole: "I am a...",
    customer: "Customer", shopowner: "Shop Owner", delivery: "Delivery",
    dontHave: "Don't have an account?", alreadyHave: "Already have an account?",
    signupHere: "Sign up here", loginHere: "Log in here",
    registerTitle: "Join KadaiBuddy", registerSub: "Create your account to get started",
    walkMode: "🚶 Walk", rideMode: "🛵 Ride", delivMode: "🚚 Deliver",
    allFilter: "All", instockFilter: "In Stock", cheapFilter: "Cheapest",
    nearFilter: "Nearest", openFilter: "Open Now",
    priceCompare: "Price Comparison",
    shopProfile: "Shop Profile",
    products: "Products", reviews: "Reviews", about: "About",
    call: "Call", directions: "Directions", save: "Save", share: "Share",
    verified: "✓ Verified", open: "OPEN", closed: "CLOSED",
    kadaiScore: "Kadai Score",
    dashGreet: "Hello,",
    ordersToday: "Orders Today", totalSpent: "Total Spent",
    credits: "Credits", favShops: "Fav. Shops",
    cookMode: "Cook Mode", festivalPlan: "Festival Plan",
    familyList: "Family List", budgetTrack: "Budget Tracker",
    mySubs: "My Subscription", refer: "Refer & Earn",
    orderHistory: "Order History", settings: "Settings",
  },
  ta: {
    appName: "கடை", buddy: "Buddy",
    greeting: "காலை வணக்கம்!",
    hero: "இன்று என்ன தேடுகிறீர்கள்",
    heroAccent: "?",
    search: "பொருட்கள், கடைகள் தேடுங்கள்...",
    emergency: "🚨 அவசர நிலை — 24 மணி கடைகள்",
    categories: "வகைகள்",
    nearby: "அருகில் உள்ள கடைகள்",
    mela: "கடை மேளா",
    melaSub: "சனிக்கிழமை சிறப்பு தள்ளுபடி — 5PM முதல் 8PM",
    seeAll: "எல்லாம் பார்",
    home: "முகப்பு", discover: "தேடு", shop: "கடை", account: "கணக்கு",
    instock: "உள்ளது", lowstock: "குறைவாக", outofstock: "இல்லை",
    addCart: "சேர்", added: "சேர்க்கப்பட்டது ✓",
    login: "உள்நுழை", register: "பதிவு செய்",
    welcome: "மீண்டும் வரவேற்கிறோம்!", loginSub: "உங்கள் கணக்கில் உள்நுழையவும்",
    email: "மின்னஞ்சல்", password: "கடவுச்சொல்", name: "முழு பெயர்",
    phone: "தொலைபேசி எண்",
    selectRole: "நான் ஒரு...",
    customer: "வாடிக்கையாளர்", shopowner: "கடை உரிமையாளர்", delivery: "டெலிவரி",
    dontHave: "கணக்கு இல்லையா?", alreadyHave: "ஏற்கனவே கணக்கு உள்ளதா?",
    signupHere: "இங்கே பதிவு செய்யுங்கள்", loginHere: "இங்கே உள்நுழையுங்கள்",
    registerTitle: "KadaiBuddy-ல் சேர்", registerSub: "உங்கள் கணக்கை உருவாக்கவும்",
    walkMode: "🚶 நடை", rideMode: "🛵 வாகனம்", delivMode: "🚚 டெலிவரி",
    allFilter: "அனைத்தும்", instockFilter: "கையிருப்பு", cheapFilter: "மலிவானது",
    nearFilter: "அருகில்", openFilter: "திறந்திருக்கும்",
    priceCompare: "விலை ஒப்பீடு",
    shopProfile: "கடை விவரம்",
    products: "பொருட்கள்", reviews: "மதிப்பீடுகள்", about: "பற்றி",
    call: "அழை", directions: "வழி காட்டு", save: "சேமி", share: "பகிர்",
    verified: "✓ சரிபார்க்கப்பட்டது", open: "திறந்திருக்கும்", closed: "மூடியது",
    kadaiScore: "கடை மதிப்பெண்",
    dashGreet: "வணக்கம்,",
    ordersToday: "இன்றைய ஆர்டர்கள்", totalSpent: "மொத்தம் செலவழித்தது",
    credits: "கிரெடிட்ஸ்", favShops: "விருப்பமான கடைகள்",
    cookMode: "சமையல் நிலை", festivalPlan: "திருவிழா திட்டம்",
    familyList: "குடும்ப பட்டியல்", budgetTrack: "பட்ஜெட் கண்காணிப்பு",
    mySubs: "என் சந்தா", refer: "பரிந்துரை",
    orderHistory: "ஆர்டர் வரலாறு", settings: "அமைப்புகள்",
  }
};

const CATEGORIES = [
  { id: "all", label: "All", icon: "🏪" },
  { id: "grocery", label: "Grocery", icon: "🛒" },
  { id: "medical", label: "Medical", icon: "💊" },
  { id: "vegetables", label: "Vegetables", icon: "🥦" },
  { id: "bakery", label: "Bakery", icon: "🥐" },
  { id: "electronics", label: "Electronics", icon: "⚡" },
];

// ─── CONTEXTS ─────────────────────────────────────────────────────────────────
const AppContext = createContext(null);

function useApp() { return useContext(AppContext); }

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function StockBadge({ status, t }) {
  const labels = { instock: t.instock, lowstock: t.lowstock, outofstock: t.outofstock };
  return <span className={`stock-badge ${status}`}>{labels[status]}</span>;
}

function KadaiScoreBadge({ score }) {
  const color = score >= 80 ? "#2E7D32" : score >= 60 ? "#F57F17" : "#C62828";
  return (
    <span className="kadai-score" style={{ color, background: color + "1A" }}>
      ⭐ {score} Kadai Score
    </span>
  );
}

function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2500);
    return () => clearTimeout(t);
  }, [onDone]);
  return <div className="toast">{message}</div>;
}

function LoadingSpinner({ text = "Loading..." }) {
  return (
    <div className="loading-wrap">
      <div className="spinner" />
      <span className="loading-text">{text}</span>
    </div>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage() {
  const { t, user, setPage, setSearchQuery, setSelectedShop, lang } = useApp();
  const [activeCategory, setActiveCategory] = useState("all");
  const [inputVal, setInputVal] = useState("");
  const [listening, setListening] = useState(false);
  const [countdown, setCountdown] = useState({ h: 2, m: 34, s: 17 });

  useEffect(() => {
    const iv = setInterval(() => {
      setCountdown(prev => {
        let { h, m, s } = prev;
        s--; if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) return { h: 0, m: 0, s: 0 };
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(iv);
  }, []);

  const handleSearch = (q) => {
    const query = q || inputVal;
    if (!query.trim()) return;
    setSearchQuery(query.trim());
    setPage("search");
  };

  const handleVoice = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Voice search is available in Chrome browser only.");
      return;
    }
    const r = new window.webkitSpeechRecognition();
    r.lang = lang === "ta" ? "ta-IN" : "en-IN";
    r.onstart = () => setListening(true);
    r.onresult = (e) => {
      const txt = e.results[0][0].transcript;
      setInputVal(txt);
      setListening(false);
      handleSearch(txt);
    };
    r.onend = () => setListening(false);
    r.start();
  };

  const filtered = activeCategory === "all"
    ? SHOPS
    : SHOPS.filter(s => s.category === activeCategory);

  const pad = n => String(n).padStart(2, "0");

  return (
    <div className="page">
      {/* Hero */}
      <div className="hero">
        <div className="hero-greeting">{t.greeting}</div>
        <div className="hero-title">
          {t.hero} <span>{t.heroAccent}</span>
        </div>
        <div className="search-wrap">
          <input
            className="search-input"
            placeholder={t.search}
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSearch()}
          />
          <button className={`voice-btn${listening ? " listening" : ""}`} onClick={handleVoice}>
            🎙️
          </button>
          <button className="search-btn" onClick={() => handleSearch()}>
            Search
          </button>
        </div>
        <button className="emergency-btn" onClick={() => setPage("emergency")}>
          {t.emergency}
        </button>
      </div>

      {/* Categories */}
      <div className="section">
        <div className="section-header">
          <span className="section-title">{t.categories}</span>
        </div>
        <div className="categories">
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              className={`cat-pill${activeCategory === c.id ? " active" : ""}`}
              onClick={() => setActiveCategory(c.id)}
            >
              <span>{c.icon}</span>
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Kadai Mela Banner */}
      <div className="section">
        <div
          className="mela-banner"
          onClick={() => setPage("mela")}
        >
          <div className="mela-tag">🎪 {t.mela}</div>
          <div className="mela-title">Saturday Flash Deals!</div>
          <div className="mela-subtitle">{t.melaSub}</div>
          <div className="mela-countdown">
            {[{ val: countdown.h, lbl: "HRS" }, { val: countdown.m, lbl: "MIN" }, { val: countdown.s, lbl: "SEC" }].map(({ val, lbl }) => (
              <div key={lbl} className="countdown-box">
                <div className="countdown-num">{pad(val)}</div>
                <div className="countdown-lbl">{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Nearby Shops */}
      <div className="section">
        <div className="section-header">
          <span className="section-title">{t.nearby}</span>
          <button className="see-all" onClick={() => setPage("search")}>{t.seeAll} →</button>
        </div>
        <div className="shops-grid">
          {filtered.map(shop => (
            <ShopCard
              key={shop.id}
              shop={shop}
              onClick={() => { setSelectedShop(shop); setPage("shopProfile"); }}
            />
          ))}
          {filtered.length === 0 && (
            <div className="empty-state">
              <span className="empty-icon">🏪</span>
              <div className="empty-title">No shops in this category</div>
              <div className="empty-sub">Check back soon — more shops are joining!</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ShopCard({ shop, onClick }) {
  const { t } = useApp();
  const previewProducts = shop.products.slice(0, 3);
  return (
    <div className="shop-card" onClick={onClick}>
      <div className="shop-card-header">
        <div className="shop-avatar">{shop.icon}</div>
        <div className="shop-info">
          <div className="shop-name">{shop.name}</div>
          <div className="shop-meta">
            <span className="shop-area">📍 {shop.area}</span>
            <span className="rating-chip">⭐ {shop.rating}</span>
            <span className={`open-chip ${shop.isOpen ? "open" : "closed"}`}>
              {shop.isOpen ? t.open : t.closed}
            </span>
          </div>
        </div>
      </div>
      <div className="shop-card-body">
        <div className="shop-card-row">
          <span className="distance-badge">
            🚶 {shop.distance} km away
          </span>
          <KadaiScoreBadge score={shop.kadaiScore} />
        </div>
        <div className="products-preview">
          {previewProducts.map(p => (
            <div key={p.id} className="prod-chip">
              <div className={`stock-dot ${p.stock}`} />
              {p.name}
            </div>
          ))}
          {shop.products.length > 3 && (
            <div className="prod-chip">+{shop.products.length - 3} more</div>
          )}
        </div>
        <button className="view-shop-btn">View Shop →</button>
      </div>
    </div>
  );
}

// ─── SEARCH PAGE ──────────────────────────────────────────────────────────────
function SearchPage() {
  const { t, searchQuery, setSearchQuery, setPage, setSelectedShop, cart, addToCart } = useApp();
  const [input, setInput] = useState(searchQuery);
  const [filter, setFilter] = useState("all");
  const [distMode, setDistMode] = useState("walk");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [compareProduct, setCompareProduct] = useState(null);
  const [addedMap, setAddedMap] = useState({});

  const distSpeeds = { walk: 80, ride: 500, delivery: 999 };

  const doSearch = (q) => {
    if (!q.trim()) { setResults([]); return; }
    setLoading(true);
    setTimeout(() => {
      const query = q.toLowerCase();
      const found = [];
      SHOPS.forEach(shop => {
        shop.products.forEach(p => {
          if (
            p.name.toLowerCase().includes(query) ||
            (p.brand && p.brand.toLowerCase().includes(query))
          ) {
            found.push({ ...p, shop });
          }
        });
      });
      setResults(found);
      setLoading(false);
    }, 600);
  };

  useEffect(() => {
    if (searchQuery) doSearch(searchQuery);
  }, [searchQuery]);

  const filtered = results.filter(r => {
    if (filter === "instock") return r.stock === "instock";
    if (filter === "cheapest") return true;
    if (filter === "nearest") return true;
    if (filter === "open") return r.shop.isOpen;
    return true;
  }).sort((a, b) => {
    if (filter === "cheapest") return a.price - b.price;
    if (filter === "nearest") return a.shop.distance - b.shop.distance;
    return 0;
  });

  const getDistanceTime = (dist) => {
    const speed = distSpeeds[distMode];
    if (distMode === "delivery") return "30-45 min";
    const mins = Math.round((dist * 1000) / speed);
    return mins < 60 ? `${mins} min` : `${Math.round(mins / 60)}h`;
  };

  const groupByProduct = () => {
    const groups = {};
    results.forEach(r => {
      if (!groups[r.name]) groups[r.name] = [];
      groups[r.name].push(r);
    });
    return Object.entries(groups).filter(([, v]) => v.length >= 2);
  };

  const handleAdd = (item) => {
    addToCart({ ...item, shopId: item.shop.id, shopName: item.shop.name });
    setAddedMap(prev => ({ ...prev, [item.id]: true }));
  };

  return (
    <div className="page" style={{ paddingTop: 0 }}>
      {/* Search Header */}
      <div className="search-page-bar">
        <button className="back-btn" onClick={() => setPage("home")}>←</button>
        <input
          className="search-page-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") { setSearchQuery(input); doSearch(input); } }}
          placeholder={t.search}
          autoFocus
        />
        <button className="search-btn" style={{ flexShrink: 0 }} onClick={() => { setSearchQuery(input); doSearch(input); }}>
          Go
        </button>
      </div>

      {/* Distance Mode */}
      <div className="distance-tabs" style={{ background: "var(--surface)" }}>
        {[["walk", t.walkMode], ["ride", t.rideMode], ["delivery", t.delivMode]].map(([id, label]) => (
          <button key={id} className={`dist-tab${distMode === id ? " active" : ""}`} onClick={() => setDistMode(id)}>
            {label}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="filter-tabs">
        {[["all", t.allFilter], ["instock", t.instockFilter], ["cheapest", t.cheapFilter], ["nearest", t.nearFilter], ["open", t.openFilter]].map(([id, label]) => (
          <button key={id} className={`filter-tab${filter === id ? " active" : ""}`} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
      </div>

      {loading && <LoadingSpinner text="Searching nearby shops..." />}

      {!loading && results.length === 0 && searchQuery && (
        <div className="empty-state">
          <span className="empty-icon">🔍</span>
          <div className="empty-title">No results found</div>
          <div className="empty-sub">
            Try a different product name.<br />
            Tip: Try "Rice", "Paracetamol", "Tomato"
          </div>
        </div>
      )}

      {!loading && results.length === 0 && !searchQuery && (
        <div className="empty-state">
          <span className="empty-icon">🏪</span>
          <div className="empty-title">Search for any product</div>
          <div className="empty-sub">
            Try: "Rice", "Salt", "Oil", "Paracetamol", "Tomato", "Onion"
          </div>
        </div>
      )}

      {!loading && filtered.length > 0 && (
        <>
          <div className="results-header">
            <span className="results-count">{filtered.length} result{filtered.length !== 1 ? "s" : ""} found</span>
            {groupByProduct().length > 0 && (
              <button className="results-sort" onClick={() => setCompareProduct(groupByProduct()[0])}>
                📊 Compare Prices
              </button>
            )}
          </div>
          {filtered.map(item => (
            <div key={`${item.id}-${item.shop.id}`} className="result-item"
              onClick={() => { setSelectedShop(item.shop); setPage("shopProfile"); }}>
              <div className="result-header" onClick={e => e.stopPropagation()}>
                <div className="result-shop-icon">{item.shop.icon}</div>
                <div className="result-main">
                  <div className="result-shop-name">{item.name}</div>
                  <div className="result-shop-sub">
                    {item.shop.name} · {item.shop.area} · {getDistanceTime(item.shop.distance)} away
                  </div>
                </div>
                <div className="result-price-col">
                  <div className="result-price">₹{item.price}</div>
                  {item.mrp > item.price && <div className="result-mrp">₹{item.mrp}</div>}
                </div>
              </div>
              <div className="result-footer" onClick={e => e.stopPropagation()}>
                <div className="result-tags">
                  <StockBadge status={item.stock} t={t} />
                  <span className="stock-badge" style={{ background: "var(--bg)", color: "var(--text-2)" }}>
                    {item.unit}
                  </span>
                  {item.brand && (
                    <span className="stock-badge" style={{ background: "var(--bg)", color: "var(--text-2)" }}>
                      {item.brand}
                    </span>
                  )}
                </div>
                {item.stock !== "outofstock" && (
                  <button
                    className={`add-btn${addedMap[item.id] ? " added" : ""}`}
                    onClick={e => { e.stopPropagation(); handleAdd(item); }}
                  >
                    {addedMap[item.id] ? t.added : t.addCart}
                  </button>
                )}
              </div>
            </div>
          ))}
        </>
      )}

      {/* Price Compare Modal */}
      {compareProduct && (
        <div className="modal-overlay" onClick={() => setCompareProduct(null)}>
          <div className="modal-sheet" onClick={e => e.stopPropagation()}>
            <div className="modal-handle" />
            <div className="modal-title">
              📊 {t.priceCompare}: {compareProduct[0][0]}
            </div>
            {compareProduct[1]
              .sort((a, b) => a.price - b.price)
              .map((item, i) => (
                <div key={item.id} className="compare-row">
                  <div className={`compare-rank rank-${i + 1}`}>{i + 1}</div>
                  <div className="compare-shop">
                    <div className="compare-shop-name">{item.shop.name}</div>
                    <div className="compare-dist">📍 {item.shop.area} · {item.shop.distance}km</div>
                  </div>
                  <div className="compare-price">₹{item.price}</div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── SHOP PROFILE ─────────────────────────────────────────────────────────────
function ShopProfilePage() {
  const { t, selectedShop: shop, setPage, addToCart, showToast } = useApp();
  const [activeTab, setActiveTab] = useState("products");
  const [addedMap, setAddedMap] = useState({});
  const [saved, setSaved] = useState(false);

  if (!shop) { setPage("home"); return null; }

  const handleAdd = (p) => {
    addToCart({ ...p, shopId: shop.id, shopName: shop.name });
    setAddedMap(prev => ({ ...prev, [p.id]: true }));
    showToast(`${p.name} added to cart ✓`);
  };

  const REVIEWS = [
    { name: "Priya S.", rating: 5, comment: "Always fresh stock, owner is very helpful!", date: "2 days ago", tags: ["Fresh", "Helpful", "Fast"] },
    { name: "Karthik M.", rating: 4, comment: "Good variety but sometimes prices are higher than market.", date: "1 week ago", tags: ["Great Value"] },
    { name: "Anitha R.", rating: 5, comment: "My go-to shop! Never let me down.", date: "2 weeks ago", tags: ["Reliable", "Fast"] },
  ];

  return (
    <div className="page" style={{ paddingTop: 0 }}>
      <div className="shop-profile-hero">
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
          <button className="back-btn" style={{ background: "rgba(255,255,255,0.2)" }} onClick={() => setPage(‌"home")}>←</button>
          <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px", fontWeight: 600 }}>{t.shopProfile}</span>
        </div>
        <div className="shop-profile-top">
          <div className="shop-profile-avatar">{shop.icon}</div>
          <div className="shop-profile-info">
            <div className="shop-profile-name">{shop.name}</div>
            {shop.isVerified && <div className="verified-chip">{t.verified}</div>}
            <div className="shop-profile-sub">📍 {shop.area}</div>
            <div className="shop-profile-sub" style={{ marginTop: 3 }}>🕐 {shop.timings}</div>
          </div>
          <div>
            <span style={{ background: shop.isOpen ? "rgba(76,175,80,0.3)" : "rgba(198,40,40,0.3)", color: "#fff", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: 700 }}>
              {shop.isOpen ? t.open : t.closed}
            </span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, margin: "12px 0", alignItems: "center" }}>
          <span style={{ color: "#FFCC02", fontWeight: 700 }}>⭐ {shop.rating}</span>
          <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "12px" }}>({shop.reviewCount} reviews)</span>
          <KadaiScoreBadge score={shop.kadaiScore} />
        </div>
        <div className="shop-actions">
          {[
            { icon: "📞", label: t.call, action: () => showToast(`Calling ${shop.phone}...`) },
            { icon: "🗺️", label: t.directions, action: () => showToast("Opening maps...") },
            { icon: saved ? "❤️" : "🤍", label: t.save, action: () => { setSaved(!saved); showToast(saved ? "Removed from favourites" : "Added to favourites ✓"); } },
            { icon: "📤", label: t.share, action: () => showToast("Share link copied!") },
          ].map(({ icon, label, action }) => (
            <button key={label} className="shop-action-btn" onClick={action}>
              <span className="shop-action-icon">{icon}</span>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="shop-tabs">
        {[["products", t.products], ["reviews", t.reviews], ["about", t.about]].map(([id, label]) => (
          <button key={id} className={`shop-tab${activeTab === id ? " active" : ""}`} onClick={() => setActiveTab(id)}>
            {label}
          </button>
        ))}
      </div>

      {activeTab === "products" && (
        <div style={{ paddingTop: 12 }}>
          {shop.products.map(p => (
            <div key={p.id} className="product-row">
              <span className="product-emoji">{p.emoji}</span>
              <div className="product-info">
                <div className="product-name">{p.name}</div>
                <div style={{ display: "flex", gap: 6, marginTop: 4, flexWrap: "wrap" }}>
                  <span className="product-unit">{p.unit}</span>
                  {p.brand !== "Fresh" && <span className="product-unit">· {p.brand}</span>}
                  <StockBadge status={p.stock} t={t} />
                </div>
              </div>
              <div className="product-right">
                <div className="product-price">₹{p.price}</div>
                {p.mrp > p.price && (
                  <div style={{ fontSize: 11, color: "var(--text-3)", textDecoration: "line-through" }}>₹{p.mrp}</div>
                )}
                {p.stock !== "outofstock" && (
                  <button
                    className={`add-btn${addedMap[p.id] ? " added" : ""}`}
                    style={{ marginTop: 6, fontSize: 12, padding: "5px 12px" }}
                    onClick={() => handleAdd(p)}
                  >
                    {addedMap[p.id] ? "✓" : t.addCart}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "reviews" && (
        <div style={{ padding: "12px 16px" }}>
          {REVIEWS.map((r, i) => (
            <div key={i} style={{
              background: "var(--surface)",
              borderRadius: "var(--r-sm)",
              padding: "14px",
              marginBottom: 10,
              boxShadow: "var(--shadow-sm)"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontWeight: 700, fontSize: 14 }}>{r.name}</span>
                <span style={{ color: "var(--text-3)", fontSize: 11 }}>{r.date}</span>
              </div>
              <div style={{ marginBottom: 8 }}>
                {"⭐".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
              </div>
              <p style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.5, marginBottom: 8 }}>{r.comment}</p>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {r.tags.map(tag => (
                  <span key={tag} style={{
                    background: "var(--green-100)",
                    color: "var(--green-700)",
                    fontSize: 11,
                    fontWeight: 600,
                    padding: "2px 10px",
                    borderRadius: 20
                  }}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "about" && (
        <div style={{ padding: "16px" }}>
          <div style={{ background: "var(--surface)", borderRadius: "var(--r-md)", padding: 16, boxShadow: "var(--shadow-sm)", marginBottom: 12 }}>
            <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: 12 }}>Shop Details</div>
            {[
              ["📞", "Phone", shop.phone],
              ["📍", "Area", shop.area],
              ["🕐", "Hours", shop.timings],
              ["🏷️", "Category", shop.category.charAt(0).toUpperCase() + shop.category.slice(1)],
              ["⭐", "Rating", `${shop.rating} (${shop.reviewCount} reviews)`],
            ].map(([icon, label, val]) => (
              <div key={label} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 18, width: 24 }}>{icon}</span>
                <div>
                  <div style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{val}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ background: "var(--surface)", borderRadius: "var(--r-md)", padding: 16, boxShadow: "var(--shadow-sm)" }}>
            <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: 12 }}>⭐ {t.kadaiScore}: {shop.kadaiScore}/100</div>
            {[
              ["Product Availability", 90],
              ["Price Accuracy", 85],
              ["Customer Friendliness", 88],
              ["Stock Updates", 75],
            ].map(([label, val]) => (
              <div key={label} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600, color: "var(--text-2)", marginBottom: 4 }}>
                  <span>{label}</span><span>{val}%</span>
                </div>
                <div style={{ background: "var(--bg)", borderRadius: 4, height: 6, overflow: "hidden" }}>
                  <div style={{ width: `${val}%`, height: "100%", background: "var(--green-500)", borderRadius: 4 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
function LoginPage() {
  const { t, setPage, setUser, showToast } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) { showToast("Please fill all fields"); return; }
    // Simulate login
    const role = email.includes("admin") ? "admin"
      : email.includes("shop") ? "shopowner"
      : email.includes("delivery") ? "delivery"
      : "customer";
    setUser({ name: email.split("@")[0], email, role, credits: 90, orders: 12 });
    showToast("Logged in successfully! ✓");
    setPage("dashboard");
  };

  return (
    <div className="page">
      <div style={{ background: "linear-gradient(160deg, var(--green-700), var(--green-900))", padding: "24px 20px 32px" }}>
        <button className="back-btn" style={{ marginBottom: 12 }} onClick={() => setPage("home")}>←</button>
        <div style={{ fontFamily: "var(--font-head)", fontSize: 26, fontWeight: 800, color: "#fff" }}>{t.welcome}</div>
        <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, marginTop: 4 }}>{t.loginSub}</div>
      </div>
      <div className="auth-page">
        <div className="form-group">
          <label className="form-label">{t.email}</label>
          <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="form-group">
          <label className="form-label">{t.password}</label>
          <input className="form-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
        </div>
        <button className="primary-btn" onClick={handleLogin}>{t.login}</button>
        <div className="auth-switch">
          {t.dontHave} <a onClick={() => setPage("register")}>{t.signupHere}</a>
        </div>
        <div style={{ marginTop: 20, background: "var(--green-100)", borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--green-700)", marginBottom: 6 }}>Quick Login (Demo)</div>
          {[["customer@example.com", "Customer"], ["shopowner@example.com", "Shop Owner"], ["admin@example.com", "Admin"]].map(([e, label]) => (
            <div key={e} style={{ fontSize: 12, color: "var(--text-2)", marginBottom: 4, cursor: "pointer" }}
              onClick={() => { setEmail(e); setPassword("test123"); }}>
              → {label}: {e}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── REGISTER PAGE ────────────────────────────────────────────────────────────
function RegisterPage() {
  const { t, setPage, setUser, showToast } = useApp();
  const [role, setRole] = useState("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!name || !email || !password) { showToast("Please fill all fields"); return; }
    setUser({ name, email, role, phone, credits: 30, orders: 0 });
    showToast("Account created! Welcome to KadaiBuddy 🎉");
    setPage("dashboard");
  };

  const roles = [
    { id: "customer", icon: "🛒", label: t.customer },
    { id: "shopowner", icon: "🏪", label: t.shopowner },
    { id: "delivery", icon: "🛵", label: t.delivery },
  ];

  return (
    <div className="page">
      <div style={{ background: "linear-gradient(160deg, var(--green-700), var(--green-900))", padding: "24px 20px 32px" }}>
        <button className="back-btn" style={{ marginBottom: 12 }} onClick={() => setPage("home")}>←</button>
        <div style={{ fontFamily: "var(--font-head)", fontSize: 26, fontWeight: 800, color: "#fff" }}>{t.registerTitle}</div>
        <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, marginTop: 4 }}>{t.registerSub}</div>
      </div>
      <div className="auth-page">
        <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-2)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.5px" }}>{t.selectRole}</div>
        <div className="role-selector">
          {roles.map(r => (
            <div key={r.id} className={`role-card${role === r.id ? " selected" : ""}`} onClick={() => setRole(r.id)}>
              <span className="role-icon">{r.icon}</span>
              <span className="role-name">{r.label}</span>
            </div>
          ))}
        </div>
        <div className="form-group">
          <label className="form-label">{t.name}</label>
          <input className="form-input" value={name} onChange={e => setName(e.target.value)} placeholder="Muthu Kumar" />
        </div>
        <div className="form-group">
          <label className="form-label">{t.email}</label>
          <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="form-group">
          <label className="form-label">{t.phone}</label>
          <input className="form-input" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" />
        </div>
        <div className="form-group">
          <label className="form-label">{t.password}</label>
          <input className="form-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Min. 8 characters" />
        </div>
        <button className="primary-btn" onClick={handleRegister}>{t.register}</button>
        <div className="auth-switch">
          {t.alreadyHave} <a onClick={() => setPage("login")}>{t.loginHere}</a>
        </div>
      </div>
    </div>
  );
}

// ─── CUSTOMER DASHBOARD ───────────────────────────────────────────────────────
function DashboardPage() {
  const { t, user, setPage, setUser } = useApp();

  const quickActions = [
    { icon: "🍳", label: t.cookMode, page: "cook" },
    { icon: "🎊", label: t.festivalPlan, page: "festival" },
    { icon: "👨‍👩‍👧", label: t.familyList, page: "family" },
    { icon: "💰", label: t.budgetTrack, page: "budget" },
    { icon: "👑", label: t.mySubs, page: "subscription" },
    { icon: "🎁", label: t.refer, page: "refer" },
    { icon: "📦", label: t.orderHistory, page: "orders" },
    { icon: "⚙️", label: t.settings, page: "settings" },
  ];

  const recentOrders = [
    { id: "KB001", shop: "Sri Murugan Stores", status: "delivered", amount: 280, date: "Yesterday" },
    { id: "KB002", shop: "Kumar Medical", status: "preparing", amount: 95, date: "Today" },
    { id: "KB003", shop: "Fresh Vegetables", status: "confirmed", amount: 85, date: "Today" },
  ];

  const statusColors = { delivered: "var(--green-700)", preparing: "var(--yellow)", confirmed: "#0D47A1", cancelled: "var(--red)" };

  if (user?.role === "shopowner") return <ShopOwnerDashboard />;
  if (user?.role === "delivery") return <DeliveryDashboard />;

  return (
    <div className="page" style={{ paddingTop: 0 }}>
      <div className="dash-hero">
        <div className="dash-greeting">{t.dashGreet}</div>
        <div className="dash-name">{user?.name || "Guest"} 👋</div>
        <div className="dash-stats">
          <div className="dash-stat">
            <div className="dash-stat-num">{user?.orders || 0}</div>
            <div className="dash-stat-lbl">{t.ordersToday}</div>
          </div>
          <div className="dash-stat">
            <div className="dash-stat-num">₹{user?.credits || 0}</div>
            <div className="dash-stat-lbl">{t.credits}</div>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        {quickActions.map(qa => (
          <div key={qa.page} className="quick-action" onClick={() => setPage(qa.page)}>
            <span className="qa-icon">{qa.icon}</span>
            <span className="qa-label">{qa.label}</span>
          </div>
        ))}
      </div>

      <div className="section">
        <div className="section-header">
          <span className="section-title">Recent Orders</span>
        </div>
        {recentOrders.map(order => (
          <div key={order.id} style={{
            background: "var(--surface)", borderRadius: "var(--r-sm)",
            padding: "12px 14px", marginBottom: 8, boxShadow: "var(--shadow-sm)",
            display: "flex", justifyContent: "space-between", alignItems: "center"
          }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{order.shop}</div>
              <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>#{order.id} · {order.date}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 800, fontSize: 15, color: "var(--green-700)" }}>₹{order.amount}</div>
              <span style={{
                fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20,
                background: statusColors[order.status] + "1A",
                color: statusColors[order.status], textTransform: "uppercase"
              }}>{order.status}</span>
            </div>
          </div>
        ))}
      </div>

      <button onClick={() => setUser(null)} style={{
        margin: "16px", width: "calc(100% - 32px)",
        background: "var(--red-light)", color: "var(--red)", border: "none",
        padding: 12, borderRadius: 12, fontWeight: 700, fontSize: 14,
        cursor: "pointer", fontFamily: "var(--font-body)"
      }}>
        Log Out
      </button>
    </div>
  );
}

function ShopOwnerDashboard() {
  const { user, setPage, setUser, showToast } = useApp();
  const [isOpen, setIsOpen] = useState(true);
  const shop = SHOPS[0]; // Demo: show first shop

  return (
    <div className="page" style={{ paddingTop: 0 }}>
      <div className="dash-hero">
        <div className="dash-greeting">Shop Owner</div>
        <div className="dash-name">{shop.name} 🏪</div>
        <div className="dash-stats">
          <div className="dash-stat"><div className="dash-stat-num">24</div><div className="dash-stat-lbl">Today's Orders</div></div>
          <div className="dash-stat"><div className="dash-stat-num">₹8,420</div><div className="dash-stat-lbl">Today's Revenue</div></div>
        </div>
      </div>

      <div style={{ padding: "12px 16px 0" }}>
        <div className="open-toggle">
          <div>
            <div className="toggle-label">Shop Status</div>
            <div className="toggle-sub">{isOpen ? "Your shop is visible to customers" : "Customers cannot see your shop"}</div>
          </div>
          <button className={`toggle-switch${isOpen ? " on" : ""}`} onClick={() => {
            setIsOpen(!isOpen);
            showToast(isOpen ? "Shop is now CLOSED" : "Shop is now OPEN ✓");
          }} />
        </div>
      </div>

      <div className="owner-stat-grid">
        <div className="owner-stat"><div className="owner-stat-num">10</div><div className="owner-stat-lbl">Products Listed</div></div>
        <div className="owner-stat"><div className="owner-stat-num">87</div><div className="owner-stat-lbl">Kadai Score</div></div>
        <div className="owner-stat"><div className="owner-stat-num">4.7 ⭐</div><div className="owner-stat-lbl">Average Rating</div></div>
        <div className="owner-stat"><div className="owner-stat-num">184</div><div className="owner-stat-lbl">Total Reviews</div></div>
      </div>

      <div style={{ padding: "0 16px" }}>
        <div style={{ background: "var(--red-light)", borderRadius: 12, padding: 14, marginBottom: 10, border: "1px solid #FFCDD2" }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: "var(--red)", marginBottom: 6 }}>⚠️ Expiring Soon</div>
          <div style={{ fontSize: 13, color: "var(--text)" }}>Fortune Oil 1L — expires in 3 days</div>
          <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>Consider running a Kadai Mela deal to clear stock!</div>
        </div>

        {[
          { label: "➕ Add Product", action: () => setPage("addProduct") },
          { label: "🎪 Add Kadai Mela Deal", action: () => showToast("Opening Mela deal form...") },
          { label: "📊 View Analytics", action: () => showToast("Analytics coming in Phase 7!") },
          { label: "💡 Advertise My Shop", action: () => showToast("Advertise feature in Phase 5!") },
        ].map(({ label, action }) => (
          <button key={label} onClick={action} style={{
            width: "100%", background: "var(--surface)", border: "1.5px solid var(--border)",
            borderRadius: 12, padding: 14, textAlign: "left", fontSize: 14, fontWeight: 600,
            color: "var(--text)", cursor: "pointer", fontFamily: "var(--font-body)",
            marginBottom: 8, boxShadow: "var(--shadow-sm)", transition: "all 0.2s"
          }}>
            {label}
          </button>
        ))}
      </div>

      <button onClick={() => setUser(null)} style={{
        margin: "16px", width: "calc(100% - 32px)",
        background: "var(--red-light)", color: "var(--red)", border: "none",
        padding: 12, borderRadius: 12, fontWeight: 700, fontSize: 14,
        cursor: "pointer", fontFamily: "var(--font-body)"
      }}>Log Out</button>
    </div>
  );
}

function DeliveryDashboard() {
  const { setUser, showToast } = useApp();
  const [online, setOnline] = useState(false);
  const [hasRequest, setHasRequest] = useState(false);

  useEffect(() => {
    if (online) {
      const t = setTimeout(() => setHasRequest(true), 2000);
      return () => clearTimeout(t);
    } else {
      setHasRequest(false);
    }
  }, [online]);

  return (
    <div className="page" style={{ paddingTop: 0 }}>
      <div style={{ background: "linear-gradient(160deg, #0D47A1, #1565C0)", padding: "24px 20px 28px" }}>
        <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>Delivery Partner</div>
        <div style={{ fontFamily: "var(--font-head)", fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 16 }}>
          Hey Ravi! 🛵
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, background: "rgba(255,255,255,0.15)", borderRadius: 12, padding: "12px 16px" }}>
          <div style={{ flex: 1 }}>
            <div style={{ color: "#fff", fontWeight: 700 }}>{online ? "🟢 ONLINE" : "⚫ OFFLINE"}</div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, marginTop: 2 }}>
              {online ? "Receiving delivery requests" : "Toggle to start receiving requests"}
            </div>
          </div>
          <button className={`toggle-switch${online ? " on" : ""}`} onClick={() => { setOnline(!online); showToast(online ? "You're now offline" : "You're now online! 🛵"); }} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, padding: "16px 16px 0" }}>
        {[["8", "Deliveries Today"], ["₹200", "Today's Earnings"], ["4.8 ⭐", "Rating"]].map(([num, label]) => (
          <div key={label} style={{ background: "var(--surface)", borderRadius: 12, padding: "12px 10px", textAlign: "center", boxShadow: "var(--shadow-sm)" }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#0D47A1", fontFamily: "var(--font-head)" }}>{num}</div>
            <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {hasRequest && (
        <div style={{ margin: "16px", background: "var(--surface)", borderRadius: 16, padding: 16, boxShadow: "0 4px 20px rgba(13,71,161,0.15)", border: "2px solid #1565C0" }}>
          <div style={{ background: "#E3F2FD", borderRadius: 8, padding: "6px 12px", display: "inline-block", marginBottom: 12, fontSize: 12, fontWeight: 700, color: "#0D47A1" }}>
            🔔 NEW REQUEST
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>From: Sri Murugan Stores, Anna Nagar</div>
          <div style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 4 }}>To: Customer, Anna Nagar 5th Street</div>
          <div style={{ display: "flex", gap: 10, margin: "10px 0", flexWrap: "wrap" }}>
            {[["💰 Earn", "₹25"], ["📍 Distance", "1.2 km"], ["⏱️ Est.", "15 min"]].map(([label, val]) => (
              <div key={label} style={{ background: "var(--bg)", borderRadius: 8, padding: "6px 12px", fontSize: 12 }}>
                <span style={{ color: "var(--text-3)" }}>{label}: </span>
                <span style={{ fontWeight: 700 }}>{val}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => { showToast("Delivery accepted! Navigate to shop ✓"); setHasRequest(false); }}
              style={{ flex: 1, background: "#0D47A1", color: "#fff", border: "none", borderRadius: 10, padding: 12, fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "var(--font-body)" }}>
              ✅ Accept
            </button>
            <button onClick={() => setHasRequest(false)}
              style={{ flex: 1, background: "var(--red-light)", color: "var(--red)", border: "none", borderRadius: 10, padding: 12, fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "var(--font-body)" }}>
              ❌ Decline
            </button>
          </div>
        </div>
      )}

      <div style={{ margin: "0 16px" }}>
        <div style={{ background: "var(--surface)", borderRadius: 12, padding: 16, boxShadow: "var(--shadow-sm)", marginBottom: 10 }}>
          <div style={{ fontWeight: 700, marginBottom: 10 }}>Earnings Breakdown</div>
          {[["Today", "₹200"], ["This Week", "₹1,400"], ["This Month", "₹5,600"], ["Total", "₹18,400"]].map(([label, val]) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid var(--border)", fontSize: 13 }}>
              <span style={{ color: "var(--text-2)" }}>{label}</span>
              <span style={{ fontWeight: 700, color: "var(--green-700)" }}>{val}</span>
            </div>
          ))}
        </div>
      </div>

      <button onClick={() => setUser(null)} style={{
        margin: "16px", width: "calc(100% - 32px)",
        background: "var(--red-light)", color: "var(--red)", border: "none",
        padding: 12, borderRadius: 12, fontWeight: 700, fontSize: 14,
        cursor: "pointer", fontFamily: "var(--font-body)"
      }}>Log Out</button>
    </div>
  );
}

// ─── EMERGENCY PAGE ───────────────────────────────────────────────────────────
function EmergencyPage() {
  const { setPage } = useApp();
  const cats = [
    ["💊", "Medicine", "24hr medical shops nearby"],
    ["🔋", "Batteries / Torch", "Emergency supplies"],
    ["🕯️", "Candles", "Power backup items"],
    ["🍼", "Baby Food", "Infant essentials"],
    ["🩹", "First Aid", "Medical supplies"],
    ["💧", "Water / Drinks", "Packaged beverages"],
  ];

  return (
    <div className="page" style={{ paddingTop: 0, background: "#B71C1C" }}>
      <div style={{ background: "#B71C1C", padding: "20px 16px 24px", position: "sticky", top: 0, zIndex: 10 }}>
        <button className="back-btn" style={{ marginBottom: 12 }} onClick={() => setPage("home")}>←</button>
        <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, fontWeight: 600 }}>🚨 EMERGENCY MODE</div>
        <div style={{ fontFamily: "var(--font-head)", color: "#fff", fontSize: 22, fontWeight: 800, marginTop: 4 }}>
          24hr Shops Near You
        </div>
        <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, marginTop: 4 }}>
          Showing shops open right now within 1km
        </div>
      </div>
      <div style={{ background: "var(--bg)", minHeight: "100vh", padding: "16px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
          {cats.map(([icon, name, sub]) => (
            <div key={name} style={{
              background: "var(--surface)", borderRadius: 14, padding: "16px 14px",
              boxShadow: "var(--shadow-sm)", cursor: "pointer", textAlign: "center",
              border: "2px solid transparent", transition: "all 0.2s"
            }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{icon}</div>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{name}</div>
              <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 3 }}>{sub}</div>
            </div>
          ))}
        </div>

        <div style={{ background: "var(--surface)", borderRadius: 16, padding: 16, boxShadow: "var(--shadow-md)" }}>
          <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 16, marginBottom: 12, color: "#C62828" }}>
            🏥 Open 24 Hours
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
            <div>
              <div style={{ fontWeight: 700 }}>Kumar Medical Store</div>
              <div style={{ fontSize: 12, color: "var(--text-3)" }}>Adyar, Chennai · 1.2 km</div>
            </div>
            <a href="tel:04424567890" style={{ background: "#C62828", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 700, textDecoration: "none" }}>
              📞 Call
            </a>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0" }}>
            <div>
              <div style={{ fontWeight: 700 }}>Apollo 24/7 Pharmacy</div>
              <div style={{ fontSize: 12, color: "var(--text-3)" }}>T. Nagar, Chennai · 2.3 km</div>
            </div>
            <button style={{ background: "#C62828", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-body)" }}>
              📞 Call
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MINI PAGES ───────────────────────────────────────────────────────────────
function ComingSoonPage({ icon, title, desc, backPage = "dashboard" }) {
  const { setPage } = useApp();
  return (
    <div className="page">
      <div style={{ background: "linear-gradient(160deg, var(--green-700), var(--green-900))", padding: "20px 16px 28px" }}>
        <button className="back-btn" style={{ marginBottom: 12 }} onClick={() => setPage(backPage)}>←</button>
        <div style={{ fontFamily: "var(--font-head)", fontSize: 22, fontWeight: 800, color: "#fff" }}>{title}</div>
      </div>
      <div className="empty-state">
        <span className="empty-icon">{icon}</span>
        <div className="empty-title">{title}</div>
        <div className="empty-sub">{desc}</div>
        <div style={{ marginTop: 24, background: "var(--green-100)", borderRadius: 12, padding: 16, textAlign: "left" }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: "var(--green-700)", marginBottom: 8 }}>Coming in Phase 4-7:</div>
          <div style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            ✅ Full functionality as per KadaiBuddy specs<br />
            ✅ Tamil language support<br />
            ✅ Razorpay payments integrated<br />
            ✅ Real-time delivery tracking
          </div>
        </div>
      </div>
    </div>
  );
}

function MelaPage() {
  const { setPage } = useApp();
  const deals = [
    { shop: "Sri Murugan Stores", product: "Ponni Rice 5kg", original: 280, mela: 210, qty: 8, sold: 12 },
    { shop: "Fresh Vegetables", product: "Tomato 1kg", original: 40, mela: 25, qty: 20, sold: 5 },
    { shop: "Kumar Medical", product: "Glucon-D 500g", original: 95, mela: 70, qty: 10, sold: 8 },
  ];

  return (
    <div className="page" style={{ paddingTop: 0 }}>
      <div style={{ background: "linear-gradient(160deg, #E65100, #FF6D00)", padding: "20px 16px 28px" }}>
        <button className="back-btn" style={{ background: "rgba(255,255,255,0.2)", marginBottom: 12 }} onClick={() => setPage("home")}>←</button>
        <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, fontWeight: 600 }}>🎪 KADAI MELA</div>
        <div style={{ fontFamily: "var(--font-head)", fontSize: 24, fontWeight: 800, color: "#fff" }}>Saturday Flash Deals</div>
        <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, marginTop: 4 }}>Every Saturday, 5 PM – 8 PM</div>
        <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 10, padding: "10px 14px", marginTop: 14, display: "inline-block" }}>
          <span style={{ color: "#fff", fontWeight: 800, fontSize: 16 }}>⏰ LIVE NOW — 2:34:17 remaining</span>
        </div>
      </div>
      <div style={{ padding: "12px 16px" }}>
        {deals.map((deal, i) => (
          <div key={i} style={{ background: "var(--surface)", borderRadius: 14, padding: 16, marginBottom: 12, boxShadow: "var(--shadow-md)", border: "1.5px solid #FFE0CC" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 15 }}>{deal.product}</div>
                <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>by {deal.shop}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#E65100", fontFamily: "var(--font-head)" }}>₹{deal.mela}</div>
                <div style={{ fontSize: 12, textDecoration: "line-through", color: "var(--text-3)" }}>₹{deal.original}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--green-700)", background: "var(--green-100)", padding: "1px 8px", borderRadius: 10, marginTop: 2 }}>
                  {Math.round((1 - deal.mela / deal.original) * 100)}% OFF
                </div>
              </div>
            </div>
            <div style={{ marginTop: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text-3)", marginBottom: 4 }}>
                <span>{deal.sold} sold</span>
                <span>{deal.qty} remaining</span>
              </div>
              <div style={{ background: "var(--bg)", borderRadius: 4, height: 6, overflow: "hidden" }}>
                <div style={{ width: `${(deal.sold / (deal.sold + deal.qty)) * 100}%`, height: "100%", background: "#FF6D00", borderRadius: 4 }} />
              </div>
            </div>
            <button style={{ width: "100%", background: "#E65100", color: "#fff", border: "none", borderRadius: 10, padding: 12, fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "var(--font-body)", marginTop: 12 }}>
              Grab Deal →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── CART SHEET ───────────────────────────────────────────────────────────────
function CartSheet({ onClose }) {
  const { cart, setCart, showToast } = useApp();

  const total = cart.reduce((s, item) => s + item.price * (item.qty || 1), 0);
  const removeItem = (id) => setCart(prev => prev.filter(i => i.id !== id));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="modal-handle" />
        <div className="modal-title">🛒 Your Cart ({cart.length} items)</div>
        {cart.length === 0 ? (
          <div className="empty-state" style={{ padding: "24px" }}>
            <span className="empty-icon">🛒</span>
            <div className="empty-title">Cart is empty</div>
          </div>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{item.name}</div>
                  <div style={{ fontSize: 11, color: "var(--text-3)" }}>{item.shopName} · {item.unit}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontWeight: 800, color: "var(--green-700)" }}>₹{item.price}</span>
                  <button onClick={() => removeItem(item.id)} style={{ background: "var(--red-light)", border: "none", color: "var(--red)", borderRadius: 6, padding: "3px 8px", cursor: "pointer", fontWeight: 700 }}>×</button>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 0 0", fontFamily: "var(--font-head)", fontSize: 18, fontWeight: 800 }}>
              <span>Total</span>
              <span style={{ color: "var(--green-700)" }}>₹{total}</span>
            </div>
            <button style={{ width: "100%", background: "var(--green-700)", color: "#fff", border: "none", borderRadius: 12, padding: 14, fontWeight: 700, fontSize: 16, cursor: "pointer", fontFamily: "var(--font-body)", marginTop: 14 }}
              onClick={() => { showToast("Checkout coming in Phase 5! 💳"); onClose(); }}>
              Proceed to Checkout →
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function KadaiBuddy() {
  const [page, setPage] = useState("home");
  const [lang, setLang] = useState("en");
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedShop, setSelectedShop] = useState(null);
  const [cart, setCart] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const t = TRANSLATIONS[lang];

  const showToast = (msg) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 2600);
  };

  const addToCart = (item) => {
    setCart(prev => {
      if (prev.find(i => i.id === item.id)) return prev;
      return [...prev, { ...item, qty: 1 }];
    });
    showToast(`${item.name} added to cart ✓`);
  };

  const navItems = user
    ? [
        { id: "home", icon: "🏠", label: t.home },
        { id: "search", icon: "🔍", label: t.discover },
        { id: user.role === "shopowner" ? "dashboard" : "dashboard", icon: user.role === "shopowner" ? "🏪" : "👤", label: t.account },
      ]
    : [
        { id: "home", icon: "🏠", label: t.home },
        { id: "search", icon: "🔍", label: t.discover },
        { id: "login", icon: "👤", label: t.login },
      ];

  const ctx = {
    t, lang, setLang, user, setUser,
    page, setPage, searchQuery, setSearchQuery,
    selectedShop, setSelectedShop,
    cart, setCart, addToCart, showToast
  };

  const renderPage = () => {
    switch (page) {
      case "home": return <HomePage />;
      case "search": return <SearchPage />;
      case "shopProfile": return <ShopProfilePage />;
      case "login": return <LoginPage />;
      case "register": return <RegisterPage />;
      case "dashboard": return user ? <DashboardPage /> : <LoginPage />;
      case "emergency": return <EmergencyPage />;
      case "mela": return <MelaPage />;
      case "cook": return <ComingSoonPage icon="🍳" title="Cook Mode" desc="Tell us what you want to cook and we'll show you which nearby shops have all the ingredients!" />;
      case "festival": return <ComingSoonPage icon="🎊" title="Festival Planner" desc="Get a checklist of items you need for upcoming Tamil festivals with shop availability!" />;
      case "family": return <ComingSoonPage icon="👨‍👩‍👧" title="Family Shopping List" desc="Share a real-time shopping list with your family. Anyone can add items, anyone can check them off!" />;
      case "budget": return <ComingSoonPage icon="💰" title="Budget Tracker" desc="Track your monthly grocery spending against your budget with beautiful charts." />;
      case "subscription": return <ComingSoonPage icon="👑" title="KadaiBuddy Care" desc="Subscribe for ₹149/month to get free delivery, exclusive deals, and priority support!" />;
      case "refer": return <ComingSoonPage icon="🎁" title="Refer & Earn" desc="Share your referral code and earn ₹30 for every friend who joins KadaiBuddy!" />;
      case "orders": return <ComingSoonPage icon="📦" title="Order History" desc="View all your past orders and track your current orders in real-time." />;
      case "settings": return <ComingSoonPage icon="⚙️" title="Settings" desc="Manage your profile, address, notification preferences and more." />;
      case "addProduct": return <ComingSoonPage icon="➕" title="Add Product" desc="List your products with price, stock and expiry — customers nearby will see them instantly!" backPage="dashboard" />;
      default: return <HomePage />;
    }
  };

  const noNavPages = ["login", "register", "emergency", "shopProfile"];
  const showNav = !noNavPages.includes(page);

  return (
    <AppContext.Provider value={ctx}>
      <style>{style}</style>
      <div className="app-shell">
        {/* Top Nav */}
        {showNav && (
          <nav className="top-nav">
            <div className="logo">
              <span>{t.appName}</span>{t.buddy}
            </div>
            <div className="nav-right">
              <button className="lang-btn" onClick={() => setLang(l => l === "en" ? "ta" : "en")}>
                {lang === "en" ? "தமிழ்" : "English"}
              </button>
              <button className="notif-btn" onClick={() => showToast("No new notifications")}>
                🔔
                <div className="notif-dot" />
              </button>
            </div>
          </nav>
        )}

        {/* Main content */}
        {renderPage()}

        {/* Cart FAB */}
        {cart.length > 0 && showNav && (
          <button className="cart-fab" onClick={() => setShowCart(true)}>
            <span>🛒</span>
            <span>View Cart</span>
            <span className="cart-count">{cart.length}</span>
          </button>
        )}

        {/* Cart Sheet */}
        {showCart && <CartSheet onClose={() => setShowCart(false)} />}

        {/* Bottom Nav */}
        {showNav && (
          <nav className="bottom-nav">
            {navItems.map(item => (
              <button key={item.id} className={`nav-item${page === item.id ? " active" : ""}`} onClick={() => setPage(item.id)}>
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </button>
            ))}
          </nav>
        )}

        {/* Toasts */}
        {toasts.map(toast => (
          <Toast key={toast.id} message={toast.msg} onDone={() => {}} />
        ))}
      </div>
    </AppContext.Provider>
  );
}
