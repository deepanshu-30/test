import { useState, useEffect, useRef } from "react";
import logo from './logo.png'

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=Nunito+Sans:wght@300;400;600;700;800&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
:root{
  --bg:    #0d1117;
  --bg2:   #0a0e14;
  --bg3:   #131929;
  --bg4:   #1a2235;
  --gold:  #2563EB;
  --goldl: #3b82f6;
  --goldd: rgba(37,99,235,0.15);
  --goldb: rgba(37,99,235,0.35);
  --white: #FFFFFF;
  --text:  #cbd5e1;
  --muted: #64748b;
  --border:rgba(255,255,255,0.07);
  --r:     16px;
  --ffd:   'Playfair Display',serif;
  --ffb:   'Nunito Sans',sans-serif;
}
body{background:var(--bg);color:var(--text);font-family:var(--ffb);font-weight:300;overflow-x:hidden;line-height:1.6;}
::-webkit-scrollbar{width:3px;}
::-webkit-scrollbar-track{background:var(--bg2);}
::-webkit-scrollbar-thumb{background:var(--gold);border-radius:2px;}
::selection{background:var(--goldd);color:#93c5fd;}
a{text-decoration:none;}

/* INTRO */
.intro{position:fixed;inset:0;z-index:1000;background:#000;display:flex;align-items:center;justify-content:center;transition:opacity .7s ease,visibility .7s ease;}
.intro.out{opacity:0;visibility:hidden;pointer-events:none;}
.intro-svg{animation:introIn .9s cubic-bezier(.16,1,.3,1) both;}
@keyframes introIn{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:scale(1)}}
.intro-out-anim{animation:introOut .5s ease forwards;}
@keyframes introOut{to{opacity:0;transform:scale(1.15)}}
.intro-logo-img{width:280px;height:auto;object-fit:contain;filter:brightness(1.1);}

/* NAV */
nav{position:fixed;top:0;left:0;right:0;z-index:500;display:flex;align-items:center;justify-content:space-between;padding:20px 56px;transition:all .4s;}
nav.scrolled{background:rgba(30,29,27,.96);backdrop-filter:blur(20px);padding:13px 56px;border-bottom:1px solid var(--border);}
.nav-logo{display:flex;flex-direction:column;gap:1px;cursor:pointer;}
.nav-brand{font-family:var(--ffb);font-size:17px;font-weight:800;color:var(--white);letter-spacing:-.3px;text-transform:uppercase;}
.nav-brand .digi{color:#2563EB;}
.nav-brand .innovate{color:#7c3aed;}
.nav-brand .solutions{color:var(--white);font-size:11px;display:block;letter-spacing:3px;font-weight:700;}
.nav-sub{font-size:8px;letter-spacing:3px;text-transform:uppercase;color:var(--muted);font-weight:700;}
.nav-links{display:flex;gap:36px;list-style:none;position:relative;}
.nav-links>li>a{color:var(--muted);font-size:13px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;transition:color .2s;cursor:pointer;position:relative;padding-bottom:3px;}
.nav-links>li>a::after{content:'';position:absolute;bottom:0;left:0;width:0;height:1px;background:var(--gold);transition:width .3s;}
.nav-links>li>a:hover,.nav-links>li>a.active{color:var(--white);}
.nav-links>li>a:hover::after,.nav-links>li>a.active::after{width:100%;}
.nav-socials{display:flex;gap:8px;}
.soc{width:36px;height:36px;border-radius:50%;border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--muted);font-size:13px;font-weight:700;transition:all .2s;cursor:pointer;}
.soc:hover{border-color:var(--goldb);color:var(--gold);}
.hamburger{display:none;flex-direction:column;gap:5px;background:none;border:none;cursor:pointer;padding:4px;}
.hamburger span{display:block;width:22px;height:1.5px;background:var(--white);transition:all .3s;}

/* MEGA MENU */
.mega-wrap{position:relative;}
.mega-menu{
  position:absolute;top:calc(100% + 16px);left:50%;transform:translateX(-50%);
  background:var(--bg2);border:1px solid var(--border);border-radius:var(--r);
  padding:32px 36px;display:none;gap:40px;min-width:780px;
  box-shadow:0 24px 60px rgba(0,0,0,.5);
  grid-template-columns:repeat(4,1fr);
}
.mega-wrap:hover .mega-menu,.mega-menu:hover{display:grid;}
.mega-col h4{font-size:11px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:var(--gold);margin-bottom:16px;padding-bottom:8px;border-bottom:1px solid var(--goldb);}
.mega-col ul{list-style:none;display:flex;flex-direction:column;gap:10px;}
.mega-col ul li{font-size:12px;color:var(--muted);font-weight:600;letter-spacing:.5px;text-transform:uppercase;cursor:pointer;transition:color .2s;}
.mega-col ul li:hover{color:var(--gold);}

/* MOBILE MENU */
.mob{display:none;position:fixed;inset:0;z-index:499;background:var(--bg2);flex-direction:column;align-items:center;justify-content:center;gap:28px;}
.mob.open{display:flex;}
.mob a{font-family:var(--ffd);font-size:32px;font-weight:700;color:var(--white);transition:color .2s;}
.mob a:hover{color:var(--gold);}

/* HERO */
.hero{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:100px 56px 60px;gap:60px;position:relative;overflow:hidden;}
.hero::before{content:'';position:absolute;top:-100px;right:-100px;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(37,99,235,.08) 0%,transparent 70%);pointer-events:none;}
.hero-left{animation:fadeUp .9s ease .2s both;}
.hero-eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:800;letter-spacing:2.5px;text-transform:uppercase;color:var(--gold);margin-bottom:20px;}
.hero-eyebrow::before{content:'';width:24px;height:1px;background:var(--gold);}
.hero-h1{font-family:var(--ffd);font-size:clamp(38px,4.2vw,58px);font-weight:800;color:var(--white);line-height:1.08;letter-spacing:-1px;margin-bottom:10px;}
.hero-tagline{font-size:clamp(16px,1.6vw,20px);color:var(--gold);font-weight:700;margin-bottom:22px;}
.hero-p{font-size:14px;color:var(--muted);line-height:1.85;margin-bottom:10px;max-width:480px;}
.hero-btns{display:flex;gap:12px;margin-top:32px;flex-wrap:wrap;}
.btn-gold{background:var(--gold);color:#fff;padding:13px 30px;border-radius:var(--r);font-weight:800;font-size:12px;letter-spacing:.8px;text-transform:uppercase;border:none;cursor:pointer;transition:all .25s;display:inline-flex;align-items:center;gap:7px;}
.btn-gold:hover{background:var(--goldl);transform:translateY(-2px);}
.btn-out{background:transparent;color:var(--text);padding:13px 30px;border-radius:var(--r);font-weight:700;font-size:12px;letter-spacing:.8px;text-transform:uppercase;border:1px solid var(--border);cursor:pointer;transition:all .25s;display:inline-flex;align-items:center;gap:7px;}
.btn-out:hover{border-color:var(--goldb);color:var(--white);}
.hero-right{animation:fadeUp .9s ease .4s both;display:flex;align-items:center;justify-content:center;}
/* SVG Illustration */
.hero-illo{width:100%;max-width:460px;position:relative;}
.illo-card{background:var(--bg3);border:1px solid var(--border);border-radius:20px;padding:36px 32px;position:relative;overflow:hidden;}
.illo-card::before{content:'';position:absolute;bottom:-40px;left:-40px;width:180px;height:180px;border-radius:50%;border:1px solid var(--goldb);opacity:.3;}
.illo-svg-scene{width:100%;height:220px;display:flex;align-items:flex-end;justify-content:center;position:relative;overflow:hidden;}
.chart-bar{width:40px;border-radius:6px 6px 0 0;background:var(--bg4);border:1px solid var(--border);transition:all .3s;animation:barUp 1s ease both;}
.chart-bar.gold{background:var(--gold);border-color:var(--gold);}
@keyframes barUp{from{height:0}to{}}
.illo-pie{width:100px;height:100px;position:absolute;top:20px;left:20px;}
.illo-dots{display:flex;gap:6px;position:absolute;top:30px;left:140px;background:var(--bg4);border-radius:20px;padding:8px 12px;border:1px solid var(--border);}
.illo-dot{width:8px;height:8px;border-radius:50%;}
.chart-arrow{position:absolute;bottom:60px;right:60px;color:var(--gold);font-size:28px;transform:rotate(-40deg);animation:arrowBounce 2s ease-in-out infinite;}
@keyframes arrowBounce{0%,100%{transform:rotate(-40deg) translateY(0)}50%{transform:rotate(-40deg) translateY(-6px)}}
.illo-stats{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px;}
.illo-stat{background:var(--bg4);border-radius:10px;padding:14px 16px;border:1px solid var(--border);}
.illo-stat-n{font-family:var(--ffd);font-size:24px;font-weight:700;color:var(--gold);line-height:1;}
.illo-stat-l{font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:1px;margin-top:3px;}

@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}

/* SECTIONS */
section{padding:96px 56px;}
.sec-label{font-size:10px;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:var(--gold);margin-bottom:12px;display:flex;align-items:center;gap:10px;}
.sec-label::before{content:'';width:24px;height:1px;background:var(--gold);}
.sec-label.center{justify-content:center;}
.sec-label.center::before{display:none;}
.sec-h{font-family:var(--ffd);font-size:clamp(30px,3.8vw,50px);font-weight:800;color:var(--white);line-height:1.1;letter-spacing:-1px;margin-bottom:14px;}
.sec-sub{font-size:14px;color:var(--muted);line-height:1.85;}
.sec-sub.center{text-align:center;max-width:640px;margin:0 auto;}
.sec-h.center{text-align:center;}

/* PROCESS */
#process{background:var(--bg);}
.proc-top{text-align:center;margin-bottom:56px;}
.proc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;}
.proc-card{background:var(--bg3);border:1px solid var(--border);border-radius:var(--r);padding:36px 24px 28px;display:flex;flex-direction:column;align-items:center;text-align:center;transition:all .35s;position:relative;overflow:hidden;}
.proc-card::after{content:'';position:absolute;inset:0;border-radius:var(--r);border:1px solid var(--goldb);opacity:0;transition:opacity .3s;}
.proc-card:hover{background:var(--bg4);transform:translateY(-8px);}
.proc-card:hover::after{opacity:1;}
.proc-card.active{background:var(--bg4);border-color:var(--goldb);}
.proc-badge{width:46px;height:46px;border-radius:50%;background:var(--goldd);border:1.5px solid var(--goldb);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:var(--gold);margin-bottom:22px;font-family:var(--ffb);}
.proc-icon-wrap{width:60px;height:60px;border-radius:50%;background:var(--goldd);border:1px solid var(--goldb);display:flex;align-items:center;justify-content:center;margin-bottom:18px;}
.proc-svg{width:28px;height:28px;fill:none;stroke:var(--gold);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}
.proc-title{font-size:12px;font-weight:800;letter-spacing:2.5px;text-transform:uppercase;color:var(--white);}

/* ABOUT */
#about{background:var(--bg2);}
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center;}
.about-vis{display:flex;align-items:center;justify-content:center;}
.about-illo{width:100%;max-width:440px;background:var(--bg3);border:1px solid var(--border);border-radius:20px;padding:40px;min-height:380px;position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;}
.about-illo::before{content:'';position:absolute;top:-60px;right:-60px;width:200px;height:200px;border-radius:50%;border:1px solid var(--goldb);opacity:.25;}
.about-bg-letter{position:absolute;font-family:var(--ffd);font-size:200px;font-weight:800;color:var(--gold);opacity:.04;top:50%;left:50%;transform:translate(-50%,-50%);user-select:none;pointer-events:none;line-height:1;}
.about-pills{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;position:relative;z-index:1;}
.a-pill{background:var(--bg4);border:1px solid var(--border);border-radius:100px;padding:8px 16px;font-size:12px;color:var(--text);font-weight:600;transition:all .2s;white-space:nowrap;}
.a-pill:hover{border-color:var(--goldb);color:var(--gold);}
.about-content{display:flex;flex-direction:column;gap:18px;}
.about-p{font-size:14px;color:var(--muted);line-height:1.85;}
.about-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:4px;}
.astat{background:var(--bg3);border:1px solid var(--border);border-radius:12px;padding:18px 14px;text-align:center;}
.astat-n{font-family:var(--ffd);font-size:26px;font-weight:700;color:var(--gold);line-height:1;margin-bottom:4px;}
.astat-l{font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:1px;}

/* SERVICES SLIDER */
#services{background:var(--bg);}
.srv-head{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:48px;flex-wrap:wrap;gap:20px;}
.srv-slider-wrap{position:relative;overflow:hidden;width:100%;}
.srv-slider{display:flex;gap:16px;will-change:transform;}
.srv-card{background:var(--bg3);border:1px solid var(--border);border-radius:var(--r);padding:36px 28px;flex-shrink:0;position:relative;overflow:hidden;cursor:default;transition:background .3s,border-color .3s;}
.srv-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--gold),transparent);opacity:0;transition:opacity .3s;}
.srv-card:hover{background:var(--bg4);border-color:var(--goldb);}
.srv-card:hover::before{opacity:1;}
.srv-icon-circle{width:58px;height:58px;border-radius:50%;background:var(--goldd);border:1px solid var(--goldb);display:flex;align-items:center;justify-content:center;margin-bottom:22px;}
.srv-icon-svg{width:26px;height:26px;fill:none;stroke:var(--gold);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}
.srv-num{position:absolute;top:24px;right:24px;font-size:11px;font-weight:800;color:rgba(255,255,255,0.1);letter-spacing:2px;}
.srv-title{font-family:var(--ffd);font-size:18px;font-weight:700;color:var(--white);margin-bottom:10px;line-height:1.2;}
.srv-desc{font-size:13px;color:var(--muted);line-height:1.75;margin-bottom:18px;}
.srv-tags{display:flex;flex-wrap:wrap;gap:6px;}
.stag{font-size:10px;padding:4px 10px;background:var(--bg4);border:1px solid var(--border);border-radius:100px;color:var(--muted);}
.srv-arrow{color:var(--gold);font-size:14px;position:absolute;bottom:24px;right:24px;opacity:0;transition:all .3s;}
.srv-card:hover .srv-arrow{opacity:1;transform:translate(3px,-3px);}
.slider-btns{display:flex;align-items:center;gap:14px;margin-top:32px;justify-content:center;}
.sldr-btn{width:44px;height:44px;border-radius:50%;background:var(--bg3);border:1px solid var(--border);color:var(--muted);font-size:18px;cursor:pointer;transition:all .2s;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.sldr-btn:hover:not(:disabled){border-color:var(--goldb);color:var(--gold);}
.sldr-btn:disabled{opacity:.28;cursor:not-allowed;}
.slider-dots{display:flex;gap:8px;align-items:center;}
.sdot{width:8px;height:8px;border-radius:50%;background:var(--bg4);border:1px solid var(--muted);cursor:pointer;transition:all .3s ease;}
.sdot.active{background:var(--gold);border-color:var(--gold);width:24px;border-radius:4px;}

/* STATS */
#stats{background:var(--bg2);text-align:center;}
.stats-title-row{margin-bottom:20px;}
.stats-desc{max-width:700px;margin:0 auto 56px;font-size:14px;color:var(--muted);line-height:1.8;text-align:center;}
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;}
.stat-card{background:var(--bg3);border:1px solid var(--border);border-radius:var(--r);padding:36px 20px;transition:all .3s;display:flex;flex-direction:column;align-items:center;}
.stat-card:hover{border-color:var(--goldb);transform:translateY(-4px);}
.stat-icon{font-size:28px;margin-bottom:18px;color:var(--gold);}
.stat-num{font-family:var(--ffd);font-size:52px;font-weight:800;color:var(--gold);line-height:1;margin-bottom:10px;}
.stat-label{font-size:11px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:var(--muted);}

/* SERVICES GRID (full) */
#services-full{background:var(--bg);}
.sfull-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border:1px solid var(--border);}
.sfull-col{padding:32px 28px;border-right:1px solid var(--border);}
.sfull-col:last-child{border-right:none;}
.sfull-col h4{font-size:11px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:var(--gold);margin-bottom:18px;padding-bottom:10px;border-bottom:1px solid var(--goldb);}
.sfull-col ul{list-style:none;display:flex;flex-direction:column;gap:10px;}
.sfull-col ul li{font-size:12px;color:var(--muted);font-weight:600;letter-spacing:.5px;text-transform:uppercase;cursor:pointer;transition:color .2s;line-height:1.4;}
.sfull-col ul li:hover{color:var(--gold);}
.sfull-quote{text-align:center;padding:28px;font-size:16px;color:var(--gold);font-style:italic;border-top:1px solid var(--border);font-family:var(--ffd);}

/* TESTIMONIALS */
#testimonials{background:var(--bg2);}
.testi-head{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:48px;flex-wrap:wrap;gap:20px;}
.testi-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;}
.testi-card{background:var(--bg3);border:1px solid var(--border);border-radius:var(--r);padding:30px 26px;transition:all .3s;}
.testi-card:hover{background:var(--bg4);border-color:var(--goldb);transform:translateY(-4px);}
.testi-stars{color:var(--gold);font-size:12px;letter-spacing:3px;margin-bottom:14px;}
.testi-q{font-family:var(--ffd);font-size:40px;color:var(--goldb);line-height:1;margin-bottom:6px;}
.testi-text{font-size:13px;color:var(--muted);line-height:1.8;margin-bottom:22px;}
.testi-divider{height:1px;background:var(--border);margin-bottom:18px;}
.testi-author{display:flex;align-items:center;gap:12px;}
.testi-av{width:36px;height:36px;border-radius:50%;background:var(--goldd);border:1px solid var(--goldb);display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0;}
.testi-name{font-size:13px;font-weight:700;color:var(--white);}
.testi-role{font-size:11px;color:var(--muted);margin-top:1px;}

/* PRICING */
#pricing{background:var(--bg);}
.price-head{text-align:center;margin-bottom:52px;}
.price-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;}
.p-card{background:var(--bg3);border:1px solid var(--border);border-radius:var(--r);padding:38px 30px;transition:all .3s;position:relative;}
.p-card:hover{transform:translateY(-5px);}
.p-card.feat{background:var(--bg4);border-color:var(--goldb);}
.p-badge{position:absolute;top:-1px;left:50%;transform:translateX(-50%);background:var(--gold);color:#1a1100;font-size:10px;font-weight:800;letter-spacing:2px;padding:5px 18px;border-radius:0 0 10px 10px;white-space:nowrap;}
.p-tier{font-size:10px;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:var(--muted);margin-bottom:16px;}
.p-price{font-family:var(--ffd);font-size:46px;font-weight:800;color:var(--white);line-height:1;margin-bottom:4px;}
.p-price span{font-size:15px;font-family:var(--ffb);color:var(--muted);font-weight:400;}
.p-desc{font-size:13px;color:var(--muted);margin-bottom:24px;line-height:1.6;}
.p-divider{height:1px;background:var(--border);margin-bottom:22px;}
.p-features{list-style:none;display:flex;flex-direction:column;gap:11px;margin-bottom:28px;}
.p-features li{font-size:13px;color:var(--text);display:flex;align-items:flex-start;gap:9px;line-height:1.4;}
.p-features li::before{content:'✓';color:var(--gold);font-weight:800;font-size:11px;margin-top:2px;flex-shrink:0;}
.p-btn{display:block;width:100%;text-align:center;padding:13px;border:1px solid var(--border);color:var(--white);font-weight:800;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;border-radius:var(--r);background:transparent;cursor:pointer;transition:all .25s;}
.p-btn:hover,.feat .p-btn{background:var(--gold);border-color:var(--gold);color:#1a1100;}

/* CONTACT */
#contact{background:var(--bg2);}
.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:start;margin-top:56px;}
.cform{display:flex;flex-direction:column;gap:15px;}
.crow{display:grid;grid-template-columns:1fr 1fr;gap:15px;}
.cgrp{display:flex;flex-direction:column;gap:7px;}
.clbl{font-size:10px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:var(--muted);}
.cinp,.csel,.cta{background:var(--bg3);border:1px solid var(--border);color:var(--white);padding:13px 15px;font-family:var(--ffb);font-size:13px;font-weight:300;outline:none;border-radius:12px;width:100%;transition:border-color .2s;}
.cinp:focus,.csel:focus,.cta:focus{border-color:var(--goldb);}
.cta{height:108px;resize:vertical;}
.csel option{background:var(--bg3);}
.csuccess{background:rgba(19,136,8,.1);border:1px solid rgba(19,136,8,.3);color:#5cbf5a;padding:13px 16px;border-radius:12px;font-size:13px;display:flex;align-items:center;gap:8px;}
.cinfo{display:flex;flex-direction:column;gap:26px;}
.ci{display:flex;gap:16px;align-items:flex-start;}
.ci-icon{width:44px;height:44px;border-radius:12px;background:var(--goldd);border:1px solid var(--goldb);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;}
.ci-lbl{font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:1.5px;margin-bottom:3px;}
.ci-val{font-size:15px;font-weight:700;color:var(--white);}
.ci-box{padding:22px;background:var(--goldd);border:1px solid var(--goldb);border-radius:var(--r);margin-top:4px;}
.ci-box-h{font-weight:800;font-size:13px;color:var(--gold);margin-bottom:7px;}
.ci-box-p{font-size:12px;color:var(--muted);line-height:1.7;}

/* FOOTER */
footer{background:var(--bg2);border-top:1px solid var(--border);padding:56px 56px 28px;}
.foot-top{display:grid;grid-template-columns:1fr 2fr 1fr;gap:48px;margin-bottom:48px;}
.foot-brand-name{font-family:var(--ffd);font-size:19px;font-weight:800;color:var(--white);margin-bottom:10px;}
.foot-brand-name span{color:var(--gold);}
.foot-brand-tag{font-size:13px;color:var(--muted);line-height:1.7;}
.foot-mid{padding:0 24px;border-left:1px solid var(--border);border-right:1px solid var(--border);}
.foot-mid-head{font-size:14px;font-weight:800;color:var(--white);margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid var(--goldb);}
.foot-mid-text{font-size:13px;color:var(--muted);line-height:1.8;}
.foot-quote{font-size:15px;color:var(--gold);font-style:italic;font-family:var(--ffd);margin-top:16px;}
.foot-right-head{font-size:14px;font-weight:800;color:var(--white);margin-bottom:16px;padding-bottom:8px;border-bottom:1px solid var(--goldb);}
.foot-socs{display:flex;gap:10px;margin-bottom:20px;}
.foot-contact{display:flex;flex-direction:column;gap:10px;}
.foot-ci{display:flex;align-items:flex-start;gap:10px;font-size:12px;color:var(--muted);line-height:1.5;}
.foot-ci span:first-child{color:var(--gold);flex-shrink:0;}
.foot-links-row{display:flex;gap:48px;margin-top:8px;flex-wrap:wrap;}
.foot-col{display:flex;flex-direction:column;gap:8px;}
.foot-col-h{font-size:10px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:var(--gold);margin-bottom:4px;}
.foot-col a{font-size:12px;color:var(--muted);transition:color .2s;cursor:pointer;}
.foot-col a:hover{color:var(--gold);}
.foot-bottom{display:flex;justify-content:space-between;align-items:center;padding-top:22px;border-top:1px solid var(--border);flex-wrap:wrap;gap:10px;}
.foot-copy{font-size:11px;color:var(--muted);}

/* WA */
.wa{position:fixed;bottom:30px;right:30px;z-index:400;width:52px;height:52px;border-radius:50%;background:#25D366;display:flex;align-items:center;justify-content:center;font-size:26px;box-shadow:0 4px 20px rgba(37,211,102,.35);transition:transform .2s;text-decoration:none;}
.wa:hover{transform:scale(1.1);}

/* SCROLL REVEAL */
.reveal{opacity:0;transform:translateY(32px);transition:opacity .7s ease,transform .7s ease;}
.reveal.visible{opacity:1;transform:translateY(0);}

/* RESPONSIVE */
@media(max-width:1100px){
  nav,nav.scrolled{padding:16px 28px;}
  section{padding:72px 28px;}
  footer{padding:48px 28px 24px;}
  .hero{grid-template-columns:1fr;padding:100px 28px 60px;}
  .hero-right{display:none;}
  .proc-grid{grid-template-columns:repeat(2,1fr);}
  .stats-grid{grid-template-columns:repeat(2,1fr);}
  .about-grid{grid-template-columns:1fr;}
  .about-vis{display:none;}
  .price-grid{grid-template-columns:1fr 1fr;}
  .testi-grid{grid-template-columns:1fr 1fr;}
  .contact-grid{grid-template-columns:1fr;}
  .sfull-grid{grid-template-columns:repeat(2,1fr);}
  .sfull-col:nth-child(2){border-right:none;}
  .sfull-col:nth-child(3){border-right:1px solid var(--border);}
  .sfull-col:last-child{border-right:none;}
  .foot-top{grid-template-columns:1fr;}
  .foot-mid{padding:0;border:none;border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:20px 0;}
  .mega-menu{min-width:600px;}
}
@media(max-width:768px){
  nav,nav.scrolled{padding:14px 18px;}
  section{padding:60px 18px;}
  footer{padding:40px 18px 22px;}
  .nav-links,.nav-socials{display:none;}
  .hamburger{display:flex;}
  .hero{padding:90px 18px 50px;}
  .proc-grid{grid-template-columns:1fr 1fr;}
  .stats-grid{grid-template-columns:1fr 1fr;}
  .price-grid{grid-template-columns:1fr;}
  .testi-grid{grid-template-columns:1fr;}
  .crow{grid-template-columns:1fr;}
  .sfull-grid{grid-template-columns:1fr 1fr;}
  .sfull-col:nth-child(odd){border-right:1px solid var(--border);}
  .sfull-col:nth-child(even){border-right:none;}
}
@media(max-width:480px){
  .proc-grid{grid-template-columns:1fr 1fr;}
  .stats-grid{grid-template-columns:1fr 1fr;}
  .hero-btns{flex-direction:column;}
  .btn-gold,.btn-out{justify-content:center;}
}
`;

/* ── ICON SVG PATHS ── */
const Icon = ({ name, cls = "" }) => {
  const paths = {
    search: <><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="22" y2="22"/></>,
    gear:   <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
    rocket: <><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></>,
    hands:  <><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></>,
    code:   <><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></>,
    mobile: <><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></>,
    chart:  <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
    megaphone:<><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></>,
    globe:  <><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></>,
    palette:<><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></>,
    video:  <><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></>,
    star:   <><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></>,
    check:  <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></>,
    users:  <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    award:  <><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></>,
    fb:     <><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></>,
    ig:     <><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></>,
    li:     <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></>,
  };
  return (
    <svg className={cls} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      {paths[name]}
    </svg>
  );
};

const SERVICES = [
  { icon:"code",     num:"01", title:"Website Development",        desc:"Modern, fast, SEO-optimized websites. From simple landing pages to complex eCommerce platforms built for Indian businesses.", tags:["React","Next.js","WordPress","eCommerce"] },
  { icon:"mobile",   num:"02", title:"Mobile App Development",     desc:"Native and hybrid mobile apps for Android & iOS. Intuitive UX designed for Indian users in Hindi and English.", tags:["Android","iOS","React Native","Flutter"] },
  { icon:"megaphone",num:"03", title:"Voice AI Agent",             desc:"AI phone agents that call leads, qualify them, and book appointments 24/7 — fully automated with Hindi + English support.", tags:["Vapi","GPT-4o","n8n","Calendar"] },
  { icon:"chart",    num:"04", title:"Digital Marketing",          desc:"SEO, Google Ads, social media marketing, and performance campaigns designed to grow your brand in India's digital landscape.", tags:["SEO","PPC","Social Media","GMB"] },
  { icon:"globe",    num:"05", title:"WhatsApp AI Chatbot",        desc:"Smart WhatsApp bots that answer queries, take orders, and support customers 24/7 without any manual effort.", tags:["WhatsApp API","AI","Automation"] },
  { icon:"palette",  num:"06", title:"Branding & Design",         desc:"Logo design, brand identity, UI/UX, graphic design, and video production to make your brand unforgettable.", tags:["Logo","UI/UX","Branding","Video"] },
  { icon:"star",     num:"07", title:"AI Content Factory",         desc:"Generate hundreds of product descriptions, Instagram captions, and marketing content in minutes using AI.", tags:["Claude AI","Instagram","Content"] },
  { icon:"video",    num:"08", title:"Custom Software Dev",        desc:"Tailored apps, dashboards, CRMs, and automation systems built exactly to your business requirements.", tags:["Full Stack","APIs","Automation","CRM"] },
];

const PROCESS = [
  { num:"01", icon:"search", title:"DISCOVER" },
  { num:"02", icon:"gear",   title:"STRATEGIZE" },
  { num:"03", icon:"rocket", title:"EXECUTE" },
  { num:"04", icon:"hands",  title:"SUPPORT" },
];

const STATS = [
  { icon:"⭐", num:"95%",  label:"Client Satisfaction" },
  { icon:"✅", num:"100%", label:"Project Completion" },
  { icon:"👥", num:"20+",  label:"Happy Clients" },
  { icon:"🏆", num:"2",    label:"Awards Won" },
];

const PRICING = [
  { tier:"Starter", price:"₹2,999", period:"/month", desc:"Perfect for small shops, salons & local businesses", featured:false,
    features:["WhatsApp Chatbot (Basic)","50 AI Content Pieces","1 Page Website","Email Support","Hindi + English"] },
  { tier:"Growth", price:"₹7,999", period:"/month", desc:"For growing businesses ready to scale with AI", featured:true,
    features:["Advanced WhatsApp Bot","150 Content Pieces/month","5 Page Website + SEO","Voice AI Agent (Basic)","Priority Support + Strategy Call"] },
  { tier:"Business", price:"₹14,999", period:"/month", desc:"Full IT + AI transformation for serious businesses", featured:false,
    features:["Full Voice AI Agent","Unlimited Content","Custom Web/App Development","Advanced Digital Marketing","Dedicated Account Manager"] },
];

const TESTIMONIALS = [
  { stars:"★★★★★", text:"DigiInnovate Solutions set up a WhatsApp bot for our restaurant. Now we get orders at 2 AM without any staff. Monthly orders increased by 40%.", name:"Ramesh Gupta", role:"Restaurant Owner, Jaipur", av:"👨‍🍳" },
  { stars:"★★★★★", text:"They built our website and automated our invoice processing. What used to take 3 hours now takes 5 minutes. Best investment we made this year.", name:"Priya Sharma", role:"CA, Jaipur", av:"👩‍💼" },
  { stars:"★★★★★", text:"The Voice AI agent books site visits for us automatically. We went from 10 to 35 site visits per week without hiring anyone extra.", name:"Vikram Singh", role:"Real Estate Developer, Jaipur", av:"🏗️" },
];

const MEGA = {
  "Website Development": ["E-Commerce Website","Content Management System (CMS)","Responsive Web Design","Progressive WebApp","Landing Pages"],
  "Mobile App Dev": ["Android App Development","iOS App Development","Hybrid App Development","React Native Apps","Flutter Apps"],
  "Digital Marketing": ["Search Engine Optimization","Content Marketing","Social Media Marketing","Email Marketing","PPC Marketing","GMB Optimization"],
  "Branding & Design": ["Graphic Design & Brand Identity","Logo Designing","UI / UX Design","Photography Studio","Video Production"],
};

export default function App() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [intro, setIntro]         = useState(true);
  const [introAnim, setIntroAnim] = useState(false);
  const [slide, setSlide]         = useState(0);
  const revealRefs                = useRef([]);
  const sliderRef                 = useRef(null);
  const wrapRef                   = useRef(null);
  const [cardW, setCardW]         = useState(0);
  const VISIBLE                   = 3;
  const GAP                       = 16;

  // Intro
  useEffect(() => {
    const t1 = setTimeout(() => setIntroAnim(true), 1200);
    const t2 = setTimeout(() => setIntro(false), 1900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // Scroll
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Reveal on scroll
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.12 });
    revealRefs.current.forEach(el => el && obs.observe(el));
    return () => obs.disconnect();
  }, [intro]);

  const addRef = (el) => { if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el); };
  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior:"smooth" }); setMenuOpen(false); };
  const lnk = (id) => (e) => { e.preventDefault(); go(id); };

  // Measure card width on mount and resize — responsive visible count
  useEffect(() => {
    const measure = () => {
      if (!wrapRef.current) return;
      const wrapW = wrapRef.current.offsetWidth;
      const visible = wrapW < 600 ? 1 : wrapW < 960 ? 2 : 3;
      const w = (wrapW - GAP * (visible - 1)) / visible;
      setCardW(w);
    };
    measure();
    window.addEventListener("resize", () => { measure(); setSlide(0); });
    return () => window.removeEventListener("resize", measure);
  }, []);

  const totalCards = SERVICES.length;
  const maxSlide   = Math.max(0, totalCards - VISIBLE);
  const prevSlide  = () => setSlide(s => Math.max(0, s - 1));
  const nextSlide  = () => setSlide(s => Math.min(maxSlide, s + 1));

  const NAV = ["HOME","SERVICES","ABOUT US","CONTACT US"];
  const NAV_IDS = ["home","services","about","contact"];

  return (
    <>
      <style>{CSS}</style>

      {/* ── INTRO ── */}
      <div className={`intro ${intro ? "" : "out"}`}>
        <img
          src={logo}
          alt="DigiInnovate Solutions"
          className={`intro-svg intro-logo-img ${introAnim ? "intro-out-anim" : ""}`}
        />
      </div>

      {/* ── WA ── */}
      <a className="wa" href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer" aria-label="WhatsApp">💬</a>

      {/* ── MOBILE MENU ── */}
      <div className={`mob ${menuOpen ? "open" : ""}`}>
        {NAV.map((n,i) => <a key={n} href={`#${NAV_IDS[i]}`} onClick={lnk(NAV_IDS[i])}>{n}</a>)}
      </div>

      {/* ── NAV ── */}
      <nav className={scrolled ? "scrolled" : ""}>
        <div className="nav-logo" onClick={lnk("home")}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <img src={logo} alt="DigiInnovate Solutions" style={{height:40,width:"auto",objectFit:"contain"}}/>
          </div>
        </div>
        <ul className="nav-links">
          <li><a onClick={lnk("home")}>HOME</a></li>
          <li className="mega-wrap">
            <a onClick={lnk("services")} className="">SERVICES ▾</a>
            <div className="mega-menu">
              {Object.entries(MEGA).map(([cat, items]) => (
                <div className="mega-col" key={cat}>
                  <h4>{cat}</h4>
                  <ul>{items.map(it => <li key={it}>{it}</li>)}</ul>
                </div>
              ))}
            </div>
          </li>
          <li><a onClick={lnk("about")}>ABOUT US</a></li>
          <li><a onClick={lnk("contact")}>CONTACT US</a></li>
        </ul>
        <div className="nav-socials">
          {[["fb","F"],["ig","In"],["li","Li"]].map(([k,l]) => (
            <div key={k} className="soc">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <Icon name={k} />
              </svg>
            </div>
          ))}
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(o => !o)}>
          <span style={{transform: menuOpen?"rotate(45deg) translate(5px,5px)":""}}/>
          <span style={{opacity: menuOpen?0:1}}/>
          <span style={{transform: menuOpen?"rotate(-45deg) translate(4px,-4px)":""}}/>
        </button>
      </nav>

      {/* ── HERO ── */}
      <section id="home" className="hero" style={{padding:"100px 56px 60px",gap:60}}>
        <div className="hero-left">
          <div className="hero-eyebrow">🏰 Jaipur-Based IT Agency</div>
          <h1 className="hero-h1">Boost Your Business<br />with Our <span style={{color:"var(--gold)"}}>IT &amp; AI</span><br />Expertise</h1>
          <p className="hero-tagline">We help Indian brands grow and thrive.</p>
          <p className="hero-p">With cutting-edge technology and AI tools tailored for Indian businesses, we build websites, apps, chatbots, voice agents, and full digital solutions — in Hindi and English.</p>
          <p className="hero-p">Join businesses across Jaipur and Rajasthan that trust DigiInnovate Solutions to power their growth.</p>
          <div className="hero-btns">
            <button className="btn-gold" onClick={() => go("contact")}>Book Free Demo →</button>
            <button className="btn-out" onClick={() => go("services")}>Our Services</button>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-illo">
            <div className="illo-card">
              <div className="illo-svg-scene">
                {/* Chart illustration */}
                <svg width="100%" height="220" viewBox="0 0 400 220">
                  {/* Bars */}
                  {[{x:30,h:80,gold:false},{x:90,h:120,gold:false},{x:150,h:100,gold:false},{x:210,h:160,gold:true},{x:270,h:130,gold:false},{x:330,h:180,gold:true}].map((b,i) => (
                    <g key={i}>
                      <rect x={b.x} y={220-b.h} width={44} height={b.h} rx="6"
                        fill={b.gold?"#C9A87C":"#2c2a27"} stroke={b.gold?"#C9A87C":"rgba(255,255,255,0.07)"} strokeWidth="1"/>
                    </g>
                  ))}
                  {/* Trend line */}
                  <polyline points="52,160 112,130 172,140 232,80 292,100 352,50"
                    fill="none" stroke="#C9A87C" strokeWidth="2" strokeDasharray="4,3"/>
                  {/* Dots on line */}
                  {[[52,160],[112,130],[172,140],[232,80],[292,100],[352,50]].map(([cx,cy],i) => (
                    <circle key={i} cx={cx} cy={cy} r="4" fill="#C9A87C"/>
                  ))}
                  {/* Pie top-left */}
                  <g transform="translate(30,20)">
                    <circle cx="30" cy="30" r="30" fill="none" stroke="#2c2a27" strokeWidth="1"/>
                    <path d="M30,30 L30,0 A30,30 0 0,1 58,45 Z" fill="#C9A87C" opacity=".9"/>
                    <path d="M30,30 L58,45 A30,30 0 0,1 10,52 Z" fill="#9a9089" opacity=".6"/>
                    <path d="M30,30 L10,52 A30,30 0 0,1 30,0 Z" fill="#3a3835" opacity=".8"/>
                    {/* person on pie */}
                    <circle cx="50" cy="-2" r="5" fill="#dfc49e"/>
                    <line x1="50" y1="3" x2="50" y2="16" stroke="#dfc49e" strokeWidth="2"/>
                  </g>
                  {/* Chat bubble */}
                  <g transform="translate(140,20)">
                    <rect x="0" y="0" width="70" height="26" rx="13" fill="#2c2a27" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
                    <circle cx="18" cy="13" r="4" fill="#9a9089"/>
                    <circle cx="31" cy="13" r="4" fill="#C9A87C"/>
                    <circle cx="44" cy="13" r="4" fill="#9a9089"/>
                  </g>
                  {/* Arrow */}
                  <text x="350" y="40" fontSize="22" fill="#C9A87C" transform="rotate(-35,350,40)">↑</text>
                  {/* Person figures */}
                  <g transform="translate(5,160)">
                    <circle cx="8" cy="-20" r="6" fill="#e2d8cc"/>
                    <line x1="8" y1="-14" x2="8" y2="0" stroke="#e2d8cc" strokeWidth="2"/>
                    <line x1="8" y1="-8" x2="2" y2="-2" stroke="#e2d8cc" strokeWidth="1.5"/>
                    <line x1="8" y1="-8" x2="14" y2="-2" stroke="#e2d8cc" strokeWidth="1.5"/>
                  </g>
                  <g transform="translate(355,140)">
                    <circle cx="8" cy="-20" r="6" fill="#dfc49e"/>
                    <line x1="8" y1="-14" x2="8" y2="0" stroke="#dfc49e" strokeWidth="2"/>
                  </g>
                </svg>
              </div>
              <div className="illo-stats">
                <div className="illo-stat"><div className="illo-stat-n">24/7</div><div className="illo-stat-l">Availability</div></div>
                <div className="illo-stat"><div className="illo-stat-n">3–7</div><div className="illo-stat-l">Days Delivery</div></div>
                <div className="illo-stat"><div className="illo-stat-n">8+</div><div className="illo-stat-l">IT Services</div></div>
                <div className="illo-stat"><div className="illo-stat-n">₹0</div><div className="illo-stat-l">Demo Cost</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section id="process" ref={addRef} className="reveal">
        <div className="proc-top">
          <div className="sec-label center">How We Work</div>
          <h2 className="sec-h center">Crafting Your Vision into Reality</h2>
          <p className="sec-sub center">At DigiInnovate Solutions, we combine innovative IT strategies with creative expertise to deliver digital solutions that elevate your brand. Our streamlined process ensures your ideas are transformed into impactful results that captivate and convert.</p>
        </div>
        <div className="proc-grid">
          {PROCESS.map((p,i) => (
            <div className={`proc-card ${i===0?"active":""}`} key={p.num}>
              <div className="proc-badge">{p.num}</div>
              <div className="proc-icon-wrap">
                <svg className="proc-svg" viewBox="0 0 24 24">
                  <Icon name={p.icon}/>
                </svg>
              </div>
              <div className="proc-title">{p.title}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" ref={addRef} className="reveal">
        <div className="about-grid">
          <div className="about-vis">
            <div className="about-illo">
              <div className="about-bg-letter">B</div>
              <div className="about-pills">
                {["🇮🇳 Made for India","⚡ Fast Delivery","🗣️ Hindi + English","💬 WhatsApp Support","🤖 AI Powered","📱 App Development","🌐 Web Experts","💰 Affordable","🔧 We Build & Maintain"].map(p => (
                  <span className="a-pill" key={p}>{p}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="about-content">
            <div className="sec-label">About Us</div>
            <h2 className="sec-h">From Vision to Victory —<br />Bringing Your Brand to Life</h2>
            <p className="hero-tagline" style={{fontSize:16,marginBottom:4}}>Empowering brands through strategy, creativity &amp; innovation.</p>
            <p className="about-p">At DigiInnovate Solutions, we offer a comprehensive suite of IT and digital solutions designed to elevate your brand from ideation to execution. Whether you're establishing your identity, building your website, automating your workflows, or expanding your digital presence — we provide the essential tools to ensure your brand thrives.</p>
            <p className="about-p">We are a Jaipur-based team of builders, not just consultants. We understand Rajasthan's business landscape and build solutions in Hindi and English. We support you on WhatsApp, not through slow ticket systems.</p>
            <div className="about-stats">
              <div className="astat"><div className="astat-n">95%</div><div className="astat-l">Client Satisfaction</div></div>
              <div className="astat"><div className="astat-n">20+</div><div className="astat-l">Happy Clients</div></div>
              <div className="astat"><div className="astat-n">2</div><div className="astat-l">Awards Won</div></div>
            </div>
            <div style={{display:"flex",gap:12,marginTop:8,flexWrap:"wrap"}}>
              <button className="btn-gold" onClick={() => go("contact")}>Get Started →</button>
              <button className="btn-out" onClick={() => go("services")}>View Services</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section id="stats" ref={addRef} className="reveal" style={{background:"var(--bg)"}}>
        <div className="stats-title-row">
          <div className="sec-label center">Our Numbers</div>
          <h2 className="sec-h center">From Vision to Victory —<br />Bringing Your Brand to Life</h2>
        </div>
        <p className="stats-desc">At DigiInnovate Solutions, we offer a comprehensive suite of IT and digital services designed to elevate your brand. Whether you're establishing your identity or expanding your presence, we provide the essential tools to ensure your brand thrives.</p>
        <div className="stats-grid">
          {STATS.map(st => (
            <div className="stat-card" key={st.label}>
              <div className="stat-icon">{st.icon}</div>
              <div className="stat-num">{st.num}</div>
              <div className="stat-label">{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES SLIDER ── */}
      <section id="services" ref={addRef} className="reveal" style={{background:"var(--bg2)"}}>
        <div className="srv-head">
          <div>
            <div className="sec-label">What We Build</div>
            <h2 className="sec-h">Elevate Your Brand<br />with Our Services</h2>
          </div>
          <p className="sec-sub" style={{maxWidth:420}}>Complete IT solutions — websites, apps, AI agents, digital marketing, and more. All under one roof.</p>
        </div>
        <div className="srv-slider-wrap" ref={wrapRef}>
          <div
            ref={sliderRef}
            className="srv-slider"
            style={{
              transform: cardW ? `translateX(-${slide * (cardW + GAP)}px)` : "translateX(0)",
              transition: "transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)",
            }}
          >
            {SERVICES.map(sv => (
              <div
                className="srv-card"
                key={sv.num}
                style={{ width: cardW || "calc(33.333% - 11px)", minWidth: cardW || "calc(33.333% - 11px)" }}
              >
                <div className="srv-num">{sv.num}</div>
                <div className="srv-icon-circle">
                  <svg className="srv-icon-svg" viewBox="0 0 24 24"><Icon name={sv.icon}/></svg>
                </div>
                <h3 className="srv-title">{sv.title}</h3>
                <p className="srv-desc">{sv.desc}</p>
                <div className="srv-tags">{sv.tags.map(t=><span className="stag" key={t}>{t}</span>)}</div>
                <div className="srv-arrow">↗</div>
              </div>
            ))}
          </div>
        </div>
        <div className="slider-btns">
          <button className="sldr-btn" onClick={prevSlide} disabled={slide === 0}>←</button>
          <div className="slider-dots">
            {Array.from({ length: maxSlide + 1 }).map((_, i) => (
              <div key={i} className={`sdot ${slide === i ? "active" : ""}`} onClick={() => setSlide(i)} />
            ))}
          </div>
          <button className="sldr-btn" onClick={nextSlide} disabled={slide >= maxSlide}>→</button>
        </div>
      </section>

      {/* ── SERVICES FULL GRID (KontentKraft mega style) ── */}
      <section id="services-full" ref={addRef} className="reveal">
        <div style={{marginBottom:40}}>
          <div className="sec-label">Full Service Catalogue</div>
          <h2 className="sec-h">Everything Your Business Needs</h2>
        </div>
        <div className="sfull-grid">
          {Object.entries(MEGA).map(([cat, items]) => (
            <div className="sfull-col" key={cat}>
              <h4>{cat}</h4>
              <ul>{items.map(it => <li key={it}>{it}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="sfull-quote">We offer a wide range of IT and AI services to help your business grow.</div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" ref={addRef} className="reveal" style={{background:"var(--bg2)"}}>
        <div className="testi-head">
          <div>
            <div className="sec-label">Client Stories</div>
            <h2 className="sec-h">Real Results,<br />Real Businesses</h2>
          </div>
          <p className="sec-sub" style={{maxWidth:380}}>Businesses across Jaipur and Rajasthan trust DigiInnovate Solutions to power their digital growth.</p>
        </div>
        <div className="testi-grid">
          {TESTIMONIALS.map(t => (
            <div className="testi-card" key={t.name}>
              <div className="testi-stars">{t.stars}</div>
              <div className="testi-q">"</div>
              <p className="testi-text">{t.text}</p>
              <div className="testi-divider"/>
              <div className="testi-author">
                <div className="testi-av">{t.av}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" ref={addRef} className="reveal">
        <div className="sec-label">Get In Touch</div>
        <h2 className="sec-h">Let's Build Something<br />Great Together</h2>
        <p className="sec-sub" style={{marginTop:8,marginBottom:48}}>Reach out to us via WhatsApp, email, or visit our office in Jaipur. We respond within 2 hours.</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:16,maxWidth:900}}>
          {[
            {icon:"📍",label:"Location",   val:"Jaipur, Rajasthan, India"},
            {icon:"📱",label:"WhatsApp",   val:"+91 XXXXX XXXXX"},
            {icon:"📧",label:"Email",      val:"hello@digiinnovate.in"},
            {icon:"🌐",label:"Website",    val:"digiinnovate.in"},
            {icon:"🕐",label:"Hours",      val:"Mon–Sat, 10 AM – 7 PM"},
            {icon:"💬",label:"Languages",  val:"Hindi & English"},
          ].map(c=>(
            <div key={c.label} style={{background:"var(--bg3)",border:"1px solid var(--border)",borderRadius:16,padding:"24px 20px",display:"flex",gap:16,alignItems:"flex-start",transition:"border-color .2s"}}
              onMouseEnter={e=>e.currentTarget.style.borderColor="var(--goldb)"}
              onMouseLeave={e=>e.currentTarget.style.borderColor="var(--border)"}
            >
              <div className="ci-icon">{c.icon}</div>
              <div><div className="ci-lbl">{c.label}</div><div className="ci-val">{c.val}</div></div>
            </div>
          ))}
        </div>
        <div style={{marginTop:40,padding:"28px 32px",background:"var(--goldd)",border:"1px solid var(--goldb)",borderRadius:16,maxWidth:900}}>
          <div style={{fontWeight:800,fontSize:16,color:"var(--gold)",marginBottom:10}}>⚡ Ready to get started?</div>
          <p style={{fontSize:14,color:"var(--muted)",lineHeight:1.7,marginBottom:20}}>Click the WhatsApp button below or send us an email. We'll get back to you within 2 hours and schedule a free consultation call.</p>
          <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer"
            style={{display:"inline-flex",alignItems:"center",gap:8,background:"#25D366",color:"white",padding:"13px 28px",borderRadius:12,fontWeight:800,fontSize:13,letterSpacing:.5,textDecoration:"none"}}>
            💬 Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div className="foot-top">
          <div>
            <img src="/logo.png" alt="DigiInnovate Solutions" style={{height:44,width:"auto",objectFit:"contain",marginBottom:12}}/>
            <div className="foot-sub" style={{fontSize:8,letterSpacing:3,textTransform:"uppercase",color:"var(--muted)",fontWeight:700,marginBottom:10}}>COMPLETE IT SOLUTIONS</div>
            <p className="foot-brand-tag">Empowering every Rajasthan business with accessible, affordable IT and AI solutions. 🏰</p>
            <div style={{marginTop:16}}>
              <div className="foot-links-row">
                <div className="foot-col">
                  <div className="foot-col-h">Quick Links</div>
                  {[["Home","home"],["About Us","about"],["Services","services"],["Contact","contact"]].map(([l,id])=>(
                    <a key={l} onClick={lnk(id)}>{l}</a>
                  ))}
                </div>
                <div className="foot-col">
                  <div className="foot-col-h">Services</div>
                  {SERVICES.slice(0,5).map(s=><a key={s.title} onClick={lnk("services")}>{s.title}</a>)}
                </div>
              </div>
            </div>
          </div>
          <div className="foot-mid">
            <div className="foot-mid-head">About Us</div>
            <p className="foot-mid-text">DigiInnovate Solutions is your trusted partner in IT and digital solutions. We help brands grow through creative strategy, innovation, and excellence in execution — with AI at the core of everything we build.</p>
            <p className="foot-quote">Empowering brands through strategy, creativity &amp; innovation.</p>
          </div>
          <div>
            <div className="foot-right-head">Connect</div>
            <div className="foot-socs">
              {["fb","ig","li"].map(k=>(
                <div key={k} className="soc">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <Icon name={k}/>
                  </svg>
                </div>
              ))}
            </div>
            <div className="foot-contact">
              <div className="foot-ci"><span>📱</span><span>+91 XXXXX XXXXX</span></div>
              <div className="foot-ci"><span>📧</span><span>hello@digiinnovate.in</span></div>
              <div className="foot-ci"><span>📍</span><span>Jaipur, Rajasthan, India</span></div>
            </div>
          </div>
        </div>
        <div className="foot-bottom">
          <p className="foot-copy">© 2025 DigiInnovate Solutions. All rights reserved. Made with ❤️ in Jaipur, Rajasthan 🏰</p>
          <div className="nav-socials">
            {["fb","ig","li"].map(k=>(
              <div key={k} className="soc">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <Icon name={k}/>
                </svg>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
