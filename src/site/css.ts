export const BASE_CSS =
  "\n:root{--pet:#123047;--pet2:#0c2336;--cre:#F4F2E9;--lim:#C4D82E;--oli:#7a8a10;--ink:#16303f;--mut:#5b6f7b;--line:#dcd9cb}\n*{box-sizing:border-box;margin:0;padding:0}\nhtml{scroll-behavior:smooth}\nbody{font-family:'Poppins',system-ui,sans-serif;color:var(--ink);background:var(--cre);line-height:1.6;-webkit-font-smoothing:antialiased}\nimg{max-width:100%;display:block}\na{color:inherit;text-decoration:none}\n.wrap{max-width:1160px;margin:0 auto;padding:0 24px}\nh1,h2,h3{font-weight:800;letter-spacing:-.02em;line-height:1.08}\nh2{font-size:clamp(30px,4.2vw,48px)}\nem{font-style:normal;color:var(--lim)}\n.on-light em{color:var(--oli)}\n.kicker{font-size:13px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--oli);margin-bottom:14px}\n.dark .kicker{color:var(--lim)}\nsection{padding:96px 0}\n.btn{display:inline-flex;align-items:center;gap:10px;padding:16px 28px;border-radius:999px;font-weight:600;font-size:16px;border:2px solid transparent;transition:.2s;cursor:pointer;font-family:inherit}\n.btn-lim{background:var(--lim);color:var(--pet)}\n.btn-lim:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(196,216,46,.35)}\n.btn-out{border-color:rgba(244,242,233,.4);color:var(--cre)}\n.btn-out:hover{border-color:var(--lim);color:var(--lim)}\n.btn-pet{background:var(--pet);color:var(--cre)}\n.btn-pet:hover{transform:translateY(-2px)}\n/* nav */\nheader{position:sticky;top:0;z-index:50;background:rgba(18,48,71,.96);backdrop-filter:blur(8px)}\n.nav{display:flex;align-items:center;justify-content:space-between;height:76px}\n.nav img{height:40px;width:auto}\n.nav nav{display:flex;gap:30px;align-items:center}\n.nav nav a{color:var(--cre);font-size:14.5px;font-weight:500;opacity:.85}\n.nav nav a:hover{opacity:1;color:var(--lim)}\n.nav .btn{padding:10px 20px;font-size:14px;opacity:1;color:var(--pet)}\n.nav .btn:hover{color:var(--pet)}\n.burger{display:none;background:none;border:0;color:var(--cre);font-size:28px;cursor:pointer}\n/* hero */\n.hero{background:var(--pet);color:var(--cre);padding:110px 0 120px;position:relative;overflow:hidden}\n.hero::after{content:\"\";position:absolute;right:-120px;top:-60px;width:620px;height:780px;background:url(/venge-icone-branco.png) no-repeat center/contain;opacity:.05}\n.hero .wrap{position:relative;z-index:1}\n.hero h1{font-size:clamp(40px,6.4vw,78px);max-width:860px}\n.hero p.lead{font-size:clamp(17px,2vw,21px);max-width:640px;margin:28px 0 38px;opacity:.88;font-weight:300}\n.hero .cta{display:flex;gap:14px;flex-wrap:wrap}\n.hero .small{margin-top:26px;font-size:14px;opacity:.65}\n/* alert strip */\n.strip{background:var(--lim);color:var(--pet);padding:22px 0}\n.strip .wrap{display:flex;gap:18px;align-items:center;justify-content:center;text-align:center;flex-wrap:wrap;font-weight:600;font-size:16.5px}\n.strip b{font-weight:800}\n.strip a{text-decoration:underline;text-underline-offset:4px;font-weight:700}\n/* grids */\n.head{max-width:700px;margin-bottom:54px}\n.head p{color:var(--mut);margin-top:16px;font-size:18px}\n.dark .head p{color:rgba(244,242,233,.75)}\n.grid{display:grid;gap:22px}\n.g3{grid-template-columns:repeat(3,1fr)}\n.g2{grid-template-columns:repeat(2,1fr)}\n.card{background:#fff;border-radius:20px;padding:34px 30px;box-shadow:0 2px 0 var(--line);border:1px solid var(--line);transition:.25s}\n.card:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(18,48,71,.10)}\n.card .ic{width:50px;height:50px;border-radius:14px;background:var(--pet);color:var(--lim);display:grid;place-items:center;font-weight:800;font-size:20px;margin-bottom:22px}\n.card h3{font-size:21px;margin-bottom:10px;letter-spacing:-.01em}\n.card p{color:var(--mut);font-size:15.5px}\n/* dark section */\n.dark{background:var(--pet);color:var(--cre)}\n.steps .card{background:rgba(244,242,233,.06);border:1px solid rgba(244,242,233,.14);box-shadow:none}\n.steps .card h3{color:var(--cre)}\n.steps .card p{color:rgba(244,242,233,.75)}\n.steps .num{font-size:54px;font-weight:800;color:var(--lim);line-height:1;margin-bottom:18px}\n/* essencial */\n.ess{display:grid;grid-template-columns:1.1fr .9fr;gap:60px;align-items:center}\n.ess ul{list-style:none;margin:28px 0 34px}\n.ess li{padding:10px 0 10px 36px;position:relative;font-size:17px;border-bottom:1px solid var(--line)}\n.ess li::before{content:\"\";position:absolute;left:0;top:16px;width:20px;height:20px;border-radius:50%;background:var(--lim) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 3 6-6.5' fill='none' stroke='%23123047' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center/20px}\n.price{background:var(--pet);color:var(--cre);border-radius:28px;padding:44px 40px;text-align:center;position:relative;overflow:hidden}\n.price .tag{display:inline-block;background:var(--lim);color:var(--pet);font-weight:700;font-size:12.5px;letter-spacing:.14em;text-transform:uppercase;padding:6px 14px;border-radius:999px}\n.price .val{font-size:68px;font-weight:800;letter-spacing:-.03em;margin:22px 0 4px;line-height:1}\n.price .val small{font-size:20px;font-weight:500;opacity:.7}\n.price p{opacity:.8;font-size:15px;margin-bottom:28px}\n.disc{font-size:13px;color:var(--mut);margin-top:22px;max-width:520px}\n/* about */\n.about{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:start}\n.about p{color:var(--mut);font-size:17px;margin-top:16px}\n.badges{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}\n.badges span{background:#fff;border:1px solid var(--line);border-radius:999px;padding:8px 16px;font-size:14px;font-weight:500}\n.team{gap:26px}\n.person img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:22px;margin-bottom:20px;border:1px solid var(--line)}\n.person h3{font-size:23px;letter-spacing:-.01em}\n.person .role{color:var(--oli);font-weight:600;font-size:14.5px;margin:4px 0 12px}\n.person p{color:var(--mut);font-size:15.5px}\n.person .tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}\n.person .tags span{background:var(--cre);border:1px solid var(--line);border-radius:999px;padding:6px 14px;font-size:13px;font-weight:500}\n/* contador */\n.cont{background:var(--pet2)}\n/* faq */\ndetails{background:#fff;border:1px solid var(--line);border-radius:16px;padding:22px 26px;margin-bottom:14px}\nsummary{cursor:pointer;font-weight:600;font-size:17px;list-style:none;display:flex;justify-content:space-between;gap:16px}\nsummary::after{content:\"+\";color:var(--oli);font-size:26px;line-height:1;font-weight:500}\ndetails[open] summary::after{content:\"–\"}\ndetails p{margin-top:14px;color:var(--mut);font-size:16px}\n/* form */\n.contact{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:start}\nform{background:rgba(244,242,233,.07);border:1px solid rgba(244,242,233,.16);border-radius:24px;padding:34px}\nlabel{display:block;font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;margin:0 0 7px;color:rgba(244,242,233,.8)}\ninput,select{width:100%;padding:14px 16px;border-radius:12px;border:1px solid rgba(244,242,233,.25);background:rgba(244,242,233,.95);color:var(--pet);font:inherit;font-size:16px;margin-bottom:18px}\ninput:focus,select:focus{outline:3px solid var(--lim)}\nform .btn{width:100%;justify-content:center}\n.fine{font-size:12.5px;opacity:.6;margin-top:14px;text-align:center}\n.info p{margin-bottom:12px;font-size:17px;opacity:.9}\n.info b{color:var(--lim)}\n/* footer */\nfooter{background:var(--pet2);color:rgba(244,242,233,.7);padding:46px 0;font-size:14px}\nfooter .wrap{display:flex;justify-content:space-between;gap:24px;flex-wrap:wrap;align-items:center}\nfooter img{height:36px}\n/* floating */\n.fab{position:fixed;right:22px;bottom:22px;z-index:60;background:#25D366;color:#fff;width:62px;height:62px;border-radius:50%;display:grid;place-items:center;box-shadow:0 10px 28px rgba(0,0,0,.28);transition:.2s}\n.fab:hover{transform:scale(1.08)}\n.fab svg{width:32px;height:32px;fill:#fff}\n@media(max-width:900px){\n section{padding:70px 0}\n .g3,.g2,.ess,.about,.contact{grid-template-columns:1fr}\n .ess,.about,.contact{gap:40px}\n .burger{display:block}\n .nav nav{display:none;position:absolute;top:76px;left:0;right:0;background:var(--pet);flex-direction:column;padding:24px;gap:20px;align-items:flex-start}\n .nav nav.open{display:flex}\n .hero{padding:80px 0 90px}\n .price .val{font-size:56px}\n}\n\n/* mapa 3D */\n.brasil{background:var(--pet2);overflow:hidden}\n.bra{display:grid;grid-template-columns:.9fr 1.1fr;gap:40px;align-items:center}\n.bra-txt p{color:rgba(244,242,233,.78);font-size:18px;margin:18px 0 26px;max-width:520px}\n.bra-list{list-style:none;margin:0 0 30px;display:grid;gap:14px}\n.bra-list li{display:flex;gap:16px;align-items:center}\n.bra-list b{font-size:40px;font-weight:800;color:var(--lim);line-height:1;min-width:58px}\n.bra-list span{font-size:15.5px;color:rgba(244,242,233,.85);max-width:340px}\n.scene{position:relative;perspective:1500px;perspective-origin:50% 30%}\n.stage{position:relative;width:min(100%,560px);aspect-ratio:613/639;margin:-10px auto -70px;transform-style:preserve-3d;transform:rotateX(52deg) rotateZ(-14deg)}\n.ly{position:absolute;inset:0;width:100%;height:100%;overflow:visible}\n.ly.side{stroke:rgba(0,0,0,.25);stroke-width:.6}\n.ly.shadow{transform:translateZ(-34px);fill:#000;opacity:.55;filter:blur(7px)}\n.st{fill:#1f5578;stroke:#C4D82E;stroke-width:.9;stroke-linejoin:round;transition:fill .2s;cursor:pointer}\n.st:hover{fill:#2b7099}\n.lbl text{font:700 7.5px 'Poppins',sans-serif;fill:#F4F2E9;text-anchor:middle;opacity:.75;paint-order:stroke;stroke:#0c2336;stroke-width:2px;pointer-events:none}\n.ar{fill:none;stroke:#C4D82E;stroke-width:1.8;stroke-linecap:round;stroke-dasharray:5 6;animation:flow 1.6s linear infinite;pointer-events:none;filter:drop-shadow(0 0 2px rgba(196,216,46,.7))}\n.ah{fill:#C4D82E;pointer-events:none}\n@keyframes flow{to{stroke-dashoffset:-22}}\n.pulse{fill:none;stroke:#C4D82E;stroke-width:2;transform-box:fill-box;transform-origin:center;animation:pulse 2.2s ease-out infinite}\n.pulse.p2{animation-delay:1.1s}\n@keyframes pulse{0%{transform:scale(1);opacity:.9}100%{transform:scale(5);opacity:0}}\n.tagg rect{fill:#C4D82E}.tagg text{font:700 9px 'Poppins',sans-serif;fill:#123047;text-anchor:middle}\n@media(prefers-reduced-motion:reduce){.ar,.pulse{animation:none}}\n@media(max-width:900px){.bra{grid-template-columns:1fr}.stage{width:min(100%,460px);margin:-30px auto -60px}}\n";

export const EXTRA_CSS = `
.more{display:inline-block;margin-top:14px;font-weight:600;font-size:14.5px;color:var(--oli)}
a.card{display:block}
.nav nav a.active{color:var(--lim);opacity:1}
.phero{background:var(--pet);color:var(--cre);padding:72px 0 80px}
.phero h1{font-size:clamp(32px,5vw,56px);max-width:860px}
.phero p.lead{font-size:clamp(17px,1.8vw,20px);max-width:720px;margin:22px 0 30px;opacity:.88;font-weight:300}
.crumbs{font-size:13.5px;opacity:.7;margin-bottom:18px}
.crumbs a:hover{color:var(--lim)}
.pg{padding:72px 0}
.pg h2{font-size:clamp(26px,3.2vw,36px);margin-bottom:18px}
.pg p{color:var(--mut);font-size:17px;margin-bottom:14px;max-width:760px}
.cols{display:grid;grid-template-columns:1.4fr 1fr;gap:56px;align-items:start}
.blk{margin-bottom:44px}
.blk ul{list-style:none;margin:6px 0 0}
.blk li{padding:10px 0 10px 34px;position:relative;font-size:16.5px;border-bottom:1px solid var(--line);color:var(--ink)}
.blk li::before{content:"";position:absolute;left:0;top:15px;width:18px;height:18px;border-radius:50%;background:var(--lim)}
.blk.warn li::before{background:#e8b4a8}
.side{position:sticky;top:100px;background:var(--pet);color:var(--cre);border-radius:24px;padding:32px 28px}
.side h3{font-size:22px;margin-bottom:10px}
.side p{color:rgba(244,242,233,.8);font-size:15.5px}
.side .btn{width:100%;justify-content:center;margin-top:10px}
.side .links{margin-top:22px;border-top:1px solid rgba(244,242,233,.18);padding-top:16px;font-size:14.5px}
.side .links a{display:block;padding:5px 0;color:var(--lim)}
.mapbox{border-radius:22px;overflow:hidden;border:1px solid var(--line);margin-top:22px}
.mapbox iframe{display:block;width:100%;height:340px;border:0}
.prose h2{font-size:24px;margin:34px 0 10px}
.prose p,.prose li{color:var(--ink);font-size:16.5px;max-width:780px}
.prose ul{margin:0 0 14px 22px}
.contact-card p{margin-bottom:10px}
.lgpd{font-size:12.5px;opacity:.7;margin-top:12px;text-align:center}
.fcol{display:flex;flex-direction:column;gap:4px}
.fcol a{color:var(--lim)}
.mbar{display:none}
@media(max-width:900px){
 .cols{grid-template-columns:1fr}
 .side{position:static}
 .pg{padding:52px 0}
 .phero{padding:52px 0 60px}
 .mbar{display:grid;grid-template-columns:repeat(3,1fr);position:fixed;left:0;right:0;bottom:0;z-index:70;background:var(--pet);border-top:1px solid rgba(244,242,233,.15)}
 .mbar a{padding:14px 6px;text-align:center;color:var(--cre);font-weight:600;font-size:14px}
 .mbar a:nth-child(2){background:#25D366;color:#fff}
 .mbar a:nth-child(3){background:var(--lim);color:var(--pet)}
 .fab{display:none}
 body{padding-bottom:52px}
}

.blk table{border-collapse:collapse;width:100%;font-size:15.5px;background:#fff;border:1px solid var(--line)}
.blk th,.blk td{border:1px solid var(--line);padding:10px 12px;text-align:left;vertical-align:top}
.blk th{background:var(--pet);color:#fff}
@media print{header,footer,.fab,.mbar,.noprint{display:none!important}main{padding:0!important}.phero{padding:20px 0!important}}
`;

export const POST_CSS = `
.post{max-width:780px;margin:0 auto}
.post h2{font-size:clamp(22px,2.6vw,28px);margin:38px 0 12px}
.post p{color:var(--ink);font-size:17.5px;margin:0 0 16px;max-width:none}
.post ul{margin:0 0 18px 22px;list-style:disc}
.post li{font-size:17px;margin-bottom:8px}
.post .tbl{overflow-x:auto;margin:6px 0 20px}
.post table{border-collapse:collapse;width:100%;font-size:15.5px;background:#fff;border:1px solid var(--line)}
.post th,.post td{padding:12px 14px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.post th{background:var(--pet);color:var(--cre);font-weight:600}
.pcta{background:var(--pet);color:var(--cre);border-radius:22px;padding:30px;margin:34px 0}
.pcta p{color:var(--cre);margin-bottom:16px}
.meta{font-size:14px;opacity:.75;margin-top:6px}
.blogcard .meta{color:var(--mut);opacity:1;margin-top:12px;font-size:13.5px}
.disc2{font-size:13.5px;color:var(--mut);margin-top:30px}

/* mapa compacto: .side (painel lateral) vazava para as camadas do mapa */
.ly.side{position:absolute;inset:0;top:0;padding:0;border-radius:0;background:none;color:inherit}

.brasil{padding:56px 0}
.bra{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}
.scene{width:100%;max-width:440px;min-width:0;margin:0 auto;padding-bottom:30px}
.stage{width:100%;max-width:400px;margin:-30px auto -40px}
@media(max-width:900px){.brasil{padding:44px 0}.bra{grid-template-columns:minmax(0,1fr)}.scene{max-width:340px;padding-bottom:20px}.stage{max-width:300px;margin:-20px auto -30px}}
/* menu com grupos */
.nav nav .dd{position:relative}
.nav nav .dd>button{background:none;border:0;color:var(--cre);font:inherit;font-size:14.5px;font-weight:500;opacity:.85;cursor:pointer;padding:0}
.nav nav .dd>button:hover,.nav nav .dd>button.active{opacity:1;color:var(--lim)}
.nav nav .ddm{display:none;position:absolute;top:100%;left:-14px;min-width:210px;padding:12px 14px;margin-top:14px;background:var(--pet);border:1px solid rgba(244,242,233,.14);border-radius:14px;flex-direction:column;gap:12px;box-shadow:0 14px 34px rgba(0,0,0,.3)}
.nav nav .dd:hover .ddm,.nav nav .dd:focus-within .ddm{display:flex}
.nav nav .dd::after{content:"";position:absolute;left:0;right:0;top:100%;height:16px}
@media(max-width:900px){
.nav nav{max-height:calc(100vh - 76px);overflow:auto;padding-bottom:96px}
.nav nav .dd>button{font-weight:700;opacity:1;color:var(--lim);font-size:13px;letter-spacing:.1em;text-transform:uppercase}
.nav nav .ddm{display:flex;position:static;border:0;box-shadow:none;background:none;padding:8px 0 0 12px;margin:0;gap:10px;min-width:0}
.nav nav .dd::after{display:none}
}
/* rodapé compacto */
footer{padding:36px 0 22px}
footer .fgrid{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:28px;align-items:start}
footer .fcopy{margin-top:22px;padding-top:16px;border-top:1px solid rgba(244,242,233,.12);font-size:13px;display:block}
@media(max-width:900px){footer .fgrid{grid-template-columns:1fr 1fr;gap:22px}footer .fbrand{grid-column:1/-1}}
/* faixa deslizante de logos */
.marq{background:var(--pet);color:var(--cre);padding:44px 0 36px;text-align:center}
.marq .kicker{color:var(--lim)}
.mq{overflow:hidden;margin:26px 0 20px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.mqt{display:flex;width:max-content;animation:mq 30s linear infinite}
.mq:hover .mqt{animation-play-state:paused}
.mqg{display:flex;align-items:center;gap:64px;padding-right:64px}
.mqg img{height:46px;width:auto;opacity:.9}
@keyframes mq{to{transform:translateX(-50%)}}
@media(prefers-reduced-motion:reduce){.mqt{animation:none}.mq{overflow-x:auto}}
.marq .small a{color:var(--cre);opacity:.9}
.marq .small a:hover{color:var(--lim)}

/* opções do checklist: o estilo global de label (creme, caixa-alta) deixava o texto invisível */
label.ck{display:flex;align-items:center;gap:12px;margin:8px 0;padding:13px 16px;background:#fff;border:1px solid var(--line);border-radius:12px;color:var(--ink);font-size:16px;font-weight:500;letter-spacing:0;text-transform:none;cursor:pointer;transition:border-color .15s,background .15s}
label.ck:hover{border-color:var(--oli)}
label.ck input{width:auto;min-width:0;margin:0;padding:0;flex:none;accent-color:var(--pet);transform:scale(1.2)}
label.ck:has(input:checked){border-color:var(--pet);background:#eef3d0}

/* texto miúdo dos formulários (fundo escuro) */
form .fine{color:rgba(244,242,233,.78);font-size:13.5px;line-height:1.5;margin-top:14px}
form .fine a{color:var(--lim)}

/* botão secundário e texto miúdo em seções claras */
.blk .btn-out{color:var(--pet);border-color:var(--pet)}
.blk .btn-out:hover{background:var(--pet);color:var(--cre)}
.blk>.fine,.blk p.fine{color:rgba(18,48,71,.7)}
.blk form .fine{color:rgba(244,242,233,.78)}

/* teste de conformidade (/conformidade) */
.cf{background:var(--pet);color:var(--cre);min-height:calc(100vh - 76px);padding:48px 0 80px}
.cfw{max-width:720px;margin:0 auto;padding:0 22px}
.cfc,.cfr{padding:24px 0}
.cf h1{font-size:clamp(32px,6vw,52px);margin-bottom:18px}
.cfk{font-size:13px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--lim);margin-bottom:14px}
.cfl{font-size:18px;font-weight:300;opacity:.9;margin:0 0 30px}
.cfn{font-size:13.5px;opacity:.7;margin-top:18px}
.cfs{display:block;margin-top:20px;background:none;border:0;color:var(--cre);opacity:.75;text-decoration:underline;font:inherit;font-size:15px;cursor:pointer}
.cfp{height:6px;background:rgba(244,242,233,.15);border-radius:99px;margin-bottom:26px;overflow:hidden}
.cfp div{height:100%;background:var(--lim);transition:width .25s}
.cfq{font-size:clamp(24px,5vw,34px);margin-bottom:12px}
.cfh{opacity:.75;font-size:16px;margin-bottom:28px}
.cfo{display:grid;gap:12px}
.cfo button{padding:18px 20px;border-radius:16px;font:inherit;font-size:18px;font-weight:600;cursor:pointer;border:2px solid rgba(244,242,233,.25);background:rgba(244,242,233,.06);color:var(--cre);text-align:left;transition:.15s}
.cfo button:hover{border-color:var(--lim);background:rgba(196,216,46,.12)}
.cfb{display:inline-block;padding:8px 16px;border-radius:99px;font-weight:700;font-size:15px;margin-bottom:26px}
.cfb.r{background:#e5533d;color:#fff}.cfb.y{background:#f2b705;color:#123047}.cfb.g{background:var(--lim);color:var(--pet)}
.cfg{list-style:none;display:grid;gap:14px;margin-bottom:26px}
.cfg li{background:rgba(244,242,233,.07);border:1px solid rgba(244,242,233,.15);border-left:5px solid #e5533d;border-radius:14px;padding:18px 20px}
.cfg strong{display:block;font-size:17px;line-height:1.35}
.cfg span{display:block;font-size:13px;color:var(--lim);margin:6px 0}
.cfg p{font-size:15px;opacity:.85;line-height:1.55}
.cfform{background:var(--cre);color:var(--pet);border-radius:24px;padding:28px 24px;margin-top:30px}
.cfform h2{font-size:clamp(24px,4.6vw,32px);margin-bottom:8px}
.cfform>p{color:var(--mut);margin-bottom:18px}
.cfform form{background:var(--pet);color:var(--cre);border-radius:20px;padding:22px}

.pfig{margin:0 0 26px}
.pfig img{width:100%;height:auto;border-radius:16px;border:1px solid var(--line)}
.pfig figcaption{font-size:13.5px;color:var(--mut);margin-top:8px}
.pfig figcaption b{font-weight:600;color:var(--ink)}
.psrc{font-size:14.5px!important;color:var(--mut)!important;border-top:1px solid var(--line);padding-top:16px;margin-top:30px!important}
.gated.lock{max-height:150px;overflow:hidden;pointer-events:none;user-select:none;-webkit-mask-image:linear-gradient(#000,transparent);mask-image:linear-gradient(#000,transparent)}
`;
