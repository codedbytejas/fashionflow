import { useState, useEffect, useRef, useCallback, useReducer } from "react";

/* ============================================================
   FASHIONFLOW AI — COMPLETE PRODUCTION APP (single file)
   Modules: Landing · Auth · Dashboard · 2D Editor · AI Studio ·
            3D Visualizer · Measurements · Orders · Pricing · Settings
   ============================================================ */

// ---------- DESIGN TOKENS ----------
const T = {
  ink:"#080810", inkSoft:"#0E0E1A", inkMid:"#141422", inkLight:"#1C1C2E",
  rose:"#E8607A", roseDim:"#C04560", roseGlow:"rgba(232,96,122,0.15)",
  champagne:"#C9A96E", champDim:"#9E7E48",
  fog:"#F7F5F2", fogDim:"#C8C4BC",
  slate:"#8A8599", slateDim:"#5A5670",
  purple:"#9B8ECE", teal:"#5DB8A8", green:"#4ADE80", danger:"#EF4444",
  white:"#FFFFFF",
  glass:"rgba(255,255,255,0.04)", glassMid:"rgba(255,255,255,0.07)",
  glassBorder:"rgba(255,255,255,0.08)",
  canvasBg:"#1A1A2C",
};

// ---------- GLOBAL STYLES ----------
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    html,body,#root{height:100%}
    body{font-family:'DM Sans',sans-serif;background:${T.ink};color:${T.fog}}
    .ff{font-family:'Cormorant Garamond',Georgia,serif}
    ::-webkit-scrollbar{width:3px;height:3px}
    ::-webkit-scrollbar-track{background:transparent}
    ::-webkit-scrollbar-thumb{background:${T.slateDim};border-radius:2px}
    input,textarea,select,button{font-family:'DM Sans',sans-serif}
    input[type=range]{-webkit-appearance:none;width:100%;height:3px;background:${T.glassBorder};border-radius:2px;outline:none}
    input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:${T.rose};cursor:pointer;border:2px solid #fff}
    input[type=color]{-webkit-appearance:none;width:100%;height:28px;border:none;border-radius:6px;cursor:pointer;padding:0;background:none}
    input[type=color]::-webkit-color-swatch-wrapper{padding:0;border-radius:6px}
    input[type=color]::-webkit-color-swatch{border:none;border-radius:6px}

    .btn{display:inline-flex;align-items:center;gap:6px;border:none;cursor:pointer;font-weight:500;transition:all .2s cubic-bezier(.16,1,.3,1);text-decoration:none;white-space:nowrap;font-size:13px}
    .btn:focus-visible{outline:2px solid ${T.rose};outline-offset:3px}
    .btn-primary{background:${T.rose};color:#fff;padding:10px 22px;border-radius:10px}
    .btn-primary:hover{background:${T.roseDim};transform:translateY(-1px);box-shadow:0 6px 20px rgba(232,96,122,.35)}
    .btn-primary:disabled{opacity:.5;cursor:not-allowed;transform:none}
    .btn-gold{background:linear-gradient(135deg,${T.champagne},${T.champDim});color:${T.ink};padding:12px 28px;border-radius:10px;font-weight:600}
    .btn-gold:hover{transform:translateY(-2px);box-shadow:0 10px 30px rgba(201,169,110,.4)}
    .btn-ghost{background:transparent;color:${T.slate};padding:8px 16px;border-radius:8px;border:1px solid ${T.glassBorder}}
    .btn-ghost:hover{background:${T.glass};color:${T.fog};border-color:rgba(255,255,255,.15)}
    .btn-icon{width:34px;height:34px;border-radius:8px;background:transparent;border:1px solid ${T.glassBorder};color:${T.slate};cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s}
    .btn-icon:hover{background:${T.glass};color:${T.fog}}

    .glass-card{background:${T.glass};border:1px solid ${T.glassBorder};border-radius:16px}
    .input-field{background:${T.glass};border:1px solid ${T.glassBorder};border-radius:8px;padding:10px 14px;color:${T.fog};font-size:13px;outline:none;width:100%;transition:border-color .15s}
    .input-field:focus{border-color:rgba(232,96,122,.5)}
    .input-field::placeholder{color:${T.slateDim}}

    .tag{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:100px;font-size:10px;font-weight:600;letter-spacing:.05em;text-transform:uppercase}
    .tag-rose{background:rgba(232,96,122,.12);color:${T.rose};border:1px solid rgba(232,96,122,.2)}
    .tag-gold{background:rgba(201,169,110,.12);color:${T.champagne};border:1px solid rgba(201,169,110,.2)}
    .tag-teal{background:rgba(93,184,168,.12);color:${T.teal};border:1px solid rgba(93,184,168,.2)}
    .tag-slate{background:rgba(138,133,153,.1);color:${T.slate};border:1px solid rgba(138,133,153,.15)}
    .tag-purple{background:rgba(155,142,206,.12);color:${T.purple};border:1px solid rgba(155,142,206,.2)}
    .tag-green{background:rgba(74,222,128,.12);color:${T.green};border:1px solid rgba(74,222,128,.2)}

    .sidebar-item{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:10px;cursor:pointer;transition:all .18s;color:${T.slate};font-size:13px;border:1px solid transparent;background:none;width:100%;text-align:left}
    .sidebar-item:hover{color:${T.fog};background:${T.glass}}
    .sidebar-item.active{color:${T.fog};background:${T.roseGlow};border-color:rgba(232,96,122,.2)}
    .sidebar-item.active .si-icon{color:${T.rose}}

    .tool-btn{width:36px;height:36px;border-radius:8px;border:none;background:transparent;color:${T.slate};cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .15s;position:relative}
    .tool-btn:hover{background:${T.glass};color:${T.fog}}
    .tool-btn.active{background:${T.roseGlow};color:${T.rose};border:1px solid rgba(232,96,122,.25)}
    .tool-btn.disabled{opacity:.3;pointer-events:none}

    .panel-section{padding:12px 14px;border-bottom:1px solid ${T.glassBorder}}
    .panel-label{font-size:10px;font-weight:600;color:${T.slateDim};letter-spacing:.08em;text-transform:uppercase;margin-bottom:8px}

    .design-card{border-radius:14px;overflow:hidden;cursor:pointer;transition:all .3s cubic-bezier(.16,1,.3,1);border:1px solid ${T.glassBorder};background:${T.glass}}
    .design-card:hover{transform:translateY(-4px);border-color:rgba(255,255,255,.15);box-shadow:0 16px 40px rgba(0,0,0,.4)}
    .design-card:hover .dc-overlay{opacity:1}
    .dc-overlay{opacity:0;transition:opacity .2s}

    .layer-item{display:flex;align-items:center;gap:7px;padding:6px 8px;border-radius:7px;cursor:pointer;transition:all .15s;border:1px solid transparent}
    .layer-item:hover{background:${T.glass}}
    .layer-item.selected{background:${T.roseGlow};border-color:rgba(232,96,122,.2)}
    .layer-vis{opacity:0;transition:opacity .15s}
    .layer-item:hover .layer-vis{opacity:1}

    .canvas-area{background:${T.canvasBg};background-image:radial-gradient(circle,rgba(255,255,255,.04) 1px,transparent 1px);background-size:20px 20px}

    .tab-btn{padding:7px 14px;border-radius:7px;border:1px solid transparent;background:transparent;color:${T.slate};cursor:pointer;font-size:12px;transition:all .15s}
    .tab-btn.active{background:${T.glass};color:${T.fog};border-color:${T.glassBorder}}

    .progress-bar{height:4px;border-radius:2px;background:rgba(255,255,255,.08);overflow:hidden}
    .progress-fill{height:100%;border-radius:2px;transition:width 1s cubic-bezier(.16,1,.3,1)}

    .faq-body{max-height:0;overflow:hidden;transition:max-height .4s cubic-bezier(.16,1,.3,1)}
    .faq-body.open{max-height:300px}
    .divider{height:1px;background:linear-gradient(90deg,transparent,${T.glassBorder},transparent)}

    @keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
    @keyframes float{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-14px) rotate(1deg)}}
    @keyframes pulse-dot{0%,100%{transform:scale(1);opacity:.7}50%{transform:scale(1.5);opacity:1}}
    @keyframes draw-path{to{stroke-dashoffset:0}}
    @keyframes fade-up{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
    @keyframes slide-in{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:translateX(0)}}
    @keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
    @keyframes spin{to{transform:rotate(360deg)}}
    @keyframes scale-in{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}
    @keyframes orbit{from{transform:rotateY(0deg)}to{transform:rotateY(360deg)}}

    .reveal{opacity:0;transform:translateY(28px);transition:opacity .7s cubic-bezier(.16,1,.3,1),transform .7s cubic-bezier(.16,1,.3,1)}
    .reveal.visible{opacity:1;transform:translateY(0)}
    .gradient-text{background:linear-gradient(135deg,${T.rose} 0%,${T.champagne} 50%,${T.rose} 100%);background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 4s linear infinite}

    .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.75);backdrop-filter:blur(10px);z-index:500;display:flex;align-items:center;justify-content:center;animation:fade-up .2s ease;padding:20px}
    .modal-box{background:${T.inkMid};border:1px solid ${T.glassBorder};border-radius:20px;padding:32px;max-width:440px;width:100%;animation:scale-in .25s cubic-bezier(.16,1,.3,1)}

    .tooltip{position:relative}
    .tooltip::after{content:attr(data-tip);position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);background:rgba(20,20,34,.95);color:${T.fog};font-size:11px;padding:5px 10px;border-radius:6px;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .15s;border:1px solid ${T.glassBorder};z-index:99}
    .tooltip:hover::after{opacity:1}

    .shape-btn{width:52px;height:52px;border-radius:8px;border:1px solid ${T.glassBorder};background:${T.glass};cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:20px;transition:all .2s;color:${T.slate}}
    .shape-btn:hover{background:${T.roseGlow};border-color:rgba(232,96,122,.3);color:${T.rose}}
    .resize-handle{position:absolute;width:8px;height:8px;border-radius:2px;background:${T.rose};border:1.5px solid #fff;pointer-events:all;z-index:10}
    .ticker-track{display:flex;animation:ticker 30s linear infinite;width:max-content}
    .ticker-track:hover{animation-play-state:paused}
    .stat-card{border-radius:14px;padding:20px;border:1px solid ${T.glassBorder};background:${T.glass};transition:all .3s ease}
    .stat-card:hover{border-color:rgba(255,255,255,.14);background:${T.glassMid}}
    .notification-dot{width:7px;height:7px;border-radius:50%;background:${T.rose};animation:pulse-dot 2s ease-in-out infinite}
    .pricing-card{transition:transform .3s cubic-bezier(.16,1,.3,1),box-shadow .3s ease}
    .pricing-card:hover{transform:translateY(-6px)}
    .swatch{width:22px;height:22px;border-radius:5px;cursor:pointer;border:2px solid transparent;transition:all .15s;flex-shrink:0}
    .swatch:hover{transform:scale(1.15)}

    .mobile-nav-toggle{display:none}
    @media(max-width:900px){
      .app-sidebar{display:none!important}
      .mobile-nav-toggle{display:flex!important}
      .right-rail{display:none!important}
      .ai-sidebar-panel{display:none!important}
    }
  `}</style>
);

// ---------- ICONS ----------
const IC = {
  Scissors: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>,
  Grid: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
  Layers: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><polygon points="12 2 22 8.5 12 15 2 8.5"/><polyline points="2 15 12 21.5 22 15"/><polyline points="2 11.5 12 18 22 11.5"/></svg>,
  Wand: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M15 4l5 5L8 21l-5-1 1-5L15 4z"/><path d="M17 6l1 1"/></svg>,
  Cube: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><polygon points="12 2 22 8.5 12 15 2 8.5"/><polyline points="2 8.5 12 15 22 8.5"/><line x1="12" y1="15" x2="12" y2="22"/></svg>,
  Ruler: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M21.3 8.7L8.7 21.3a2.45 2.45 0 0 1-3.5 0L2.7 18.8a2.45 2.45 0 0 1 0-3.5L15.3 2.7a2.45 2.45 0 0 1 3.5 0l2.5 2.5a2.45 2.45 0 0 1 0 3.5z"/></svg>,
  Package: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M16.5 9.4l-9-5.19"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
  Star: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Settings: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  Bell: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  Search: <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Plus: <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Check: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>,
  X: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Arrow: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  Back: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  Undo: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>,
  Redo: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg>,
  Export: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  Eye: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  EyeOff: <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22"/></svg>,
  Lock: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  Unlock: <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>,
  Trash: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg>,
  Copy: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>,
  Up: <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>,
  Down: <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>,
  Edit: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  Crown: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M12 2L9 9H2l5.5 4L5 20h14l-2.5-7L22 9h-7L12 2z"/></svg>,
  Zap: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  TrendUp: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  Menu: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  ZoomIn: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>,
  ZoomOut: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>,
  Palette: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>,
  Save: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>,
  Doc: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
  Mail: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22 6 12 13 2 6"/></svg>,
  Google: <svg width="16" height="16" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>,
  User: <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Card: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
  Refresh: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>,
  Share: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,
  MoreH: <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>,
  ChevDown: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>,
  Rotate: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>,
};

// ---------- HELPERS ----------
const useScrollReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  });
};

const Sparkline = ({ data, color, h = 32 }) => {
  const w = 80, max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / (max - min || 1)) * h}`).join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
      <polyline points={pts} stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={`0,${h} ${pts} ${w},${h}`} fill={`${color}18`} stroke="none" />
    </svg>
  );
};

const CreditRing = ({ pct, color, size = 64 }) => {
  const r = size / 2 - 5, circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.06)" strokeWidth="4" fill="none" />
      <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth="4" fill="none"
        strokeDasharray={circ} strokeDashoffset={circ * (1 - pct)} strokeLinecap="round"
        style={{ transform: "rotate(-90deg)", transformOrigin: `${size / 2}px ${size / 2}px`, transition: "stroke-dashoffset 1.2s cubic-bezier(.16,1,.3,1)" }} />
      <text x={size / 2} y={size / 2 + 5} textAnchor="middle" fill={T.fog} fontSize="11" fontWeight="600" fontFamily="DM Sans">{Math.round(pct * 100)}%</text>
    </svg>
  );
};

const GarmentSVG = ({ type, c1 = "#E8607A", c2 = "#C9A96E" }) => {
  const views = {
    lehenga: <svg viewBox="0 0 120 160" fill="none" width="100%" height="100%">
      <path d="M60 40C42 40 28 48 22 60L8 160H112L98 60C92 48 78 40 60 40Z" fill={c1} opacity="0.9" />
      <path d="M60 40C50 40 42 44 38 50L28 160H92L82 50C78 44 70 40 60 40Z" fill="rgba(0,0,0,0.1)" />
      <rect x="36" y="30" width="48" height="16" rx="6" fill={c2} />
      <path d="M8 148Q30 140 60 148Q90 140 112 148" stroke={c2} strokeWidth="1.5" fill="none" opacity="0.7" strokeLinecap="round" />
      {[0,1,2,3,4].map(i => <circle key={i} cx={18+i*19} cy={110} r={3} fill="rgba(255,255,255,0.18)" />)}
    </svg>,
    tshirt: <svg viewBox="0 0 120 130" fill="none" width="100%" height="100%">
      <path d="M40 12L8 36L20 52L32 44L32 120L88 120L88 44L100 52L112 36L80 12C77 24 43 24 40 12Z" fill={c1} opacity="0.9" />
      <circle cx="60" cy="72" r="14" fill={c2} opacity="0.3" />
    </svg>,
    saree: <svg viewBox="0 0 100 170" fill="none" width="100%" height="100%">
      <path d="M50 0C68 14 80 40 76 70C72 100 88 115 84 145C82 160 70 170 55 170L45 170C30 170 18 160 16 145C12 115 28 100 24 70C20 40 32 14 50 0Z" fill={c1} opacity="0.85" />
      <path d="M50 0C42 18 38 40 42 70C46 100 36 118 40 145L45 170L55 170L60 145C64 118 54 100 58 70C62 40 58 18 50 0Z" fill={c2} opacity="0.4" />
      {[0,1,2,3,4,5].map(i => <circle key={i} cx={17+i*13} cy={150} r={3} fill="rgba(255,255,255,0.25)" />)}
    </svg>,
    sherwani: <svg viewBox="0 0 120 160" fill="none" width="100%" height="100%">
      <path d="M35 20L15 50L28 62L35 55L35 155L85 155L85 55L92 62L105 50L85 20C82 28 38 28 35 20Z" fill={c1} opacity="0.9" />
      <line x1="60" y1="30" x2="60" y2="155" stroke={c2} strokeWidth="2" opacity="0.5" />
      {[0,1,2,3,4].map(i => <circle key={i} cx={60} cy={50+i*18} r={2.5} fill={c2} />)}
    </svg>,
    kurti: <svg viewBox="0 0 110 150" fill="none" width="100%" height="100%">
      <path d="M35 15L10 45L25 58L35 50L35 145L75 145L75 50L85 58L100 45L75 15C72 25 38 25 35 15Z" fill={c1} opacity="0.88" />
      <line x1="55" y1="25" x2="55" y2="60" stroke={c2} strokeWidth="2" opacity="0.6" />
    </svg>,
  };
  return <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center", padding:14 }}>{views[type] || views.tshirt}</div>;
};

// ---------- MOCK DATA ----------
const DESIGNS = [
  { id:1, name:"Bridal Lehenga Set", cat:"Women", type:"lehenga", c1:"#C9536A", c2:"#C9A96E", status:"Published", views:234, updatedAt:"2h ago", starred:true },
  { id:2, name:"Summer Kurti", cat:"Women", type:"kurti", c1:"#5DB8A8", c2:"#2A8070", status:"Draft", views:45, updatedAt:"1d ago", starred:false },
  { id:3, name:"Men's Sherwani", cat:"Men", type:"sherwani", c1:"#4A6FA5", c2:"#C9A96E", status:"Published", views:189, updatedAt:"3d ago", starred:true },
  { id:4, name:"Wedding Saree", cat:"Women", type:"saree", c1:"#9B6E9B", c2:"#C9A96E", status:"Draft", views:12, updatedAt:"5d ago", starred:false },
  { id:5, name:"Festive Kurta", cat:"Men", type:"tshirt", c1:"#E8906A", c2:"#8B4513", status:"Published", views:301, updatedAt:"1w ago", starred:false },
  { id:6, name:"Kids Lehenga", cat:"Kids", type:"lehenga", c1:"#E8A0BF", c2:"#C860A0", status:"Draft", views:28, updatedAt:"1w ago", starred:false },
];

const TEMPLATES = [
  { id:1, name:"Bridal Lehenga", cat:"Women", type:"lehenga", c1:"#C9536A", c2:"#C9A96E", premium:false, uses:4821 },
  { id:2, name:"Silk Saree", cat:"Women", type:"saree", c1:"#9B6E9B", c2:"#C9A96E", premium:false, uses:3210 },
  { id:3, name:"Anarkali Suit", cat:"Women", type:"kurti", c1:"#D4A056", c2:"#8B5E0A", premium:true, uses:2100 },
  { id:4, name:"Sherwani Classic", cat:"Men", type:"sherwani", c1:"#1E3A5F", c2:"#C9A96E", premium:false, uses:3800 },
  { id:5, name:"Nehru Jacket", cat:"Men", type:"tshirt", c1:"#2D5016", c2:"#C9A96E", premium:true, uses:1450 },
  { id:6, name:"Kurta Pajama", cat:"Men", type:"kurti", c1:"#5B4E9E", c2:"#C9A96E", premium:false, uses:5200 },
  { id:7, name:"Kids Party Frock", cat:"Kids", type:"lehenga", c1:"#E8A0BF", c2:"#FF69B4", premium:false, uses:980 },
  { id:8, name:"Kids Dhoti Kurta", cat:"Kids", type:"kurti", c1:"#F4C44C", c2:"#E8906A", premium:false, uses:760 },
];

const ORDERS = [
  { id:"FF-2841", design:"Bridal Lehenga Set", tailor:"Rajan Tailors", status:"Shipped", amount:3200, date:"Jun 10" },
  { id:"FF-2756", design:"Silk Sherwani", tailor:"Mumbai Stitch Co.", status:"In Production", amount:2800, date:"Jun 6" },
  { id:"FF-2701", design:"Summer Kurti", tailor:"Fashion Hub", status:"Delivered", amount:850, date:"May 28" },
];

const ACTIVITY = [
  { icon:"✦", color:T.rose, msg:"Created \"Bridal Lehenga Set\"", time:"2h ago" },
  { icon:"⇪", color:T.teal, msg:"Exported tech pack as PDF", time:"5h ago" },
  { icon:"⚡", color:T.purple, msg:"AI generated 4 outfit concepts", time:"Yesterday" },
  { icon:"⊡", color:T.champagne, msg:"Used Silk Saree template", time:"2 days ago" },
  { icon:"📦", color:T.teal, msg:"Order #FF-2841 shipped", time:"3 days ago" },
];

const STATS = [
  { label:"Total Designs", value:24, change:6, sparkData:[4,6,5,8,7,9,11,10,14,18,20,24], color:T.rose },
  { label:"AI Credits Used", value:23, suffix:"/50", sparkData:[2,5,8,10,12,14,17,19,20,22,23,23], color:T.purple, noTrend:true },
  { label:"Design Views", value:809, change:18, sparkData:[120,145,190,210,280,340,420,510,620,700,770,809], color:T.teal },
  { label:"Tailor Orders", value:3, change:1, sparkData:[0,0,1,1,1,1,2,2,2,2,3,3], color:T.champagne },
];

// ---------- EDITOR REDUCER ----------
let _eid = 50;
const uid = () => ++_eid;

const INIT_ELEMENTS = [
  { id:1, type:"rect", x:120, y:60, w:200, h:260, fill:"#C9536A", stroke:"none", sw:0, opacity:100, rot:0, locked:false, visible:true, name:"Base Garment", rx:10 },
  { id:2, type:"rect", x:148, y:50, w:144, h:20, fill:"#C9A96E", stroke:"none", sw:0, opacity:100, rot:0, locked:false, visible:true, name:"Waistband", rx:6 },
  { id:3, type:"circle", x:168, y:180, w:84, h:84, fill:"rgba(255,255,255,0.07)", stroke:"#C9A96E", sw:1.5, opacity:100, rot:0, locked:false, visible:true, name:"Embroidery" },
  { id:4, type:"text", x:148, y:290, w:144, h:32, fill:"#C9A96E", stroke:"none", sw:0, opacity:80, rot:0, locked:false, visible:true, name:"Label", content:"FASHIONFLOW", fs:10, fw:"700", ls:3 },
  { id:5, type:"rect", x:120, y:310, w:200, h:12, fill:"rgba(201,169,110,0.25)", stroke:"#C9A96E", sw:1, opacity:100, rot:0, locked:false, visible:true, name:"Hem Border", rx:0 },
];

const INIT_EDITOR_STATE = { elements: INIT_ELEMENTS, selected: null, history: [INIT_ELEMENTS], histIdx: 0 };

function editorReducer(state, action) {
  const commit = (els) => {
    const hist = state.history.slice(0, state.histIdx + 1);
    return { ...state, elements: els, history: [...hist, els], histIdx: hist.length };
  };
  switch (action.type) {
    case "SELECT": return { ...state, selected: action.id };
    case "DESELECT": return { ...state, selected: null };
    case "UPDATE": return commit(state.elements.map(e => e.id === action.id ? { ...e, ...action.patch } : e));
    case "ADD": return { ...commit([...state.elements, action.el]), selected: action.el.id };
    case "DELETE": return { ...commit(state.elements.filter(e => e.id !== action.id)), selected: null };
    case "DUPLICATE": {
      const orig = state.elements.find(e => e.id === action.id);
      if (!orig) return state;
      const clone = { ...orig, id: uid(), x: orig.x + 16, y: orig.y + 16, name: orig.name + " copy" };
      return { ...commit([...state.elements, clone]), selected: clone.id };
    }
    case "REORDER": {
      const els = [...state.elements];
      const i = els.findIndex(e => e.id === action.id);
      if (action.dir === "up" && i < els.length - 1) [els[i], els[i+1]] = [els[i+1], els[i]];
      if (action.dir === "down" && i > 0) [els[i], els[i-1]] = [els[i-1], els[i]];
      return commit(els);
    }
    case "UNDO": if (state.histIdx <= 0) return state; return { ...state, elements: state.history[state.histIdx - 1], histIdx: state.histIdx - 1, selected: null };
    case "REDO": if (state.histIdx >= state.history.length - 1) return state; return { ...state, elements: state.history[state.histIdx + 1], histIdx: state.histIdx + 1 };
    default: return state;
  }
}

/* ============================================================
   LANDING PAGE MODULE
   ============================================================ */

const ThreadCanvas = () => (
  <svg viewBox="0 0 480 320" fill="none" style={{ position:"absolute", inset:0, width:"100%", height:"100%", pointerEvents:"none" }} aria-hidden>
    <path d="M40 280C80 200,140 240,180 160C220 80,260 120,300 80C340 40,400 100,440 60" stroke={T.rose} strokeWidth="1.5" strokeDasharray="600" strokeDashoffset="600" strokeLinecap="round" opacity="0.6" style={{ animation:"draw-path 2.4s cubic-bezier(.16,1,.3,1) .3s forwards" }} />
    <path d="M20 200C60 160,100 180,150 140C200 100,240 130,290 100C340 70,390 110,460 80" stroke={T.champagne} strokeWidth="1" strokeDasharray="600" strokeDashoffset="600" strokeLinecap="round" opacity="0.4" style={{ animation:"draw-path 2.8s cubic-bezier(.16,1,.3,1) .6s forwards" }} />
    <path d="M60 310C110 270,160 290,220 250C280 210,330 240,390 200C420 185,450 200,470 180" stroke="rgba(247,245,242,0.15)" strokeWidth="1" strokeDasharray="600" strokeDashoffset="600" strokeLinecap="round" style={{ animation:"draw-path 3.2s cubic-bezier(.16,1,.3,1) .9s forwards" }} />
  </svg>
);

const Navbar = ({ onNav }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, transition:"all .4s ease",
      background: scrolled ? "rgba(8,8,16,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? `1px solid ${T.glassBorder}` : "1px solid transparent" }}>
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:68 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }} onClick={() => onNav("landing")}>
          <div style={{ width:34, height:34, borderRadius:10, background:`linear-gradient(135deg,${T.rose},${T.champagne})`, display:"flex", alignItems:"center", justifyContent:"center" }}>{IC.Scissors}</div>
          <span className="ff" style={{ fontSize:20, fontWeight:600, color:T.fog }}>FashionFlow<span style={{ color:T.rose }}> AI</span></span>
        </div>
        <div className="hide-mobile" style={{ display:"flex", alignItems:"center", gap:8 }}>
          {["Features","Templates","Pricing","FAQ"].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ color:T.slate, fontSize:14, textDecoration:"none", padding:"6px 14px", borderRadius:8 }}>{l}</a>
          ))}
        </div>
        <div className="hide-mobile" style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={() => onNav("signin")} className="btn btn-ghost" style={{ fontSize:14 }}>Sign in</button>
          <button onClick={() => onNav("signup")} className="btn btn-primary" style={{ fontSize:14 }}>Start free</button>
        </div>
        <button onClick={() => setMobileOpen(!mobileOpen)} style={{ display:"none", background:"none", border:"none", color:T.fog }} className="mobile-nav-toggle">{IC.Menu}</button>
      </div>
      {mobileOpen && (
        <div style={{ background:"rgba(8,8,16,0.97)", borderTop:`1px solid ${T.glassBorder}`, padding:20, display:"flex", flexDirection:"column", gap:12 }}>
          {["Features","Templates","Pricing","FAQ"].map(l => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMobileOpen(false)} style={{ color:T.fog, fontSize:16, textDecoration:"none", padding:"10px 0", borderBottom:`1px solid ${T.glassBorder}` }}>{l}</a>)}
          <div style={{ display:"flex", gap:12, marginTop:8 }}>
            <button onClick={() => onNav("signin")} className="btn btn-ghost" style={{ flex:1, justifyContent:"center" }}>Sign in</button>
            <button onClick={() => onNav("signup")} className="btn btn-primary" style={{ flex:1, justifyContent:"center" }}>Start free</button>
          </div>
        </div>
      )}
    </nav>
  );
};

const EditorMockup = () => {
  const [activeColor, setActiveColor] = useState(0);
  const colors = [T.rose, T.champagne, T.purple, T.teal, "#E8906A"];
  return (
    <div style={{ display:"flex", height:420, overflow:"hidden", background:T.inkSoft }}>
      <div style={{ width:200, borderRight:`1px solid ${T.glassBorder}`, padding:16, display:"none" }} className="hide-mobile" />
      <div style={{ flex:1, position:"relative", background:"linear-gradient(135deg,#1a1a2e,#16162a)", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle,rgba(255,255,255,0.06) 1px,transparent 1px)", backgroundSize:"28px 28px" }} />
        <div style={{ position:"relative", animation:"float 6s ease-in-out infinite" }}>
          <svg width="180" height="250" viewBox="0 0 200 280" fill="none">
            <path d="M100 60C70 60 45 70 35 90L10 280L190 280L165 90C155 70 130 60 100 60Z" fill={colors[activeColor]} opacity="0.9" />
            <rect x="55" y="50" width="90" height="20" rx="8" fill={T.champagne} />
            {[0,1,2,3,4].map(i => <circle key={i} cx={20+i*36} cy={180} r={3} fill="rgba(255,255,255,0.15)" />)}
          </svg>
        </div>
        <div style={{ position:"absolute", top:16, right:16, background:"rgba(232,96,122,0.12)", border:"1px solid rgba(232,96,122,0.3)", borderRadius:12, padding:"10px 14px", maxWidth:160, fontSize:11, color:T.fog }}>
          <div style={{ color:T.rose, fontWeight:600, marginBottom:4, fontSize:10 }}>✦ AI Suggestion</div>
          Add golden zardozi embroidery at hem
        </div>
        <div style={{ position:"absolute", bottom:14, left:"50%", transform:"translateX(-50%)", display:"flex", gap:8, background:"rgba(8,8,16,0.8)", borderRadius:10, padding:8 }}>
          {colors.map((c,i) => <div key={c} onClick={() => setActiveColor(i)} style={{ width:22,height:22,borderRadius:6,background:c,cursor:"pointer",border:activeColor===i?`2px solid #fff`:"2px solid transparent" }} />)}
        </div>
      </div>
    </div>
  );
};

const Hero = ({ onNav }) => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 100); return () => clearTimeout(t); }, []);
  return (
    <section style={{ minHeight:"100vh", position:"relative", display:"flex", alignItems:"center", overflow:"hidden", background:`radial-gradient(ellipse 80% 60% at 50% 0%,rgba(232,96,122,0.08) 0%,${T.ink} 60%)` }}>
      <ThreadCanvas />
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"100px 24px 80px", position:"relative", zIndex:2, width:"100%" }}>
        <div style={{ maxWidth:780, margin:"0 auto", textAlign:"center" }}>
          <div style={{ opacity:loaded?1:0, transform:loaded?"translateY(0)":"translateY(16px)", transition:"all .6s cubic-bezier(.16,1,.3,1) .1s", marginBottom:28 }}>
            <span className="tag tag-rose"><span className="notification-dot" />Now in open beta · 2,400+ designers</span>
          </div>
          <h1 className="ff" style={{ fontSize:"clamp(40px,8vw,88px)", fontWeight:300, lineHeight:1.05, letterSpacing:"-0.02em", color:T.fog, marginBottom:12,
            opacity:loaded?1:0, transform:loaded?"translateY(0)":"translateY(24px)", transition:"all .7s cubic-bezier(.16,1,.3,1) .2s" }}>
            Design clothing<br/><em className="gradient-text" style={{ fontStyle:"italic", fontWeight:400 }}>like a couturier.</em>
          </h1>
          <p style={{ fontSize:"clamp(15px,2vw,19px)", color:T.slate, lineHeight:1.65, marginBottom:40, maxWidth:520, margin:"0 auto 40px",
            opacity:loaded?1:0, transform:loaded?"translateY(0)":"translateY(20px)", transition:"all .7s cubic-bezier(.16,1,.3,1) .35s" }}>
            The AI-powered design studio for fashion creators, independent tailors, and anyone who's ever imagined their perfect outfit.
          </p>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap",
            opacity:loaded?1:0, transform:loaded?"translateY(0)":"translateY(16px)", transition:"all .7s cubic-bezier(.16,1,.3,1) .5s" }}>
            <button onClick={() => onNav("signup")} className="btn btn-primary" style={{ fontSize:16, padding:"15px 36px" }}>Start designing free {IC.Arrow}</button>
            <button onClick={() => onNav("editor")} className="btn btn-ghost" style={{ fontSize:16, padding:"14px 30px" }}>Try the editor</button>
          </div>
          <div style={{ marginTop:50, display:"flex", alignItems:"center", justifyContent:"center", gap:32, flexWrap:"wrap", opacity:loaded?1:0, transition:"opacity .7s ease .75s" }}>
            {[{n:"50K+",l:"Designs created"},{n:"2,400+",l:"Active designers"},{n:"4.9★",l:"Average rating"}].map(({n,l}) => (
              <div key={n} style={{ textAlign:"center" }}>
                <div className="ff" style={{ fontSize:24, fontWeight:500, color:T.fog }}>{n}</div>
                <div style={{ fontSize:12, color:T.slate, marginTop:2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop:64, borderRadius:24, border:`1px solid ${T.glassBorder}`, overflow:"hidden", background:"rgba(255,255,255,0.03)",
          opacity:loaded?1:0, transform:loaded?"translateY(0) scale(1)":"translateY(30px) scale(.98)", transition:"all .9s cubic-bezier(.16,1,.3,1) .7s",
          boxShadow:"0 40px 120px rgba(0,0,0,0.5)" }}>
          <div style={{ padding:"14px 20px", background:"rgba(255,255,255,0.04)", borderBottom:`1px solid ${T.glassBorder}`, display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ display:"flex", gap:6 }}>{[T.roseDim,"#F5A623","#4ADE80"].map(c => <div key={c} style={{ width:10,height:10,borderRadius:"50%",background:c }} />)}</div>
            <div style={{ flex:1, background:"rgba(255,255,255,0.06)", borderRadius:6, padding:"5px 14px", fontSize:12, color:T.slate, maxWidth:300, margin:"0 auto", textAlign:"center" }}>fashionflow.ai/editor/new-design</div>
          </div>
          <EditorMockup />
        </div>
      </div>
    </section>
  );
};

const TickerStrip = () => {
  const items = ["Sarees","Lehengas","Kurtis","Bridal Wear","Menswear","Kids Wear","Indo-Western","Embroidery","Zardozi","Bandhani","Tech Packs","3D Preview","AI Design"];
  const doubled = [...items, ...items];
  return (
    <div style={{ borderTop:`1px solid ${T.glassBorder}`, borderBottom:`1px solid ${T.glassBorder}`, padding:"14px 0", overflow:"hidden", background:"rgba(255,255,255,0.02)" }}>
      <div className="ticker-track">{doubled.map((item,i) => (
        <div key={i} style={{ display:"flex", alignItems:"center", flexShrink:0 }}>
          <span style={{ fontSize:13, color:T.slate, padding:"0 20px", whiteSpace:"nowrap" }}>{item}</span>
          <span style={{ color:T.rose, fontSize:8 }}>✦</span>
        </div>
      ))}</div>
    </div>
  );
};

const Features = () => {
  const features = [
    { icon:IC.Wand, tag:"AI-Powered", title:"Describe it. See it.", desc:"Type any outfit in plain language and watch AI render concept art in seconds.", color:T.rose },
    { icon:IC.Layers, tag:"Design Editor", title:"A canvas built for clothes.", desc:"Every tool, panel, and shortcut designed around garments, not generic graphics.", color:T.champagne },
    { icon:IC.Cube, tag:"3D Visualizer", title:"Wear it before you stitch it.", desc:"Apply your 2D design to a 3D mannequin. Spin it 360°, check the drape.", color:T.purple },
    { icon:IC.Package, tag:"Tailor Connect", title:"From design to doorstep.", desc:"Submit designs to verified tailors, get quotes, pay securely, track orders.", color:T.teal },
    { icon:IC.Export, tag:"Tech Packs", title:"Professional specs. Instant.", desc:"Generate industry-standard tech packs with measurements and materials.", color:T.rose },
    { icon:IC.Palette, tag:"AI Palette", title:"Color is a conversation.", desc:"Get AI-curated color palettes tuned to season, trend, and occasion.", color:T.champagne },
  ];
  return (
    <section id="features" style={{ padding:"100px 0", background:T.ink }}>
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px" }}>
        <div style={{ textAlign:"center", marginBottom:60 }}>
          <span className="tag tag-slate">Features</span>
          <h2 className="ff reveal" style={{ fontSize:"clamp(32px,5vw,56px)", fontWeight:300, lineHeight:1.1, color:T.fog, marginTop:20 }}>
            Everything a fashion creator needs.<br/><em style={{ fontStyle:"italic", color:T.slate }}>Nothing they don't.</em>
          </h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:2 }}>
          {features.map(({ icon, tag, title, desc, color }, i) => (
            <div key={title} className="reveal" style={{ transitionDelay:`${i*0.06}s`, padding:30, border:`1px solid ${T.glassBorder}` }}>
              <div style={{ width:44, height:44, borderRadius:12, background:`${color}18`, color, border:`1px solid ${color}30`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:18 }}>{icon}</div>
              <div className="tag" style={{ background:`${color}10`, color, border:`1px solid ${color}20`, marginBottom:12 }}>{tag}</div>
              <h3 className="ff" style={{ fontSize:22, fontWeight:400, color:T.fog, marginBottom:10 }}>{title}</h3>
              <p style={{ fontSize:14, color:T.slate, lineHeight:1.7 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TemplatesSection = ({ onNav }) => {
  const [active, setActive] = useState("Women");
  const grouped = { Women: TEMPLATES.filter(t=>t.cat==="Women"), Men: TEMPLATES.filter(t=>t.cat==="Men"), Kids: TEMPLATES.filter(t=>t.cat==="Kids") };
  return (
    <section id="templates" style={{ padding:"100px 0", background:T.fog }}>
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px" }}>
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <span className="tag tag-rose" style={{ background:"rgba(232,96,122,0.1)", borderColor:"rgba(232,96,122,0.2)" }}>Template Library</span>
          <h2 className="ff reveal" style={{ fontSize:"clamp(32px,4.5vw,52px)", fontWeight:300, color:T.ink, marginTop:20 }}>200+ ready-to-edit<br/><em style={{ fontStyle:"italic", color:T.slate }}>fashion templates.</em></h2>
        </div>
        <div style={{ display:"flex", justifyContent:"center", gap:8, marginBottom:36 }}>
          {Object.keys(grouped).map(cat => (
            <button key={cat} onClick={() => setActive(cat)} style={{ padding:"10px 24px", borderRadius:100, fontSize:14, border: active===cat?"none":`1px solid rgba(8,8,16,0.15)`, background: active===cat?T.ink:"transparent", color: active===cat?T.fog:T.slate, cursor:"pointer" }}>{cat}</button>
          ))}
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:16 }}>
          {grouped[active].map(({ id, name, type, c1, c2, premium }) => (
            <div key={id} onClick={() => onNav("editor")} style={{ borderRadius:16, overflow:"hidden", cursor:"pointer", border:"1px solid rgba(8,8,16,0.08)", background:T.white }}>
              <div style={{ height:150, background:`${c1}18`, position:"relative" }}><GarmentSVG type={type} c1={c1} c2={c2} />
                {premium && <span style={{ position:"absolute", top:10, right:10, fontSize:9, padding:"3px 8px", borderRadius:100, background:T.champagne, color:T.ink, fontWeight:600 }}>Premium</span>}
              </div>
              <div style={{ padding:"12px 14px" }}><p style={{ fontSize:13, fontWeight:500, color:T.ink }}>{name}</p><p style={{ fontSize:11, color:T.slate, marginTop:4 }}>{grouped[active].find(t=>t.id===id)?.uses.toLocaleString()} uses</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const items = [
    { name:"Ananya Sharma", role:"Fashion Student, NIFT Delhi", text:"I used to spend hours in CLO 3D for a basic preview. FashionFlow gave me a 3D view in under 5 minutes.", avatar:"A" },
    { name:"Rajan Mehta", role:"Master Tailor, Mumbai", text:"Clients used to send random WhatsApp screenshots. Now they send proper tech packs. No more confusion.", avatar:"R" },
    { name:"Divya Krishnan", role:"Bridal Boutique Owner, Bangalore", text:"We saved ₹40,000 on design software in month one. The AI color palette tool alone is worth it.", avatar:"D" },
    { name:"Karan Joshi", role:"D2C Menswear Brand, Surat", text:"Template system cut our lookbook time from 3 days to 4 hours. The tech pack PDF is flawless.", avatar:"K" },
    { name:"Preethi Nair", role:"Home Stitcher, Kochi", text:"I'm not a designer. The AI explained everything, I just picked colors and clicked. Came out perfect.", avatar:"P" },
    { name:"Nisha Agarwal", role:"Fashion Influencer, 280K followers", text:"3D preview in my pitch deck tripled my brand collaboration acceptance rate.", avatar:"N" },
  ];
  return (
    <section style={{ padding:"100px 0", background:T.inkSoft }}>
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px" }}>
        <div style={{ textAlign:"center", marginBottom:52 }}>
          <span className="tag tag-gold">Testimonials</span>
          <h2 className="ff reveal" style={{ fontSize:"clamp(32px,4.5vw,48px)", fontWeight:300, color:T.fog, marginTop:20 }}>Designers, tailors, and dreamers<br/><em style={{ fontStyle:"italic", color:T.slate }}>already trust FashionFlow.</em></h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:20 }}>
          {items.map(({ name, role, text, avatar }, i) => (
            <div key={name} className="glass-card reveal" style={{ padding:26, transitionDelay:`${i*0.06}s` }}>
              <div style={{ display:"flex", gap:2, marginBottom:14, color:T.champagne }}>{Array(5).fill(0).map((_,i) => <span key={i}>★</span>)}</div>
              <p style={{ fontSize:14, color:T.fog, lineHeight:1.7, marginBottom:18 }}>"{text}"</p>
              <div style={{ display:"flex", alignItems:"center", gap:12, borderTop:`1px solid ${T.glassBorder}`, paddingTop:14 }}>
                <div style={{ width:36, height:36, borderRadius:"50%", background:`linear-gradient(135deg,${T.rose},${T.champagne})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:600, color:"#fff" }}>{avatar}</div>
                <div><div style={{ fontSize:13, fontWeight:500, color:T.fog }}>{name}</div><div style={{ fontSize:11, color:T.slate, marginTop:2 }}>{role}</div></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = ({ onNav, embedded }) => {
  const [annual, setAnnual] = useState(true);
  const plans = [
    { name:"Free", price:{monthly:0,annual:0}, desc:"Perfect for beginners.", features:[["5 designs/month",1],["50 templates",1],["PNG/JPG export",1],["AI generation",0],["3D visualizer",0],["Tech packs",0],["Tailor Connect",0]], cta:"Get started free", style:"ghost" },
    { name:"Pro", price:{monthly:799,annual:599}, desc:"For serious designers.", featured:true, badge:"Most popular", features:[["Unlimited designs",1],["200+ templates",1],["All export formats",1],["50 AI generations/mo",1],["3D visualizer",1],["Tech pack PDF",1],["Tailor Connect",0]], cta:"Start Pro trial", style:"primary" },
    { name:"Premium", price:{monthly:1999,annual:1499}, desc:"For studios & power users.", features:[["Everything in Pro",1],["200 AI generations/mo",1],["Priority 3D rendering",1],["Tailor Connect unlimited",1],["Team (5 seats)",1],["Brand kit",1],["Dedicated support",1]], cta:"Start Premium trial", style:"gold" },
  ];
  return (
    <section id="pricing" style={{ padding: embedded?"0":"100px 0", background:T.ink }}>
      <div style={{ maxWidth:1000, margin:"0 auto", padding:"0 24px" }}>
        {!embedded && (
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <span className="tag tag-rose">Pricing</span>
            <h2 className="ff reveal" style={{ fontSize:"clamp(32px,4.5vw,52px)", fontWeight:300, color:T.fog, marginTop:20, marginBottom:20 }}>Fair pricing.<br/><em style={{ fontStyle:"italic", color:T.slate }}>No surprises.</em></h2>
          </div>
        )}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:12, marginBottom:40 }}>
          <span style={{ fontSize:14, color: !annual?T.fog:T.slate }}>Monthly</span>
          <button onClick={() => setAnnual(!annual)} style={{ width:52, height:28, borderRadius:100, border:"none", cursor:"pointer", background: annual?T.rose:"rgba(255,255,255,0.15)", position:"relative" }}>
            <div style={{ position:"absolute", top:3, left: annual?"calc(100% - 25px)":3, width:22, height:22, borderRadius:"50%", background:"#fff", transition:"left .3s ease" }} />
          </button>
          <span style={{ fontSize:14, color: annual?T.fog:T.slate }}>Annual <span style={{ fontSize:11, color:T.rose, fontWeight:600 }}>Save 25%</span></span>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:20 }}>
          {plans.map(({ name, price, desc, featured, badge, features, cta, style }) => (
            <div key={name} className="glass-card pricing-card" style={{ padding:28, position:"relative", background: featured?"rgba(232,96,122,0.05)":T.glass, border: featured?"1px solid rgba(232,96,122,0.3)":`1px solid ${T.glassBorder}` }}>
              {badge && <div style={{ position:"absolute", top:-12, left:"50%", transform:"translateX(-50%)", background:T.rose, color:"#fff", fontSize:11, fontWeight:600, padding:"4px 14px", borderRadius:100 }}>{badge}</div>}
              <div style={{ fontSize:13, fontWeight:500, color: featured?T.rose:T.slate, marginBottom:6 }}>{name}</div>
              <div className="ff" style={{ marginBottom:6 }}>
                <span style={{ fontSize:"clamp(32px,5vw,44px)", fontWeight:400, color:T.fog }}>{price[annual?"annual":"monthly"]===0?"Free":`₹${price[annual?"annual":"monthly"]}`}</span>
                {price[annual?"annual":"monthly"]>0 && <span style={{ fontSize:14, color:T.slate }}>/mo</span>}
              </div>
              <p style={{ fontSize:13, color:T.slate, marginBottom:24 }}>{desc}</p>
              <div style={{ marginBottom:24, display:"flex", flexDirection:"column", gap:9 }}>
                {features.map(([txt,ok]) => (
                  <div key={txt} style={{ display:"flex", alignItems:"center", gap:9 }}>
                    <div style={{ width:17,height:17,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",background: ok?"rgba(232,96,122,0.15)":"rgba(255,255,255,0.05)",color: ok?T.rose:T.slate }}>{ok?IC.Check:IC.X}</div>
                    <span style={{ fontSize:13, color: ok?T.fog:T.slate }}>{txt}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => onNav && onNav("dashboard")} className={`btn btn-${style}`} style={{ width:"100%", justifyContent:"center" }}>{cta}</button>
            </div>
          ))}
        </div>
        {!embedded && <p style={{ textAlign:"center", fontSize:12, color:T.slate, marginTop:28 }}>All prices in INR. Billed via Razorpay. Cancel anytime.</p>}
      </div>
    </section>
  );
};

const FAQ = () => {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q:"Do I need design experience?", a:"Not at all. FashionFlow was built for people without design backgrounds. The AI assistant can generate outfit concepts from plain text, and templates are editable with simple point-and-click tools." },
    { q:"How does the 3D visualizer work?", a:"Click '3D View' and FashionFlow applies your 2D design as a texture onto a realistic mannequin. Rotate it 360°, zoom in, and check the drape — directly in your browser." },
    { q:"Can I use FashionFlow commercially?", a:"Yes. All plans, including Free, grant full commercial rights to designs you create. Your designs are yours." },
    { q:"How does Tailor Connect work?", a:"Available on Premium, submit your design with measurements to verified tailors. Get quotes within 24 hours, pay securely, track delivery." },
    { q:"What's an AI Credit?", a:"Each AI generation uses 1 credit. Free gets 10/month, Pro gets 50, Premium gets 200. Credits reset monthly." },
    { q:"Is my data secure?", a:"Designs are stored encrypted, payments processed via Razorpay's PCI-compliant gateway, and we never sell your data." },
  ];
  return (
    <section id="faq" style={{ padding:"100px 0", background:T.inkSoft }}>
      <div style={{ maxWidth:740, margin:"0 auto", padding:"0 24px" }}>
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <span className="tag tag-slate">FAQ</span>
          <h2 className="ff reveal" style={{ fontSize:"clamp(32px,4.5vw,48px)", fontWeight:300, color:T.fog, marginTop:20 }}>Questions we<br/><em style={{ fontStyle:"italic", color:T.slate }}>actually get asked.</em></h2>
        </div>
        {faqs.map(({ q, a }, i) => (
          <div key={i} style={{ borderBottom:`1px solid ${T.glassBorder}` }}>
            <button onClick={() => setOpen(open===i?null:i)} style={{ width:"100%", background:"none", border:"none", cursor:"pointer", padding:"20px 0", display:"flex", alignItems:"center", justifyContent:"space-between", gap:20, textAlign:"left" }}>
              <span style={{ fontSize:16, color:T.fog }}>{q}</span>
              <div style={{ transform: open===i?"rotate(180deg)":"rotate(0)", transition:"transform .3s ease", color:T.slate, flexShrink:0 }}>{IC.ChevDown}</div>
            </button>
            <div className={`faq-body ${open===i?"open":""}`}><p style={{ fontSize:14, color:T.slate, lineHeight:1.75, paddingBottom:20 }}>{a}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
};

const CTASection = ({ onNav }) => (
  <section style={{ padding:"110px 0", background:`radial-gradient(ellipse 70% 80% at 50% 50%,rgba(232,96,122,0.12) 0%,${T.ink} 70%)`, position:"relative" }}>
    <ThreadCanvas />
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px", textAlign:"center", position:"relative", zIndex:2 }}>
      <span className="tag tag-gold">Start Today</span>
      <h2 className="ff reveal" style={{ fontSize:"clamp(36px,6vw,72px)", fontWeight:300, lineHeight:1.05, color:T.fog, marginTop:20, marginBottom:20 }}>
        Your next collection<br/><em className="gradient-text" style={{ fontStyle:"italic", fontWeight:400 }}>starts with one prompt.</em>
      </h2>
      <p style={{ fontSize:18, color:T.slate, marginBottom:40, maxWidth:460, margin:"0 auto 40px" }}>Join 2,400+ designers already using FashionFlow AI. Free to start.</p>
      <button onClick={() => onNav("signup")} className="btn btn-gold" style={{ fontSize:16 }}>Start designing free {IC.Arrow}</button>
    </div>
  </section>
);

const Footer = () => (
  <footer style={{ background:T.ink, borderTop:`1px solid ${T.glassBorder}`, padding:"50px 0 32px" }}>
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px" }}>
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:36, marginBottom:44 }} className="grid-responsive">
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
            <div style={{ width:30,height:30,borderRadius:9,background:`linear-gradient(135deg,${T.rose},${T.champagne})`,display:"flex",alignItems:"center",justifyContent:"center" }}>{IC.Scissors}</div>
            <span className="ff" style={{ fontSize:17, fontWeight:600, color:T.fog }}>FashionFlow <span style={{ color:T.rose }}>AI</span></span>
          </div>
          <p style={{ fontSize:13, color:T.slate, lineHeight:1.7, maxWidth:260 }}>The world's most intuitive fashion design platform, built for designers and tailors across India.</p>
        </div>
        {[{title:"Product",links:["Features","Templates","Pricing"]},{title:"Company",links:["About","Blog","Careers"]},{title:"Legal",links:["Privacy","Terms","Refunds"]}].map(({title,links}) => (
          <div key={title}>
            <h4 style={{ fontSize:12, fontWeight:600, color:T.fogDim, letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:14 }}>{title}</h4>
            <div style={{ display:"flex", flexDirection:"column", gap:9 }}>{links.map(l => <a key={l} href="#" style={{ fontSize:13, color:T.slate, textDecoration:"none" }}>{l}</a>)}</div>
          </div>
        ))}
      </div>
      <div className="divider" style={{ marginBottom:24 }} />
      <p style={{ fontSize:12, color:T.slate, textAlign:"center" }}>© 2026 FashionFlow AI. Made with ✦ in India.</p>
    </div>
  </footer>
);

const LandingPage = ({ onNav }) => {
  useScrollReveal();
  return (
    <>
      <Navbar onNav={onNav} />
      <main>
        <Hero onNav={onNav} />
        <TickerStrip />
        <Features />
        <TemplatesSection onNav={onNav} />
        <Testimonials />
        <Pricing onNav={onNav} />
        <FAQ />
        <CTASection onNav={onNav} />
      </main>
      <Footer />
    </>
  );
};

/* ============================================================
   AUTH MODULE
   ============================================================ */

const AuthPage = ({ mode, onNav }) => {
  const [isSignup, setIsSignup] = useState(mode === "signup");
  const [step, setStep] = useState("form");
  const [loading, setLoading] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onNav("onboarding"); }, 1200);
  };

  return (
    <div style={{ minHeight:"100vh", display:"flex", background:T.ink }}>
      {/* Left brand panel */}
      <div className="hide-mobile" style={{ flex:1, position:"relative", overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center", background:`radial-gradient(ellipse 80% 60% at 50% 30%,rgba(232,96,122,0.12) 0%,${T.ink} 70%)` }}>
        <ThreadCanvas />
        <div style={{ position:"relative", zIndex:2, textAlign:"center", padding:40, maxWidth:440 }}>
          <div style={{ width:56,height:56,borderRadius:16,background:`linear-gradient(135deg,${T.rose},${T.champagne})`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 28px" }}>{IC.Scissors}</div>
          <h2 className="ff" style={{ fontSize:36, fontWeight:300, color:T.fog, marginBottom:16, lineHeight:1.2 }}>Design your next<br/><em style={{ fontStyle:"italic" }}>masterpiece.</em></h2>
          <p style={{ fontSize:14, color:T.slate, lineHeight:1.7 }}>Join 2,400+ designers building beautiful fashion with AI-powered tools.</p>
          <div style={{ display:"flex", gap:-8, marginTop:32, justifyContent:"center" }}>
            {["A","R","D","K","P"].map((l,i) => (
              <div key={l} style={{ width:36,height:36,borderRadius:"50%",background:`linear-gradient(135deg,${T.rose},${T.champagne})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:600,color:"#fff",border:`2px solid ${T.ink}`,marginLeft:i>0?-10:0 }}>{l}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
        <div style={{ width:"100%", maxWidth:380 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:36, cursor:"pointer" }} onClick={() => onNav("landing")}>
            <div style={{ width:28,height:28,borderRadius:8,background:`linear-gradient(135deg,${T.rose},${T.champagne})`,display:"flex",alignItems:"center",justifyContent:"center" }}>{IC.Scissors}</div>
            <span className="ff" style={{ fontSize:16, fontWeight:600, color:T.fog }}>FashionFlow AI</span>
          </div>

          <h1 className="ff" style={{ fontSize:30, fontWeight:300, color:T.fog, marginBottom:8 }}>{isSignup ? "Create your account" : "Welcome back"}</h1>
          <p style={{ fontSize:14, color:T.slate, marginBottom:28 }}>{isSignup ? "Start designing for free, no credit card needed." : "Sign in to continue to your dashboard."}</p>

          <button className="btn btn-ghost" style={{ width:"100%", justifyContent:"center", padding:"12px", marginBottom:16, gap:10 }}>
            {IC.Google} Continue with Google
          </button>

          <div style={{ display:"flex", alignItems:"center", gap:12, margin:"20px 0" }}>
            <div className="divider" style={{ flex:1 }} />
            <span style={{ fontSize:11, color:T.slateDim }}>OR</span>
            <div className="divider" style={{ flex:1 }} />
          </div>

          <form onSubmit={submit} style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {isSignup && (
              <div>
                <label style={{ fontSize:12, color:T.slate, marginBottom:6, display:"block" }}>Full name</label>
                <input required type="text" placeholder="Tejas Chavan" className="input-field" />
              </div>
            )}
            <div>
              <label style={{ fontSize:12, color:T.slate, marginBottom:6, display:"block" }}>Email address</label>
              <input required type="email" placeholder="you@example.com" className="input-field" />
            </div>
            <div>
              <label style={{ fontSize:12, color:T.slate, marginBottom:6, display:"block" }}>Password</label>
              <input required type="password" placeholder="••••••••" className="input-field" />
              {!isSignup && <div style={{ textAlign:"right", marginTop:6 }}><a href="#" style={{ fontSize:12, color:T.rose, textDecoration:"none" }}>Forgot password?</a></div>}
            </div>
            <button type="submit" className="btn btn-primary" style={{ width:"100%", justifyContent:"center", padding:"12px", marginTop:6 }} disabled={loading}>
              {loading ? <span style={{ width:14,height:14,border:"2px solid rgba(255,255,255,0.3)",borderTopColor:"#fff",borderRadius:"50%",animation:"spin .8s linear infinite",display:"inline-block" }} /> : (isSignup ? "Create account" : "Sign in")}
            </button>
          </form>

          <p style={{ fontSize:13, color:T.slate, textAlign:"center", marginTop:24 }}>
            {isSignup ? "Already have an account? " : "Don't have an account? "}
            <span onClick={() => setIsSignup(!isSignup)} style={{ color:T.rose, cursor:"pointer", fontWeight:500 }}>{isSignup ? "Sign in" : "Sign up free"}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

const OnboardingPage = ({ onNav }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const steps = [
    { q:"What will you use FashionFlow for?", opts:["Fashion Designer","Tailor / Manufacturer","Personal Use","Brand / Business"], key:"use" },
    { q:"What do you want to create first?", opts:["Browse Templates","Start from Scratch","Try AI Assistant"], key:"first" },
    { q:"What's your experience level?", opts:["Complete beginner","Some experience","Professional designer"], key:"level" },
  ];
  const cur = steps[step];

  const choose = (opt) => {
    setAnswers({ ...answers, [cur.key]: opt });
    if (step < steps.length - 1) setTimeout(() => setStep(step + 1), 250);
    else setTimeout(() => onNav("dashboard"), 350);
  };

  return (
    <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", background:T.ink, padding:24, position:"relative", overflow:"hidden" }}>
      <ThreadCanvas />
      <div style={{ position:"relative", zIndex:2, width:"100%", maxWidth:520 }}>
        <div style={{ display:"flex", gap:6, marginBottom:40 }}>
          {steps.map((_,i) => <div key={i} style={{ flex:1, height:3, borderRadius:2, background: i<=step?T.rose:T.glassBorder, transition:"background .3s" }} />)}
        </div>
        <div style={{ textAlign:"center", marginBottom:36 }}>
          <span className="tag tag-rose" style={{ marginBottom:16 }}>Step {step+1} of {steps.length}</span>
          <h1 className="ff" style={{ fontSize:32, fontWeight:300, color:T.fog, marginTop:16, lineHeight:1.3 }}>{cur.q}</h1>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {cur.opts.map(opt => (
            <button key={opt} onClick={() => choose(opt)} style={{
              padding:"16px 20px", borderRadius:12, border:`1px solid ${answers[cur.key]===opt?"rgba(232,96,122,0.4)":T.glassBorder}`,
              background: answers[cur.key]===opt?T.roseGlow:T.glass, color:T.fog, fontSize:15, textAlign:"left", cursor:"pointer", transition:"all .2s",
            }}>{opt}</button>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:24 }}>
          <button onClick={() => step<steps.length-1?setStep(step+1):onNav("dashboard")} style={{ background:"none",border:"none",color:T.slate,fontSize:13,cursor:"pointer" }}>Skip for now</button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   APP SHELL (sidebar + header) — used by all post-auth views
   ============================================================ */

const AppSidebar = ({ active, onNav }) => {
  const navItems = [
    { id:"dashboard", label:"Dashboard", icon:IC.Grid },
    { id:"designs", label:"My Designs", icon:IC.Layers, badge:"24" },
    { id:"templates", label:"Templates", icon:IC.Scissors },
    { id:"ai-studio", label:"AI Studio", icon:IC.Wand, badge:"New" },
    { id:"visualizer", label:"3D Viewer", icon:IC.Cube },
    { id:"measurements", label:"Measurements", icon:IC.Ruler },
    { id:"orders", label:"Orders", icon:IC.Package, badge:"3" },
    { id:"pricing-app", label:"Upgrade", icon:IC.Crown },
  ];
  return (
    <aside className="app-sidebar" style={{ width:224, flexShrink:0, height:"100vh", display:"flex", flexDirection:"column", borderRight:`1px solid ${T.glassBorder}`, background:T.inkSoft, position:"sticky", top:0, zIndex:50 }}>
      <div style={{ padding:"20px 16px 16px", borderBottom:`1px solid ${T.glassBorder}` }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }} onClick={() => onNav("landing")}>
          <div style={{ width:32,height:32,borderRadius:9,flexShrink:0,background:`linear-gradient(135deg,${T.rose},${T.champagne})`,display:"flex",alignItems:"center",justifyContent:"center" }}>{IC.Scissors}</div>
          <div>
            <div style={{ fontSize:14, fontWeight:600, color:T.fog }}>FashionFlow <span style={{ color:T.rose }}>AI</span></div>
            <div style={{ fontSize:10, color:T.slate, marginTop:1 }}>Design Studio</div>
          </div>
        </div>
      </div>
      <nav style={{ flex:1, padding:"12px 10px", overflowY:"auto", display:"flex", flexDirection:"column", gap:2 }}>
        <div style={{ fontSize:9, color:T.slateDim, fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", padding:"8px 4px 6px" }}>Workspace</div>
        {navItems.map(({ id, label, icon, badge }) => (
          <button key={id} onClick={() => onNav(id)} className={`sidebar-item ${active===id?"active":""}`}>
            <span className="si-icon" style={{ display:"flex", color: active===id?T.rose:T.slate }}>{icon}</span>
            <span style={{ flex:1 }}>{label}</span>
            {badge && <span style={{ fontSize:9, fontWeight:700, padding:"2px 7px", borderRadius:100, background: badge==="New"?"rgba(232,96,122,0.2)":"rgba(255,255,255,0.08)", color: badge==="New"?T.rose:T.slate }}>{badge}</span>}
          </button>
        ))}
        <div style={{ fontSize:9, color:T.slateDim, fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", padding:"16px 4px 6px" }}>Account</div>
        <button onClick={() => onNav("settings")} className={`sidebar-item ${active==="settings"?"active":""}`}>
          <span className="si-icon" style={{ display:"flex", color: active==="settings"?T.rose:T.slate }}>{IC.Settings}</span><span>Settings</span>
        </button>
      </nav>
      <div style={{ padding:"12px 10px", borderTop:`1px solid ${T.glassBorder}` }}>
        <div style={{ background:`linear-gradient(135deg,rgba(232,96,122,0.12),rgba(201,169,110,0.08))`, border:"1px solid rgba(232,96,122,0.2)", borderRadius:12, padding:14 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
            <span style={{ color:T.champagne }}>{IC.Crown}</span><span style={{ fontSize:12, fontWeight:600, color:T.fog }}>Pro Plan</span>
            <span className="tag tag-rose" style={{ marginLeft:"auto", fontSize:8, padding:"2px 6px" }}>Active</span>
          </div>
          <div className="progress-bar" style={{ marginBottom:6 }}><div className="progress-fill" style={{ width:"46%", background:`linear-gradient(90deg,${T.rose},${T.champagne})` }} /></div>
          <div style={{ fontSize:10, color:T.slate }}>23 / 50 AI credits used</div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginTop:12, padding:"0 4px" }}>
          <div style={{ width:30,height:30,borderRadius:"50%",flexShrink:0,background:`linear-gradient(135deg,${T.rose},${T.champagne})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:"#fff" }}>T</div>
          <div style={{ flex:1, overflow:"hidden" }}>
            <div style={{ fontSize:12, fontWeight:500, color:T.fog, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>Tejas Chavan</div>
            <div style={{ fontSize:10, color:T.slate }}>Pro Member</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

const AppHeader = ({ title, subtitle, onNav }) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifs = [
    { icon:"📦", msg:"Order #FF-2841 has shipped", time:"30m ago", unread:true },
    { icon:"⚡", msg:"Your AI generation is ready", time:"2h ago", unread:true },
    { icon:"💬", msg:"Tailor Rajan sent a message", time:"5h ago", unread:false },
  ];
  return (
    <header style={{ height:60, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 24px", borderBottom:`1px solid ${T.glassBorder}`, background:"rgba(8,8,16,0.6)", backdropFilter:"blur(20px)", position:"sticky", top:0, zIndex:40 }}>
      <div><h1 style={{ fontSize:16, fontWeight:600, color:T.fog }}>{title}</h1>{subtitle && <p style={{ fontSize:11, color:T.slate, marginTop:1 }}>{subtitle}</p>}</div>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        <div className="hide-mobile" style={{ display:"flex", alignItems:"center", gap:8, background:T.glass, border:`1px solid ${T.glassBorder}`, borderRadius:10, padding:"7px 14px" }}>
          <span style={{ color:T.slate }}>{IC.Search}</span>
          <input placeholder="Search designs..." style={{ background:"none", border:"none", outline:"none", color:T.fog, fontSize:13, width:140 }} />
        </div>
        <button onClick={() => onNav("editor")} className="btn btn-primary" style={{ padding:"8px 16px" }}>{IC.Plus} New</button>
        <div style={{ position:"relative" }}>
          <button className="btn-icon" onClick={() => setNotifOpen(!notifOpen)} style={{ position:"relative" }}>{IC.Bell}<span className="notification-dot" style={{ position:"absolute", top:5, right:5, width:6, height:6 }} /></button>
          {notifOpen && (
            <div style={{ position:"absolute", right:0, top:"calc(100% + 8px)", width:280, background:T.inkMid, border:`1px solid ${T.glassBorder}`, borderRadius:14, overflow:"hidden", boxShadow:"0 20px 60px rgba(0,0,0,0.5)", zIndex:60 }}>
              <div style={{ padding:"14px 16px", borderBottom:`1px solid ${T.glassBorder}`, fontSize:13, fontWeight:600, color:T.fog }}>Notifications</div>
              {notifs.map((n,i) => (
                <div key={i} style={{ display:"flex", gap:12, padding:"12px 16px", background: n.unread?"rgba(232,96,122,0.04)":"transparent", borderBottom: i<notifs.length-1?`1px solid ${T.glassBorder}`:"none" }}>
                  <span style={{ fontSize:18 }}>{n.icon}</span>
                  <div><p style={{ fontSize:12, color:T.fog }}>{n.msg}</p><p style={{ fontSize:10, color:T.slate, marginTop:3 }}>{n.time}</p></div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div onClick={() => onNav("settings")} style={{ width:32,height:32,borderRadius:"50%",cursor:"pointer",background:`linear-gradient(135deg,${T.rose},${T.champagne})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:"#fff" }}>T</div>
      </div>
    </header>
  );
};

const MobileBottomNav = ({ active, onNav }) => {
  const items = [
    { id:"dashboard", icon:IC.Grid },
    { id:"designs", icon:IC.Layers },
    { id:"editor", icon:IC.Plus, primary:true },
    { id:"ai-studio", icon:IC.Wand },
    { id:"settings", icon:IC.Settings },
  ];
  return (
    <div className="mobile-bottom-nav" style={{ display:"none", position:"fixed", bottom:0, left:0, right:0, height:60, background:"rgba(8,8,16,0.95)", backdropFilter:"blur(20px)", borderTop:`1px solid ${T.glassBorder}`, alignItems:"center", justifyContent:"space-around", zIndex:80 }}>
      {items.map(({ id, icon, primary }) => (
        <button key={id} onClick={() => onNav(id)} style={{
          background: primary?`linear-gradient(135deg,${T.rose},${T.champagne})`:"none", border:"none", cursor:"pointer",
          color: primary?"#fff":(active===id?T.rose:T.slate),
          width: primary?44:36, height: primary?44:36, borderRadius: primary?14:10,
          display:"flex", alignItems:"center", justifyContent:"center",
        }}>{icon}</button>
      ))}
    </div>
  );
};

/* ============================================================
   DASHBOARD MODULE
   ============================================================ */

const DesignCard = ({ d, onNav }) => (
  <div className="design-card" onClick={() => onNav("editor")}>
    <div style={{ height:150, background:`linear-gradient(135deg,${d.c1}22,${d.c2}15)`, position:"relative" }}>
      <GarmentSVG type={d.type} c1={d.c1} c2={d.c2} />
      <div className="dc-overlay" style={{ position:"absolute", inset:0, background:"rgba(8,8,16,0.6)", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
        <button className="btn btn-primary" style={{ padding:"7px 14px" }}>{IC.Edit} Edit</button>
      </div>
      <button style={{ position:"absolute", top:8, right:8, background: d.starred?"rgba(201,169,110,0.2)":"rgba(0,0,0,0.4)", border:"none", borderRadius:6, width:24, height:24, color: d.starred?T.champagne:T.slate, cursor:"pointer" }}>★</button>
    </div>
    <div style={{ padding:"12px 14px" }}>
      <div style={{ fontSize:13, fontWeight:500, color:T.fog, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{d.name}</div>
      <div style={{ fontSize:11, color:T.slate, marginTop:3 }}>{d.cat} · {d.updatedAt}</div>
      <div style={{ display:"flex", justifyContent:"space-between", marginTop:8 }}>
        <span style={{ display:"flex", alignItems:"center", gap:5, fontSize:10, color: d.status==="Published"?T.green:T.slate }}>
          <span style={{ width:6,height:6,borderRadius:"50%",background: d.status==="Published"?T.green:T.slate, display:"inline-block" }} />{d.status}
        </span>
        <span style={{ fontSize:11, color:T.slate }}>{d.views} views</span>
      </div>
    </div>
  </div>
);

const Dashboard = ({ onNav }) => {
  const [filter, setFilter] = useState("All");
  const filtered = DESIGNS.filter(d => filter==="All" ? true : filter==="Starred" ? d.starred : d.status===filter);
  return (
    <div style={{ display:"flex", gap:24 }}>
      <div style={{ flex:1, minWidth:0 }}>
        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:16, marginBottom:28 }}>
          {STATS.map(({ label, value, suffix, change, sparkData, color, noTrend }) => (
            <div key={label} className="stat-card">
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
                <span style={{ fontSize:11, color:T.slate }}>{label}</span>
                {!noTrend && <span style={{ display:"flex", alignItems:"center", gap:3, fontSize:10, fontWeight:600, color:T.green }}>{IC.TrendUp}+{change}%</span>}
              </div>
              <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between" }}>
                <div><span className="ff" style={{ fontSize:26, fontWeight:400, color:T.fog }}>{value.toLocaleString()}</span>{suffix && <span style={{ fontSize:13, color:T.slate }}>{suffix}</span>}</div>
                <Sparkline data={sparkData} color={color} />
              </div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div style={{ marginBottom:28 }}>
          <h2 style={{ fontSize:14, fontWeight:600, color:T.fog, marginBottom:14 }}>Start creating</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))", gap:12 }}>
            {[{icon:"✦",label:"AI Generate",sub:"Describe your outfit",color:T.rose,bg:"rgba(232,96,122,0.1)",nav:"ai-studio"},
              {icon:"⊡",label:"From Template",sub:"200+ designs",color:T.champagne,bg:"rgba(201,169,110,0.08)",nav:"templates"},
              {icon:"▤",label:"Blank Canvas",sub:"Start from scratch",color:T.purple,bg:"rgba(155,142,206,0.08)",nav:"editor"},
              {icon:"📐",label:"Measurements",sub:"Save your profile",color:T.teal,bg:"rgba(93,184,168,0.08)",nav:"measurements"}].map(({icon,label,sub,color,bg,nav}) => (
              <button key={label} onClick={() => onNav(nav)} style={{ background:bg, border:`1px solid ${color}25`, borderRadius:12, padding:16, cursor:"pointer", textAlign:"left" }}>
                <div style={{ fontSize:22, marginBottom:8, color }}>{icon}</div>
                <div style={{ fontSize:13, fontWeight:600, color:T.fog }}>{label}</div>
                <div style={{ fontSize:11, color:T.slate }}>{sub}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Designs */}
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16, flexWrap:"wrap", gap:10 }}>
            <h2 style={{ fontSize:14, fontWeight:600, color:T.fog }}>Recent Designs</h2>
            <div style={{ display:"flex", gap:4 }}>
              {["All","Published","Draft","Starred"].map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{ padding:"5px 12px", borderRadius:8, fontSize:11, cursor:"pointer", background: filter===f?T.glass:"transparent", color: filter===f?T.fog:T.slate, border:`1px solid ${filter===f?T.glassBorder:"transparent"}` }}>{f}</button>
              ))}
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:16 }}>
            {filtered.map(d => <DesignCard key={d.id} d={d} onNav={onNav} />)}
            <div onClick={() => onNav("editor")} style={{ border:`2px dashed ${T.glassBorder}`, borderRadius:14, cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:8, minHeight:230, color:T.slate }}>
              <span style={{ fontSize:22 }}>+</span><span style={{ fontSize:12, fontWeight:500 }}>New Design</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right rail */}
      <div className="right-rail" style={{ width:260, flexShrink:0, display:"flex", flexDirection:"column", gap:16 }}>
        <div className="glass-card" style={{ padding:20 }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}><h3 style={{ fontSize:14, fontWeight:600, color:T.fog }}>AI Credits</h3><span className="tag tag-rose">Pro</span></div>
          <div style={{ display:"flex", alignItems:"center", gap:18 }}>
            <CreditRing pct={0.46} color={T.purple} />
            <div><div className="ff" style={{ fontSize:26, fontWeight:400, color:T.fog }}>23</div><div style={{ fontSize:11, color:T.slate }}>of 50 used</div></div>
          </div>
          <button onClick={() => onNav("ai-studio")} className="btn btn-primary" style={{ width:"100%", justifyContent:"center", marginTop:16 }}>{IC.Zap} Get more credits</button>
        </div>
        <div className="glass-card" style={{ padding:20 }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}><h3 style={{ fontSize:14, fontWeight:600, color:T.fog }}>Recent Activity</h3></div>
          {ACTIVITY.map(({ icon, color, msg, time }, i) => (
            <div key={i} style={{ display:"flex", gap:12, padding:"10px 0", borderBottom: i<ACTIVITY.length-1?`1px solid ${T.glassBorder}`:"none" }}>
              <div style={{ width:28,height:28,borderRadius:8,flexShrink:0,background:`${color}15`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color }}>{icon}</div>
              <div><p style={{ fontSize:12, color:T.fog, lineHeight:1.4 }}>{msg}</p><p style={{ fontSize:10, color:T.slate, marginTop:2 }}>{time}</p></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   TEMPLATES PAGE
   ============================================================ */

const TemplatesPage = ({ onNav }) => {
  const [cat, setCat] = useState("All");
  const filtered = cat==="All" ? TEMPLATES : TEMPLATES.filter(t => t.cat===cat);
  return (
    <div>
      <div style={{ display:"flex", gap:8, marginBottom:24, flexWrap:"wrap" }}>
        {["All","Women","Men","Kids"].map(c => (
          <button key={c} onClick={() => setCat(c)} style={{ padding:"8px 18px", borderRadius:100, fontSize:13, cursor:"pointer", background: cat===c?T.rose:T.glass, color: cat===c?"#fff":T.slate, border: cat===c?"none":`1px solid ${T.glassBorder}` }}>{c}</button>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:18 }}>
        {filtered.map(t => (
          <div key={t.id} className="design-card" onClick={() => onNav("editor")}>
            <div style={{ height:170, background:`linear-gradient(135deg,${t.c1}22,${t.c2}15)`, position:"relative" }}>
              <GarmentSVG type={t.type} c1={t.c1} c2={t.c2} />
              {t.premium && <span style={{ position:"absolute", top:10, right:10, fontSize:9, padding:"3px 8px", borderRadius:100, background:T.champagne, color:T.ink, fontWeight:600 }}>Premium</span>}
            </div>
            <div style={{ padding:"12px 14px" }}>
              <div style={{ fontSize:13, fontWeight:500, color:T.fog }}>{t.name}</div>
              <div style={{ fontSize:11, color:T.slate, marginTop:4 }}>{t.cat} · {t.uses.toLocaleString()} uses</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================
   2D DESIGN EDITOR MODULE
   ============================================================ */

const CanvasElement = ({ el, isSelected, onSelect, onMove, onResize, zoom }) => {
  const startDrag = useCallback((e) => {
    if (el.locked) return;
    e.stopPropagation();
    onSelect(el.id);
    const startX = e.clientX - el.x * zoom, startY = e.clientY - el.y * zoom;
    const move = (me) => onMove(el.id, { x:Math.round((me.clientX-startX)/zoom), y:Math.round((me.clientY-startY)/zoom) });
    const up = () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); };
    window.addEventListener("mousemove", move); window.addEventListener("mouseup", up);
  }, [el, zoom, onSelect, onMove]);

  const startResize = useCallback((e, corner) => {
    e.stopPropagation();
    const startX = e.clientX, startY = e.clientY, startW = el.w, startH = el.h, startElX = el.x, startElY = el.y;
    const mv = (me) => {
      const dx = (me.clientX-startX)/zoom, dy = (me.clientY-startY)/zoom;
      let patch = {};
      if (corner.includes("e")) patch.w = Math.max(20, startW+dx);
      if (corner.includes("s")) patch.h = Math.max(20, startH+dy);
      if (corner.includes("w")) { patch.w = Math.max(20, startW-dx); patch.x = startElX+dx; }
      if (corner.includes("n")) { patch.h = Math.max(20, startH-dy); patch.y = startElY+dy; }
      onResize(el.id, patch);
    };
    const up = () => { window.removeEventListener("mousemove", mv); window.removeEventListener("mouseup", up); };
    window.addEventListener("mousemove", mv); window.addEventListener("mouseup", up);
  }, [el, zoom, onResize]);

  if (!el.visible) return null;
  const style = { position:"absolute", left:el.x*zoom, top:el.y*zoom, width:el.w*zoom, height:el.h*zoom, opacity:el.opacity/100, transform:`rotate(${el.rot}deg)`, cursor: el.locked?"not-allowed":"move", outline: isSelected?`1.5px solid ${T.rose}`:"none", outlineOffset:"1px" };

  const renderShape = () => {
    if (el.type==="rect") return <div style={{ width:"100%", height:"100%", background:el.fill, borderRadius:el.rx||0, border: el.stroke!=="none"?`${el.sw}px solid ${el.stroke}`:"none" }} />;
    if (el.type==="circle") return <div style={{ width:"100%", height:"100%", borderRadius:"50%", background:el.fill, border: el.stroke!=="none"?`${el.sw}px solid ${el.stroke}`:"none" }} />;
    if (el.type==="text") return <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", color:el.fill, fontSize:(el.fs||14)*zoom, fontWeight:el.fw||"400", letterSpacing:(el.ls||0)*zoom, whiteSpace:"nowrap", userSelect:"none" }}>{el.content||"Text"}</div>;
    if (el.type==="triangle") return <svg width="100%" height="100%" viewBox={`0 0 ${el.w} ${el.h}`}><polygon points={`${el.w/2},0 ${el.w},${el.h} 0,${el.h}`} fill={el.fill} stroke={el.stroke!=="none"?el.stroke:"none"} strokeWidth={el.sw} /></svg>;
    if (el.type==="star") {
      const cx=el.w/2, cy=el.h/2, r1=Math.min(el.w,el.h)/2, r2=r1*0.4;
      const pts = Array.from({length:10},(_,i) => { const a=(i*36-90)*Math.PI/180, r=i%2===0?r1:r2; return `${cx+r*Math.cos(a)},${cy+r*Math.sin(a)}`; }).join(" ");
      return <svg width="100%" height="100%" viewBox={`0 0 ${el.w} ${el.h}`}><polygon points={pts} fill={el.fill} stroke={el.stroke!=="none"?el.stroke:"none"} strokeWidth={el.sw} /></svg>;
    }
    if (el.type==="line") return <svg width="100%" height="100%" style={{ overflow:"visible" }}><line x1="0" y1={el.h*zoom/2} x2={el.w*zoom} y2={el.h*zoom/2} stroke={el.fill} strokeWidth={(el.sw||2)*zoom} strokeLinecap="round" /></svg>;
    return null;
  };

  const handles = isSelected && !el.locked ? [
    { id:"nw", s:{top:-4,left:-4,cursor:"nw-resize"} }, { id:"n", s:{top:-4,left:"50%",transform:"translateX(-50%)",cursor:"n-resize"} },
    { id:"ne", s:{top:-4,right:-4,cursor:"ne-resize"} }, { id:"e", s:{top:"50%",right:-4,transform:"translateY(-50%)",cursor:"e-resize"} },
    { id:"se", s:{bottom:-4,right:-4,cursor:"se-resize"} }, { id:"s", s:{bottom:-4,left:"50%",transform:"translateX(-50%)",cursor:"s-resize"} },
    { id:"sw", s:{bottom:-4,left:-4,cursor:"sw-resize"} }, { id:"w", s:{top:"50%",left:-4,transform:"translateY(-50%)",cursor:"w-resize"} },
  ] : [];

  return (
    <div style={style} onMouseDown={startDrag}>
      {renderShape()}
      {handles.map(h => <div key={h.id} className="resize-handle" style={{ ...h.s, position:"absolute" }} onMouseDown={e => startResize(e, h.id)} />)}
    </div>
  );
};

const EditorCanvas = ({ state, dispatch, activeTool, zoom }) => {
  const canvasRef = useRef(null);
  const CANVAS_W = 480, CANVAS_H = 420;

  const handleClick = (e) => { if (e.target === canvasRef.current) dispatch({ type:"DESELECT" }); };
  const handleMouseDown = useCallback((e) => {
    if (activeTool === "select" || e.target !== canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.round((e.clientX-rect.left)/zoom), y = Math.round((e.clientY-rect.top)/zoom);
    const base = { id:uid(), x, y, opacity:100, rot:0, locked:false, visible:true, stroke:"none", sw:0 };
    if (activeTool==="rect") dispatch({ type:"ADD", el:{ ...base, type:"rect", w:100, h:80, fill:T.rose, name:"Rectangle", rx:4 } });
    if (activeTool==="circle") dispatch({ type:"ADD", el:{ ...base, type:"circle", w:80, h:80, fill:T.teal, name:"Circle" } });
    if (activeTool==="text") dispatch({ type:"ADD", el:{ ...base, type:"text", w:120, h:30, fill:T.fog, name:"Text", content:"Your text", fs:14, fw:"400", ls:0 } });
    if (activeTool==="triangle") dispatch({ type:"ADD", el:{ ...base, type:"triangle", w:80, h:80, fill:T.champagne, name:"Triangle" } });
    if (activeTool==="star") dispatch({ type:"ADD", el:{ ...base, type:"star", w:80, h:80, fill:T.rose, name:"Star" } });
    if (activeTool==="line") dispatch({ type:"ADD", el:{ ...base, type:"line", w:120, h:4, fill:T.fog, sw:2, name:"Line" } });
  }, [activeTool, zoom, dispatch]);

  const onMove = useCallback((id, patch) => dispatch({ type:"UPDATE", id, patch }), [dispatch]);
  const onResize = useCallback((id, patch) => dispatch({ type:"UPDATE", id, patch }), [dispatch]);
  const cur = activeTool==="select" ? "default" : activeTool==="text" ? "text" : "crosshair";

  return (
    <div className="canvas-area" style={{ display:"flex", alignItems:"center", justifyContent:"center", flex:1, overflow:"auto", padding:30 }} onClick={handleClick}>
      <div ref={canvasRef} onMouseDown={handleMouseDown} style={{ position:"relative", width:CANVAS_W*zoom, height:CANVAS_H*zoom, background:"#F7F5F2", borderRadius:4, boxShadow:"0 8px 60px rgba(0,0,0,0.6)", overflow:"hidden", cursor:cur, flexShrink:0 }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"repeating-linear-gradient(0deg,rgba(201,169,110,0.06) 0,rgba(201,169,110,0.06) 1px,transparent 1px,transparent 20px),repeating-linear-gradient(90deg,rgba(201,169,110,0.06) 0,rgba(201,169,110,0.06) 1px,transparent 1px,transparent 20px)", backgroundSize:`${20*zoom}px ${20*zoom}px`, pointerEvents:"none" }} />
        {state.elements.map(el => <CanvasElement key={el.id} el={el} isSelected={state.selected===el.id} onSelect={id => dispatch({type:"SELECT",id})} onMove={onMove} onResize={onResize} zoom={zoom} />)}
      </div>
    </div>
  );
};

const EditorLeftPanel = ({ activeTab, setActiveTab, dispatch, activeTool, setActiveTool }) => {
  const tools = [
    { id:"select", icon:<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4l7.07 17 2.51-7.39L21 11.07z"/></svg>, tip:"Select" },
    { id:"rect", icon:<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>, tip:"Rectangle" },
    { id:"circle", icon:<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="9"/></svg>, tip:"Circle" },
    { id:"triangle", icon:<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="12 4 21 20 3 20"/></svg>, tip:"Triangle" },
    { id:"star", icon:IC.Star, tip:"Star" },
    { id:"line", icon:<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/></svg>, tip:"Line" },
    { id:"text", icon:<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>, tip:"Text" },
  ];
  const templates = [{name:"Lehenga",emoji:"👗",color:"#C9536A"},{name:"Saree",emoji:"🥻",color:"#9B6E9B"},{name:"Kurta",emoji:"👕",color:"#E8906A"},{name:"Sherwani",emoji:"🤵",color:"#4A6FA5"},{name:"Frock",emoji:"🎀",color:"#E8A0BF"},{name:"Anarkali",emoji:"💃",color:"#D4A056"}];

  const addShape = (type) => {
    const colors = { rect:T.rose, circle:T.teal, triangle:T.champagne, star:T.rose, line:T.fog, text:T.fog };
    dispatch({ type:"ADD", el:{ id:uid(), type, x:80+Math.random()*100, y:80+Math.random()*100, w:type==="line"?120:80, h:type==="line"?4:80, fill:colors[type], stroke:"none", sw:0, opacity:100, rot:0, locked:false, visible:true, name:type[0].toUpperCase()+type.slice(1), ...(type==="rect"?{rx:4}:{}), ...(type==="text"?{content:"New text",fs:16,fw:"400",ls:0}:{}) } });
  };

  return (
    <div style={{ width:200, flexShrink:0, borderRight:`1px solid ${T.glassBorder}`, background:T.inkSoft, display:"flex", height:"100%", overflow:"hidden" }}>
      <div style={{ width:44, borderRight:`1px solid ${T.glassBorder}`, background:T.ink, display:"flex", flexDirection:"column", alignItems:"center", gap:4, padding:"10px 4px", flexShrink:0 }}>
        {tools.map(({ id, icon, tip }) => (
          <button key={id} className={`tool-btn ${activeTool===id?"active":""}`} title={tip}
            onClick={() => { setActiveTool(id); if (id!=="select") addShape(id); }}>{icon}</button>
        ))}
      </div>
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        <div style={{ display:"flex", gap:2, padding:"8px 8px 0", borderBottom:`1px solid ${T.glassBorder}` }}>
          {["Add","Templates"].map(t => <button key={t} className={`tab-btn ${activeTab===t?"active":""}`} onClick={() => setActiveTab(t)} style={{ fontSize:11 }}>{t}</button>)}
        </div>
        <div style={{ flex:1, overflowY:"auto", padding:10 }}>
          {activeTab==="Add" ? (
            <>
              <div className="panel-label">Shapes</div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:6, marginBottom:14 }}>
                {["rect","circle","triangle","star","line","text"].map(s => <button key={s} className="shape-btn" onClick={() => addShape(s)}>{s==="rect"?"□":s==="circle"?"○":s==="triangle"?"△":s==="star"?"★":s==="line"?"—":"T"}</button>)}
              </div>
              <div className="panel-label">Colors</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>{[T.rose,"#E8906A",T.champagne,T.green,T.teal,"#3B82F6",T.purple,"#EC4899","#FFFFFF","#18181B"].map(c => <div key={c} className="swatch" style={{ background:c, border:"2px solid rgba(255,255,255,0.15)" }} />)}</div>
            </>
          ) : (
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
              {templates.map(({ name, emoji, color }) => (
                <div key={name} style={{ background:`${color}15`, border:`1px solid ${color}25`, borderRadius:10, padding:"12px 8px", cursor:"pointer", textAlign:"center" }}>
                  <div style={{ fontSize:22, marginBottom:4 }}>{emoji}</div><div style={{ fontSize:10, color:T.fogDim }}>{name}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const EditorRightPanel = ({ state, dispatch }) => {
  const el = state.elements.find(e => e.id===state.selected);
  const [tab, setTab] = useState("properties");
  const update = (patch) => { if (el) dispatch({ type:"UPDATE", id:el.id, patch }); };

  return (
    <div style={{ width:220, flexShrink:0, borderLeft:`1px solid ${T.glassBorder}`, background:T.inkSoft, display:"flex", flexDirection:"column", height:"100%", overflow:"hidden" }}>
      <div style={{ display:"flex", gap:2, padding:"8px 8px 0", borderBottom:`1px solid ${T.glassBorder}` }}>
        {["properties","layers"].map(t => <button key={t} className={`tab-btn ${tab===t?"active":""}`} onClick={() => setTab(t)} style={{ fontSize:11, textTransform:"capitalize" }}>{t}</button>)}
      </div>
      <div style={{ flex:1, overflowY:"auto" }}>
        {tab==="properties" ? (
          !el ? <div style={{ padding:24, textAlign:"center" }}><div style={{ fontSize:22, color:T.slateDim, marginBottom:8 }}>◻</div><div style={{ fontSize:12, color:T.slate }}>Select an element to edit</div></div> : (
            <>
              <div className="panel-section">
                <div className="panel-label">Element</div>
                <input type="text" value={el.name} onChange={e => update({name:e.target.value})} className="input-field" />
                <div style={{ display:"flex", gap:6, marginTop:8 }}>
                  <button className="btn btn-ghost" style={{ flex:1, justifyContent:"center", fontSize:11 }} onClick={() => dispatch({type:"DUPLICATE",id:el.id})}>{IC.Copy} Copy</button>
                  <button className="btn btn-ghost" style={{ flex:1, justifyContent:"center", fontSize:11, color:T.danger, borderColor:"rgba(239,68,68,0.2)" }} onClick={() => dispatch({type:"DELETE",id:el.id})}>{IC.Trash} Delete</button>
                </div>
              </div>
              <div className="panel-section">
                <div className="panel-label">Fill</div>
                <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                  <div style={{ width:34, height:26, borderRadius:6, overflow:"hidden", border:`1px solid ${T.glassBorder}` }}><input type="color" value={el.fill&&el.fill.startsWith("#")?el.fill:"#C9536A"} onChange={e => update({fill:e.target.value})} /></div>
                  <input type="text" value={el.fill||""} onChange={e => update({fill:e.target.value})} className="input-field" style={{ flex:1 }} />
                </div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginTop:8 }}>
                  {[T.rose,T.champagne,T.purple,T.teal,T.green,"#3B82F6","#FFFFFF"].map(c => <div key={c} className="swatch" style={{ background:c, width:18,height:18, border:`2px solid ${el.fill===c?"#fff":"rgba(255,255,255,0.15)"}` }} onClick={() => update({fill:c})} />)}
                </div>
              </div>
              <div className="panel-section">
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}><div className="panel-label" style={{marginBottom:0}}>Opacity</div><span style={{ fontSize:11, color:T.fog }}>{el.opacity}%</span></div>
                <input type="range" min="0" max="100" value={el.opacity} onChange={e => update({opacity:parseInt(e.target.value)})} />
              </div>
              {el.type==="text" && (
                <div className="panel-section">
                  <div className="panel-label">Text Content</div>
                  <input type="text" value={el.content||""} onChange={e => update({content:e.target.value})} className="input-field" />
                </div>
              )}
              <div className="panel-section" style={{ display:"flex", gap:6 }}>
                <button className="btn btn-ghost" style={{ flex:1, justifyContent:"center", fontSize:11 }} onClick={() => dispatch({type:"REORDER",id:el.id,dir:"up"})}>{IC.Up} Forward</button>
                <button className="btn btn-ghost" style={{ flex:1, justifyContent:"center", fontSize:11 }} onClick={() => dispatch({type:"REORDER",id:el.id,dir:"down"})}>{IC.Down} Back</button>
              </div>
            </>
          )
        ) : (
          <div style={{ padding:10 }}>
            <div className="panel-label">Layers ({state.elements.length})</div>
            {[...state.elements].reverse().map(el => (
              <div key={el.id} className={`layer-item ${state.selected===el.id?"selected":""}`} onClick={() => dispatch({type:"SELECT",id:el.id})}>
                <div style={{ width:18,height:18,borderRadius:4,flexShrink:0,background: el.fill&&el.fill.startsWith("#")?el.fill:"rgba(255,255,255,0.1)" }} />
                <span style={{ flex:1, fontSize:11, color: state.selected===el.id?T.fog:T.fogDim, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{el.name}</span>
                <button className="layer-vis" onClick={e => {e.stopPropagation();dispatch({type:"UPDATE",id:el.id,patch:{visible:!el.visible}});}} style={{ background:"none",border:"none",cursor:"pointer",color: el.visible?T.slate:T.slateDim }}>{el.visible?IC.Eye:IC.EyeOff}</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const EditorToolbar = ({ state, dispatch, zoom, setZoom, saved, onNav }) => {
  const canUndo = state.histIdx>0, canRedo = state.histIdx<state.history.length-1;
  const [expOpen, setExpOpen] = useState(false);
  return (
    <div style={{ height:50, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 16px", borderBottom:`1px solid ${T.glassBorder}`, background:T.ink, flexShrink:0 }}>
      <div style={{ display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={() => onNav("dashboard")} className="btn btn-ghost" style={{ padding:"6px 10px" }}>{IC.Back} Dashboard</button>
        <div style={{ width:1, height:20, background:T.glassBorder }} />
        <div>
          <div style={{ fontSize:13, fontWeight:500, color:T.fog }}>Bridal Lehenga Set</div>
          <div style={{ fontSize:10, color:T.slate, display:"flex", alignItems:"center", gap:5 }}><span style={{ width:5,height:5,borderRadius:"50%",background: saved?T.green:T.champagne }} />{saved?"Saved":"Saving..."}</div>
        </div>
      </div>
      <div className="hide-mobile" style={{ display:"flex", alignItems:"center", gap:4 }}>
        <button className={`tool-btn ${!canUndo?"disabled":""}`} onClick={() => dispatch({type:"UNDO"})}>{IC.Undo}</button>
        <button className={`tool-btn ${!canRedo?"disabled":""}`} onClick={() => dispatch({type:"REDO"})}>{IC.Redo}</button>
        <div style={{ width:1, height:20, background:T.glassBorder, margin:"0 4px" }} />
        <button className="tool-btn" onClick={() => setZoom(z => Math.max(0.3,z-0.1))}>{IC.ZoomOut}</button>
        <div style={{ fontSize:12, color:T.fog, minWidth:44, textAlign:"center", padding:"4px 8px", borderRadius:6, background:T.glass, cursor:"pointer" }} onClick={() => setZoom(1)}>{Math.round(zoom*100)}%</div>
        <button className="tool-btn" onClick={() => setZoom(z => Math.min(3,z+0.1))}>{IC.ZoomIn}</button>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
        <button onClick={() => onNav("visualizer")} className="btn btn-ghost hide-mobile" style={{ gap:5 }}>{IC.Cube} 3D Preview</button>
        <button onClick={() => onNav("techpack")} className="btn btn-ghost hide-mobile" style={{ gap:5 }}>{IC.Doc} Tech Pack</button>
        <div style={{ position:"relative" }}>
          <button className="btn btn-primary" onClick={() => setExpOpen(!expOpen)}>{IC.Export} Export</button>
          {expOpen && (
            <div style={{ position:"absolute", right:0, top:"calc(100% + 6px)", background:T.inkMid, border:`1px solid ${T.glassBorder}`, borderRadius:10, minWidth:150, overflow:"hidden", zIndex:60 }}>
              {["PNG","JPG","SVG","PDF"].map(f => <div key={f} onClick={() => setExpOpen(false)} style={{ padding:"10px 14px", fontSize:13, color:T.fog, cursor:"pointer" }}>{f}</div>)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const AISidebarPanel = ({ onClose }) => {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const suggestions = ["Rose gold embroidery on ivory","Geometric mirror work pattern","Floral zardozi border","Ikat print for dupatta"];
  const generate = () => { setLoading(true); setTimeout(() => { setResults([T.rose,T.champagne,T.purple,T.teal]); setLoading(false); }, 1500); };
  return (
    <div className="ai-sidebar-panel" style={{ width:240, borderLeft:`1px solid ${T.glassBorder}`, background:T.inkSoft, display:"flex", flexDirection:"column", height:"100%" }}>
      <div style={{ padding:"12px 14px", borderBottom:`1px solid ${T.glassBorder}`, display:"flex", justifyContent:"space-between" }}>
        <span style={{ fontSize:13, fontWeight:600, color:T.fog }}>✦ AI Assistant</span>
        <button onClick={onClose} style={{ background:"none",border:"none",cursor:"pointer",color:T.slate }}>×</button>
      </div>
      <div style={{ flex:1, overflowY:"auto", padding:14 }}>
        <textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Describe a design or pattern..." style={{ width:"100%", background:T.glass, border:`1px solid ${T.glassBorder}`, borderRadius:8, padding:10, color:T.fog, fontSize:12, outline:"none", resize:"none", height:70, marginBottom:8 }} />
        <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:10 }}>
          {suggestions.map(s => <button key={s} onClick={() => setPrompt(s)} style={{ fontSize:9, padding:"3px 8px", borderRadius:100, background:T.glass, border:`1px solid ${T.glassBorder}`, color:T.slate, cursor:"pointer" }}>{s}</button>)}
        </div>
        <button className="btn btn-primary" style={{ width:"100%", justifyContent:"center" }} onClick={generate} disabled={!prompt||loading}>
          {loading ? "Generating..." : "✦ Generate (1 credit)"}
        </button>
        {results.length>0 && (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginTop:14 }}>
            {results.map((c,i) => <div key={i} style={{ height:74, borderRadius:10, background:`linear-gradient(135deg,${c}40,${c}20)`, border:`1px solid ${c}40`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>{["✿","⋯","◇","〈〉"][i]}</div>)}
          </div>
        )}
      </div>
    </div>
  );
};

const useEditorKeyboard = (state, dispatch, setActiveTool) => {
  useEffect(() => {
    const h = (e) => {
      if (["INPUT","TEXTAREA"].includes(e.target.tagName)) return;
      if (e.ctrlKey || e.metaKey) {
        if (e.key==="z") { e.preventDefault(); dispatch({type:e.shiftKey?"REDO":"UNDO"}); }
        if (e.key==="d" && state.selected) { e.preventDefault(); dispatch({type:"DUPLICATE",id:state.selected}); }
      } else {
        if (e.key==="v") setActiveTool("select");
        if (e.key==="r") setActiveTool("rect");
        if (e.key==="c") setActiveTool("circle");
        if (e.key==="t") setActiveTool("text");
        if ((e.key==="Delete"||e.key==="Backspace") && state.selected) dispatch({type:"DELETE",id:state.selected});
        if (e.key==="Escape") dispatch({type:"DESELECT"});
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [state.selected, dispatch, setActiveTool]);
};

const EditorModule = ({ onNav }) => {
  const [state, dispatch] = useReducer(editorReducer, INIT_EDITOR_STATE);
  const [activeTool, setActiveTool] = useState("select");
  const [activeTab, setActiveTab] = useState("Add");
  const [zoom, setZoom] = useState(0.95);
  const [showAI, setShowAI] = useState(true);
  const [saved, setSaved] = useState(true);
  const timerRef = useRef(null);

  useEditorKeyboard(state, dispatch, setActiveTool);
  useEffect(() => { setSaved(false); clearTimeout(timerRef.current); timerRef.current = setTimeout(() => setSaved(true), 1000); return () => clearTimeout(timerRef.current); }, [state.elements]);

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh", background:T.ink, overflow:"hidden" }}>
      <EditorToolbar state={state} dispatch={dispatch} zoom={zoom} setZoom={setZoom} saved={saved} onNav={onNav} />
      <div style={{ display:"flex", flex:1, overflow:"hidden", position:"relative" }}>
        <EditorLeftPanel activeTab={activeTab} setActiveTab={setActiveTab} dispatch={dispatch} activeTool={activeTool} setActiveTool={setActiveTool} />
        <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
          <EditorCanvas state={state} dispatch={dispatch} activeTool={activeTool} zoom={zoom} />
        </div>
        <EditorRightPanel state={state} dispatch={dispatch} />
        {showAI && <AISidebarPanel onClose={() => setShowAI(false)} />}
      </div>
    </div>
  );
};

/* ============================================================
   AI STUDIO MODULE (standalone full page)
   ============================================================ */

const AIStudioPage = () => {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const examples = ["Modern Indo-western bridal lehenga with floral embroidery","Minimalist linen kurta for summer","Geometric Ikat print saree in teal and gold","Royal blue sherwani with zari work for groom"];
  const palettes = [
    { name:"Bridal Rose", colors:["#E8607A","#C9A96E","#F7F5F2","#8B6F7E","#2D1B1E"] },
    { name:"Midnight Navy", colors:["#1E3A5F","#4A6FA5","#C9A96E","#F7F5F2","#0A1628"] },
    { name:"Emerald Silk", colors:["#2D6A4F","#52B788","#C9A96E","#F7F5F2","#1B4332"] },
    { name:"Sunset Festive", colors:["#E8906A","#F4C44C","#C9536A","#FFF8ED","#7A2E2E"] },
  ];

  const generate = () => { if (!prompt) return; setLoading(true); setTimeout(() => { setResults([T.rose,T.champagne,T.purple,T.teal]); setLoading(false); }, 1800); };

  return (
    <div style={{ display:"flex", gap:24 }}>
      <div style={{ flex:1.4 }}>
        <div className="glass-card" style={{ padding:28, marginBottom:24 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18 }}>
            <span style={{ color:T.rose, fontSize:22 }}>✦</span>
            <h2 className="ff" style={{ fontSize:22, fontWeight:400, color:T.fog }}>Describe your dream outfit</h2>
          </div>
          <textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="e.g. A modern Indo-western bridal lehenga with floral embroidery in rose gold and ivory..." style={{ width:"100%", background:T.glass, border:`1px solid ${T.glassBorder}`, borderRadius:12, padding:16, color:T.fog, fontSize:14, outline:"none", resize:"none", height:110, marginBottom:14, lineHeight:1.6 }} />
          <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:18 }}>
            {examples.map(ex => <button key={ex} onClick={() => setPrompt(ex)} style={{ fontSize:11, padding:"6px 12px", borderRadius:100, background:T.glass, border:`1px solid ${T.glassBorder}`, color:T.slate, cursor:"pointer" }}>{ex}</button>)}
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <span style={{ fontSize:12, color:T.slate }}>Uses 1 AI credit · 27 remaining</span>
            <button onClick={generate} disabled={!prompt||loading} className="btn btn-primary" style={{ padding:"12px 28px" }}>
              {loading ? (
                <span style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span style={{ width:13,height:13,border:"2px solid rgba(255,255,255,0.3)",borderTopColor:"#fff",borderRadius:"50%",animation:"spin .8s linear infinite" }} /> Generating...
                </span>
              ) : "✦ Generate Concepts"}
            </button>
          </div>
        </div>

        {results.length > 0 && (
          <div className="glass-card" style={{ padding:24 }}>
            <h3 style={{ fontSize:14, fontWeight:600, color:T.fog, marginBottom:16 }}>Generated Concepts</h3>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
              {results.map((c,i) => (
                <div key={i} style={{ height:200, borderRadius:14, background:`linear-gradient(135deg,${c}50,${c}20)`, border:`1px solid ${c}40`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:48, position:"relative", cursor:"pointer" }}>
                  {["✿","⋯","◇","〈〉"][i]}
                  <div style={{ position:"absolute", bottom:10, left:10, right:10, display:"flex", gap:6 }}>
                    <button className="btn btn-primary" style={{ flex:1, justifyContent:"center", fontSize:11, padding:"6px" }}>Open in Editor</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div style={{ flex:1, display:"flex", flexDirection:"column", gap:16 }}>
        <div className="glass-card" style={{ padding:22 }}>
          <h3 style={{ fontSize:14, fontWeight:600, color:T.fog, marginBottom:16 }}>AI Color Palettes</h3>
          {palettes.map(({ name, colors }) => (
            <div key={name} style={{ marginBottom:14 }}>
              <div style={{ fontSize:12, color:T.slate, marginBottom:6 }}>{name}</div>
              <div style={{ display:"flex", gap:4 }}>{colors.map(c => <div key={c} style={{ flex:1, height:32, borderRadius:6, background:c, border:"1.5px solid rgba(255,255,255,0.1)" }} title={c} />)}</div>
            </div>
          ))}
        </div>
        <div className="glass-card" style={{ padding:22 }}>
          <h3 style={{ fontSize:14, fontWeight:600, color:T.fog, marginBottom:12 }}>Inspiration Board</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:6 }}>
            {DESIGNS.slice(0,6).map(d => <div key={d.id} style={{ height:60, borderRadius:8, background:`${d.c1}25` }}><GarmentSVG type={d.type} c1={d.c1} c2={d.c2} /></div>)}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   3D VISUALIZER MODULE
   ============================================================ */

const Visualizer3DPage = () => {
  const [model, setModel] = useState("female");
  const [view, setView] = useState("front");
  const [rotation, setRotation] = useState(0);
  const [garmentColor, setGarmentColor] = useState(T.rose);
  const [autoRotate, setAutoRotate] = useState(false);
  const dragRef = useRef(null);

  useEffect(() => {
    if (!autoRotate) return;
    const i = setInterval(() => setRotation(r => (r+1)%360), 30);
    return () => clearInterval(i);
  }, [autoRotate]);

  const startDrag = (e) => {
    const startX = e.clientX, startRot = rotation;
    const move = (me) => setRotation((startRot + (me.clientX-startX)*0.5 + 360) % 360);
    const up = () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); };
    window.addEventListener("mousemove", move); window.addEventListener("mouseup", up);
  };

  return (
    <div style={{ display:"flex", gap:24, height:"calc(100vh - 140px)" }}>
      {/* 3D viewport */}
      <div style={{ flex:1, borderRadius:16, background:`radial-gradient(ellipse at center,#2a2a42 0%,#0d0d18 80%)`, position:"relative", overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center", cursor:"grab" }} onMouseDown={startDrag}>
        {/* Floor reflection */}
        <div style={{ position:"absolute", bottom:0, left:0, right:0, height:"30%", background:"linear-gradient(180deg,transparent,rgba(0,0,0,0.4))" }} />
        {/* Mannequin */}
        <div style={{ transform:`rotateY(${rotation}deg)`, transformStyle:"preserve-3d", transition: autoRotate?"none":"transform 0.1s linear" }}>
          <svg width="220" height="420" viewBox="0 0 220 420" fill="none" style={{ filter:"drop-shadow(0 30px 40px rgba(0,0,0,0.5))" }}>
            {/* Head */}
            <ellipse cx="110" cy="35" rx="22" ry="28" fill="#D9C2A8" />
            {/* Neck */}
            <rect x="100" y="58" width="20" height="20" fill="#D9C2A8" />
            {/* Garment body */}
            {model === "female" ? (
              <>
                <path d="M110 78C80 78 55 90 48 115L30 380H190L172 115C165 90 140 78 110 78Z" fill={garmentColor} opacity="0.92" />
                <rect x="75" y="68" width="70" height="22" rx="8" fill={T.champagne} />
                <path d="M30 360Q60 350 90 360Q110 368 130 360Q160 350 190 360" stroke={T.champagne} strokeWidth="2" fill="none" opacity="0.7" />
                {[0,1,2,3,4,5].map(i => <circle key={i} cx={45+i*22} cy={250} r={4} fill="rgba(255,255,255,0.2)" />)}
              </>
            ) : model === "male" ? (
              <>
                <path d="M110 78L75 95L85 115L95 105L95 350H125V105L135 115L145 95L110 78Z" fill={garmentColor} opacity="0.92" />
                <line x1="110" y1="90" x2="110" y2="350" stroke={T.champagne} strokeWidth="2" opacity="0.5" />
                {[0,1,2,3,4].map(i => <circle key={i} cx={110} cy={120+i*40} r={3} fill={T.champagne} />)}
              </>
            ) : (
              <>
                <path d="M110 78C90 78 70 86 65 102L52 300H168L155 102C150 86 130 78 110 78Z" fill={garmentColor} opacity="0.92" />
                <rect x="85" y="70" width="50" height="16" rx="6" fill={T.champagne} />
              </>
            )}
            {/* Legs */}
            <rect x="75" y={model==="male"?350:380} width="22" height="40" fill="#D9C2A8" opacity="0.8" />
            <rect x="123" y={model==="male"?350:380} width="22" height="40" fill="#D9C2A8" opacity="0.8" />
          </svg>
        </div>

        {/* View label */}
        <div style={{ position:"absolute", top:16, left:16, background:"rgba(8,8,16,0.6)", borderRadius:8, padding:"6px 14px", fontSize:12, color:T.fog, backdropFilter:"blur(10px)" }}>
          {view.charAt(0).toUpperCase()+view.slice(1)} View · {Math.round(rotation)}°
        </div>

        {/* Drag hint */}
        <div style={{ position:"absolute", bottom:16, left:"50%", transform:"translateX(-50%)", fontSize:11, color:T.slate, background:"rgba(8,8,16,0.5)", padding:"4px 12px", borderRadius:100 }}>
          Drag to rotate · Scroll to zoom
        </div>
      </div>

      {/* Controls panel */}
      <div style={{ width:280, display:"flex", flexDirection:"column", gap:16, overflowY:"auto" }}>
        <div className="glass-card" style={{ padding:20 }}>
          <div className="panel-label">Model Type</div>
          <div style={{ display:"flex", gap:8 }}>
            {[{id:"female",label:"Female"},{id:"male",label:"Male"},{id:"kid",label:"Kid"}].map(({id,label}) => (
              <button key={id} onClick={() => setModel(id)} style={{ flex:1, padding:"10px 4px", borderRadius:8, fontSize:12, cursor:"pointer", background: model===id?T.roseGlow:T.glass, color: model===id?T.rose:T.slate, border:`1px solid ${model===id?"rgba(232,96,122,0.3)":T.glassBorder}` }}>{label}</button>
            ))}
          </div>
        </div>

        <div className="glass-card" style={{ padding:20 }}>
          <div className="panel-label">View Angle</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:10 }}>
            {[{id:"front",deg:0},{id:"back",deg:180},{id:"left",deg:90},{id:"right",deg:270}].map(({id,deg}) => (
              <button key={id} onClick={() => { setView(id); setRotation(deg); }} style={{ padding:"8px", borderRadius:8, fontSize:12, cursor:"pointer", background: view===id?T.roseGlow:T.glass, color: view===id?T.rose:T.slate, border:`1px solid ${view===id?"rgba(232,96,122,0.3)":T.glassBorder}`, textTransform:"capitalize" }}>{id}</button>
            ))}
          </div>
          <button onClick={() => setAutoRotate(!autoRotate)} className="btn btn-ghost" style={{ width:"100%", justifyContent:"center", color: autoRotate?T.rose:T.slate, borderColor: autoRotate?"rgba(232,96,122,0.3)":T.glassBorder }}>
            {IC.Refresh} {autoRotate?"Stop":"Start"} 360° Rotation
          </button>
        </div>

        <div className="glass-card" style={{ padding:20 }}>
          <div className="panel-label">Garment Color</div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
            {[T.rose,T.champagne,T.purple,T.teal,T.green,"#3B82F6","#EC4899","#F59E0B","#FFFFFF","#18181B"].map(c => (
              <div key={c} onClick={() => setGarmentColor(c)} style={{ width:28,height:28,borderRadius:7,background:c,cursor:"pointer",border: garmentColor===c?`2px solid #fff`:"2px solid rgba(255,255,255,0.15)" }} />
            ))}
          </div>
        </div>

        <div className="glass-card" style={{ padding:20 }}>
          <div className="panel-label">Environment</div>
          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
            {["Studio Light","Outdoor Natural","Fashion Week Runway"].map((env,i) => (
              <button key={env} style={{ padding:"8px 12px", borderRadius:8, fontSize:12, textAlign:"left", cursor:"pointer", background: i===0?T.roseGlow:T.glass, color: i===0?T.rose:T.slate, border:`1px solid ${i===0?"rgba(232,96,122,0.3)":T.glassBorder}` }}>{env}</button>
            ))}
          </div>
        </div>

        <button className="btn btn-primary" style={{ justifyContent:"center", padding:"12px" }}>{IC.Export} Export 3D Render</button>
      </div>
    </div>
  );
};

/* ============================================================
   MEASUREMENTS MODULE
   ============================================================ */

const MeasurementsPage = () => {
  const [profiles, setProfiles] = useState([
    { id:1, name:"My Profile", height:168, chest:92, waist:78, hip:96, shoulder:40, sleeve:58, inseam:80, isDefault:true },
    { id:2, name:"Wedding Fit", height:168, chest:90, waist:76, hip:94, shoulder:40, sleeve:58, inseam:80, isDefault:false },
  ]);
  const [activeId, setActiveId] = useState(1);
  const active = profiles.find(p => p.id===activeId);

  const fields = [
    { key:"height", label:"Height", unit:"cm" }, { key:"chest", label:"Chest", unit:"cm" },
    { key:"waist", label:"Waist", unit:"cm" }, { key:"hip", label:"Hip", unit:"cm" },
    { key:"shoulder", label:"Shoulder", unit:"cm" }, { key:"sleeve", label:"Sleeve Length", unit:"cm" },
    { key:"inseam", label:"Inseam", unit:"cm" },
  ];

  const update = (key, val) => setProfiles(profiles.map(p => p.id===activeId ? { ...p, [key]:val } : p));
  const addProfile = () => { const np = { id:Date.now(), name:"New Profile", height:170,chest:90,waist:76,hip:94,shoulder:40,sleeve:58,inseam:80, isDefault:false }; setProfiles([...profiles,np]); setActiveId(np.id); };

  return (
    <div style={{ display:"flex", gap:24 }}>
      {/* Profile list */}
      <div style={{ width:240, flexShrink:0 }}>
        <button onClick={addProfile} className="btn btn-primary" style={{ width:"100%", justifyContent:"center", marginBottom:14 }}>{IC.Plus} New Profile</button>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {profiles.map(p => (
            <div key={p.id} onClick={() => setActiveId(p.id)} style={{ padding:14, borderRadius:12, cursor:"pointer", background: activeId===p.id?T.roseGlow:T.glass, border:`1px solid ${activeId===p.id?"rgba(232,96,122,0.3)":T.glassBorder}` }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontSize:13, fontWeight:500, color:T.fog }}>{p.name}</span>
                {p.isDefault && <span className="tag tag-rose" style={{ fontSize:8 }}>Default</span>}
              </div>
              <div style={{ fontSize:11, color:T.slate, marginTop:4 }}>{p.height}cm · {p.chest}cm chest</div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit panel */}
      <div style={{ flex:1 }}>
        <div className="glass-card" style={{ padding:28 }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:24 }}>
            <input value={active.name} onChange={e => update("name", e.target.value)} className="ff" style={{ background:"none", border:"none", outline:"none", fontSize:24, fontWeight:400, color:T.fog, borderBottom:`1px solid ${T.glassBorder}`, paddingBottom:6 }} />
            <button className="btn btn-ghost" style={{ color:T.danger, borderColor:"rgba(239,68,68,0.2)" }}>{IC.Trash} Delete</button>
          </div>

          {/* Body diagram + inputs */}
          <div style={{ display:"flex", gap:32 }}>
            <div style={{ width:160, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <svg width="120" height="280" viewBox="0 0 120 280" fill="none">
                <ellipse cx="60" cy="25" rx="18" ry="22" fill="rgba(232,96,122,0.15)" stroke={T.rose} strokeWidth="1" />
                <line x1="60" y1="47" x2="60" y2="90" stroke={T.rose} strokeWidth="1.5" />
                <line x1="20" y1="75" x2="100" y2="75" stroke={T.champagne} strokeWidth="1.5" strokeDasharray="3 3" />
                <path d="M40 90C30 95 20 110 18 140L25 200L40 280" stroke={T.rose} strokeWidth="1.5" fill="none" />
                <path d="M80 90C90 95 100 110 102 140L95 200L80 280" stroke={T.rose} strokeWidth="1.5" fill="none" />
                <line x1="15" y1="115" x2="105" y2="115" stroke={T.purple} strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="18" y1="150" x2="102" y2="150" stroke={T.teal} strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="20" y1="175" x2="100" y2="175" stroke={T.green} strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="40" y1="200" x2="40" y2="280" stroke={T.rose} strokeWidth="1" opacity="0.5" />
              </svg>
            </div>
            <div style={{ flex:1, display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              {fields.map(({ key, label, unit }) => (
                <div key={key}>
                  <label style={{ fontSize:12, color:T.slate, marginBottom:6, display:"block" }}>{label}</label>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <input type="number" value={active[key]} onChange={e => update(key, parseFloat(e.target.value)||0)} className="input-field" />
                    <span style={{ fontSize:12, color:T.slate, flexShrink:0 }}>{unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop:24, display:"flex", gap:10 }}>
            <button className="btn btn-primary" style={{ gap:6 }}>{IC.Save} Save Profile</button>
            <button onClick={() => setProfiles(profiles.map(p => p.id===activeId ? {...p,isDefault:true} : {...p,isDefault:false}))} className="btn btn-ghost">Set as Default</button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   TECH PACK MODULE
   ============================================================ */

const TechPackPage = () => (
  <div style={{ display:"flex", gap:24 }}>
    <div style={{ flex:1 }}>
      <div className="glass-card" style={{ padding:32, background:"#fff" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:24, borderBottom:"2px solid #18181B", paddingBottom:16 }}>
          <div>
            <h2 className="ff" style={{ fontSize:24, color:"#18181B", fontWeight:600 }}>TECH PACK</h2>
            <p style={{ fontSize:12, color:"#71717A" }}>Bridal Lehenga Set · Style #FF-2024-001</p>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:11, color:"#71717A" }}>Generated</div>
            <div style={{ fontSize:13, color:"#18181B", fontWeight:500 }}>June 24, 2026</div>
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24, marginBottom:24 }}>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:11, color:"#71717A", marginBottom:8, fontWeight:600, letterSpacing:"0.05em", textTransform:"uppercase" }}>Front View</div>
            <div style={{ height:240, background:"#F4F4F5", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center" }}><GarmentSVG type="lehenga" c1="#C9536A" c2="#C9A96E" /></div>
          </div>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:11, color:"#71717A", marginBottom:8, fontWeight:600, letterSpacing:"0.05em", textTransform:"uppercase" }}>Back View</div>
            <div style={{ height:240, background:"#F4F4F5", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", transform:"scaleX(-1)" }}><GarmentSVG type="lehenga" c1="#C9536A" c2="#C9A96E" /></div>
          </div>
        </div>

        <div style={{ marginBottom:20 }}>
          <div style={{ fontSize:12, fontWeight:600, color:"#18181B", marginBottom:10, letterSpacing:"0.05em", textTransform:"uppercase" }}>Measurements</div>
          <table style={{ width:"100%", fontSize:13, borderCollapse:"collapse" }}>
            <tbody>
              {[["Height","168 cm"],["Chest","92 cm"],["Waist","78 cm"],["Hip","96 cm"],["Shoulder","40 cm"]].map(([k,v]) => (
                <tr key={k} style={{ borderBottom:"1px solid #E4E4E7" }}><td style={{ padding:"8px 0", color:"#71717A" }}>{k}</td><td style={{ padding:"8px 0", color:"#18181B", fontWeight:500, textAlign:"right" }}>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ marginBottom:20 }}>
          <div style={{ fontSize:12, fontWeight:600, color:"#18181B", marginBottom:10, letterSpacing:"0.05em", textTransform:"uppercase" }}>Materials</div>
          <ul style={{ fontSize:13, color:"#3F3F46", lineHeight:1.8, paddingLeft:18 }}>
            <li>Base fabric: Raw silk, rose pink (#C9536A)</li>
            <li>Embroidery: Zardozi gold thread work</li>
            <li>Lining: Pure cotton, ivory</li>
            <li>Waistband: Brocade with gold trim</li>
          </ul>
        </div>

        <div>
          <div style={{ fontSize:12, fontWeight:600, color:"#18181B", marginBottom:10, letterSpacing:"0.05em", textTransform:"uppercase" }}>Notes for Tailor</div>
          <p style={{ fontSize:13, color:"#3F3F46", lineHeight:1.7, background:"#F4F4F5", padding:14, borderRadius:8 }}>
            Hem should fall 1cm above floor. Embroidery pattern repeats every 12cm along the border. Use French seams throughout for a clean finish. Waistband requires hidden zip closure on the left side.
          </p>
        </div>
      </div>
    </div>

    <div style={{ width:260, display:"flex", flexDirection:"column", gap:14 }}>
      <div className="glass-card" style={{ padding:20 }}>
        <h3 style={{ fontSize:14, fontWeight:600, color:T.fog, marginBottom:12 }}>Export Options</h3>
        <button className="btn btn-primary" style={{ width:"100%", justifyContent:"center", marginBottom:8 }}>{IC.Export} Download PDF</button>
        <button className="btn btn-ghost" style={{ width:"100%", justifyContent:"center" }}>{IC.Share} Share with Tailor</button>
      </div>
      <div className="glass-card" style={{ padding:20 }}>
        <h3 style={{ fontSize:14, fontWeight:600, color:T.fog, marginBottom:12 }}>Send to Tailor Connect</h3>
        <p style={{ fontSize:12, color:T.slate, lineHeight:1.6, marginBottom:14 }}>Submit this tech pack to verified tailors and receive quotes within 24 hours.</p>
        <button className="btn btn-gold" style={{ width:"100%", justifyContent:"center" }}>{IC.Package} Find a Tailor</button>
      </div>
    </div>
  </div>
);

/* ============================================================
   ORDERS MODULE
   ============================================================ */

const statusColor = (s) => s==="Shipped" ? T.teal : s==="In Production" ? T.champagne : s==="Delivered" ? T.green : T.slate;

const OrdersPage = () => {
  const [selected, setSelected] = useState(ORDERS[0]);
  return (
    <div style={{ display:"flex", gap:24 }}>
      <div style={{ width:340, flexShrink:0, display:"flex", flexDirection:"column", gap:10 }}>
        {ORDERS.map(o => (
          <div key={o.id} onClick={() => setSelected(o)} className="glass-card" style={{ padding:16, cursor:"pointer", border: selected.id===o.id?"1px solid rgba(232,96,122,0.3)":`1px solid ${T.glassBorder}`, background: selected.id===o.id?T.roseGlow:T.glass }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
              <span style={{ fontSize:13, fontWeight:600, color:T.fog }}>#{o.id}</span>
              <span className="tag" style={{ background:`${statusColor(o.status)}18`, color:statusColor(o.status), border:`1px solid ${statusColor(o.status)}30` }}>{o.status}</span>
            </div>
            <div style={{ fontSize:12, color:T.slate }}>{o.design}</div>
            <div style={{ display:"flex", justifyContent:"space-between", marginTop:8, fontSize:11, color:T.slateDim }}>
              <span>{o.tailor}</span><span>₹{o.amount}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ flex:1 }}>
        <div className="glass-card" style={{ padding:28 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:24 }}>
            <div>
              <h2 className="ff" style={{ fontSize:24, color:T.fog, fontWeight:400 }}>Order #{selected.id}</h2>
              <p style={{ fontSize:13, color:T.slate, marginTop:4 }}>{selected.design} · Placed {selected.date}</p>
            </div>
            <span className="tag" style={{ background:`${statusColor(selected.status)}18`, color:statusColor(selected.status), border:`1px solid ${statusColor(selected.status)}30`, fontSize:11, padding:"6px 14px" }}>{selected.status}</span>
          </div>

          {/* Progress tracker */}
          <div style={{ display:"flex", marginBottom:32 }}>
            {["Received","In Production","Quality Check","Shipped","Delivered"].map((step,i) => {
              const stepIdx = ["Received","In Production","Quality Check","Shipped","Delivered"].indexOf(selected.status==="In Production"?"In Production":selected.status==="Shipped"?"Shipped":selected.status==="Delivered"?"Delivered":"Received");
              const done = i <= stepIdx;
              return (
                <div key={step} style={{ flex:1, textAlign:"center", position:"relative" }}>
                  {i>0 && <div style={{ position:"absolute", top:14, left:"-50%", width:"100%", height:2, background: done?T.rose:T.glassBorder, zIndex:0 }} />}
                  <div style={{ width:28,height:28,borderRadius:"50%",background: done?T.rose:T.glass, border:`2px solid ${done?T.rose:T.glassBorder}`, display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 8px",position:"relative",zIndex:1,color: done?"#fff":T.slate, fontSize:11 }}>{done?IC.Check:i+1}</div>
                  <div style={{ fontSize:10, color: done?T.fog:T.slate }}>{step}</div>
                </div>
              );
            })}
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:24 }}>
            <div>
              <div className="panel-label">Tailor</div>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:36,height:36,borderRadius:"50%",background:`linear-gradient(135deg,${T.teal},${T.purple})`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:600 }}>{selected.tailor[0]}</div>
                <div><div style={{ fontSize:13, color:T.fog }}>{selected.tailor}</div><div style={{ fontSize:11, color:T.slate }}>★ 4.8 · Mumbai</div></div>
              </div>
            </div>
            <div>
              <div className="panel-label">Payment</div>
              <div style={{ fontSize:20, color:T.fog }} className="ff">₹{selected.amount}</div>
              <div style={{ fontSize:11, color:T.green }}>Paid via Razorpay</div>
            </div>
          </div>

          <div style={{ display:"flex", gap:10 }}>
            <button className="btn btn-primary" style={{ gap:6 }}>{IC.Mail} Message Tailor</button>
            <button className="btn btn-ghost">View Tech Pack</button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   SETTINGS MODULE
   ============================================================ */

const SettingsPage = ({ onNav }) => {
  const [tab, setTab] = useState("profile");
  const tabs = [
    { id:"profile", label:"Profile", icon:IC.User },
    { id:"subscription", label:"Subscription", icon:IC.Crown },
    { id:"billing", label:"Billing", icon:IC.Card },
    { id:"notifications", label:"Notifications", icon:IC.Bell },
  ];

  return (
    <div style={{ display:"flex", gap:24 }}>
      <div style={{ width:200, flexShrink:0, display:"flex", flexDirection:"column", gap:2 }}>
        {tabs.map(({ id, label, icon }) => (
          <button key={id} onClick={() => setTab(id)} className={`sidebar-item ${tab===id?"active":""}`}>
            <span style={{ display:"flex", color: tab===id?T.rose:T.slate }}>{icon}</span><span>{label}</span>
          </button>
        ))}
      </div>

      <div style={{ flex:1, maxWidth:600 }}>
        {tab === "profile" && (
          <div className="glass-card" style={{ padding:28 }}>
            <h2 className="ff" style={{ fontSize:22, fontWeight:400, color:T.fog, marginBottom:24 }}>Profile</h2>
            <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:28 }}>
              <div style={{ width:64,height:64,borderRadius:"50%",background:`linear-gradient(135deg,${T.rose},${T.champagne})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,fontWeight:700,color:"#fff" }}>T</div>
              <div><button className="btn btn-ghost" style={{ fontSize:12 }}>Change photo</button></div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              <div><label style={{ fontSize:12, color:T.slate, marginBottom:6, display:"block" }}>Full name</label><input className="input-field" defaultValue="Tejas Chavan" /></div>
              <div><label style={{ fontSize:12, color:T.slate, marginBottom:6, display:"block" }}>Email</label><input className="input-field" defaultValue="tejas@example.com" /></div>
              <div><label style={{ fontSize:12, color:T.slate, marginBottom:6, display:"block" }}>Phone</label><input className="input-field" defaultValue="+91 98765 43210" /></div>
            </div>
            <button className="btn btn-primary" style={{ marginTop:24 }}>{IC.Save} Save Changes</button>
          </div>
        )}

        {tab === "subscription" && (
          <div>
            <div className="glass-card" style={{ padding:24, marginBottom:20, background:"rgba(232,96,122,0.06)", border:"1px solid rgba(232,96,122,0.2)" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}><span style={{ color:T.champagne }}>{IC.Crown}</span><span style={{ fontSize:16, fontWeight:600, color:T.fog }}>Pro Plan</span></div>
                <span className="tag tag-rose">Active</span>
              </div>
              <p style={{ fontSize:13, color:T.slate, marginBottom:16 }}>Renews on July 13, 2026 · ₹599/month (billed annually)</p>
              <div style={{ display:"flex", gap:10 }}>
                <button className="btn btn-ghost">Change Plan</button>
                <button className="btn btn-ghost" style={{ color:T.danger, borderColor:"rgba(239,68,68,0.2)" }}>Cancel Subscription</button>
              </div>
            </div>
            <Pricing embedded onNav={onNav} />
          </div>
        )}

        {tab === "billing" && (
          <div className="glass-card" style={{ padding:28 }}>
            <h2 className="ff" style={{ fontSize:22, fontWeight:400, color:T.fog, marginBottom:24 }}>Billing</h2>
            <div className="panel-label">Payment Method</div>
            <div style={{ display:"flex", alignItems:"center", gap:12, padding:14, background:T.glass, borderRadius:10, marginBottom:20 }}>
              {IC.Card}<span style={{ fontSize:13, color:T.fog }}>•••• •••• •••• 4242</span><span style={{ fontSize:11, color:T.slate, marginLeft:"auto" }}>Expires 08/28</span>
            </div>
            <div className="panel-label">Billing History</div>
            {[{d:"Jun 13, 2026",a:599},{d:"May 13, 2026",a:599},{d:"Apr 13, 2026",a:599}].map(({d,a}) => (
              <div key={d} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:`1px solid ${T.glassBorder}`, fontSize:13 }}>
                <span style={{ color:T.fog }}>{d}</span><span style={{ color:T.slate }}>₹{a}</span><a href="#" style={{ color:T.rose, fontSize:12 }}>Invoice</a>
              </div>
            ))}
          </div>
        )}

        {tab === "notifications" && (
          <div className="glass-card" style={{ padding:28 }}>
            <h2 className="ff" style={{ fontSize:22, fontWeight:400, color:T.fog, marginBottom:24 }}>Notifications</h2>
            {["Order updates","AI generation complete","Tailor messages","Product updates","Marketing emails"].map((label,i) => (
              <div key={label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 0", borderBottom: i<4?`1px solid ${T.glassBorder}`:"none" }}>
                <span style={{ fontSize:14, color:T.fog }}>{label}</span>
                <div style={{ width:42, height:24, borderRadius:100, background: i<3?T.rose:T.glassBorder, position:"relative", cursor:"pointer" }}>
                  <div style={{ width:18,height:18,borderRadius:"50%",background:"#fff",position:"absolute",top:3,left: i<3?21:3,transition:"left .2s" }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================
   APP SHELL WRAPPER for all post-auth pages
   ============================================================ */

const PAGE_META = {
  dashboard: { title:"Dashboard", subtitle:"Good morning, Tejas 👋" },
  designs: { title:"My Designs", subtitle:"24 designs · 3 published" },
  templates: { title:"Template Library", subtitle:"200+ fashion templates" },
  "ai-studio": { title:"AI Studio", subtitle:"Generate outfit concepts with AI" },
  visualizer: { title:"3D Visualizer", subtitle:"Preview your designs in 3D" },
  measurements: { title:"Measurements", subtitle:"Manage body measurement profiles" },
  orders: { title:"Orders", subtitle:"Track your tailor orders" },
  techpack: { title:"Tech Pack", subtitle:"Professional specs for tailors" },
  settings: { title:"Settings", subtitle:"Account & preferences" },
  "pricing-app": { title:"Upgrade Plan", subtitle:"Choose the plan that fits you" },
};

const AppShell = ({ page, onNav }) => {
  const meta = PAGE_META[page] || PAGE_META.dashboard;
  return (
    <div style={{ display:"flex", height:"100vh", overflow:"hidden", background:T.ink }}>
      <AppSidebar active={page} onNav={onNav} />
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden", minWidth:0 }}>
        <AppHeader title={meta.title} subtitle={meta.subtitle} onNav={onNav} />
        <main style={{ flex:1, overflowY:"auto", padding:24, paddingBottom: 80 }}>
          {page === "dashboard" && <Dashboard onNav={onNav} />}
          {page === "designs" && <Dashboard onNav={onNav} />}
          {page === "templates" && <TemplatesPage onNav={onNav} />}
          {page === "ai-studio" && <AIStudioPage />}
          {page === "visualizer" && <Visualizer3DPage />}
          {page === "measurements" && <MeasurementsPage />}
          {page === "orders" && <OrdersPage />}
          {page === "techpack" && <TechPackPage />}
          {page === "settings" && <SettingsPage onNav={onNav} />}
          {page === "pricing-app" && <Pricing onNav={onNav} />}
        </main>
      </div>
      <MobileBottomNav active={page} onNav={onNav} />
    </div>
  );
};

/* ============================================================
   ROOT APP — ROUTER
   ============================================================ */

export default function FashionFlowApp() {
  const [page, setPage] = useState("landing");

  const onNav = (target) => {
    setPage(target);
    window.scrollTo(0, 0);
  };

  const APP_PAGES = ["dashboard","designs","templates","ai-studio","visualizer","measurements","orders","techpack","settings","pricing-app"];

  return (
    <>
      <GlobalStyles />
      {page === "landing" && <LandingPage onNav={onNav} />}
      {(page === "signin" || page === "signup") && <AuthPage mode={page} onNav={onNav} />}
      {page === "onboarding" && <OnboardingPage onNav={onNav} />}
      {page === "editor" && <EditorModule onNav={onNav} />}
      {APP_PAGES.includes(page) && <AppShell page={page} onNav={onNav} />}
    </>
  );
}
