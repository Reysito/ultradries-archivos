/* USHK — Kids con la estructura de la bombacha (10-dic-2026). Lee packs, talles y estampas de la ficha (udl-pk / udl-talle / udl-color) y arma arriba: galería con miniaturas + ítems + selects + packs + botón. Abajo quedan las secciones de Kids. */
(function USHK(){
if(window.__ushk)return;window.__ushk=1;
var C={nar:'#FF7A45',narO:'#E85F2C',sol:'#FFC24B',menta:'#2FB08A',noche:'#23324D',crema:'#FFF8F1',gris:'#6E7A8A',borde:'#F0E2D5'};
var hs=document.createElement('style');hs.textContent='#single-product>.container{opacity:0!important}';document.head.appendChild(hs);
function unhide(){if(hs.parentNode)hs.parentNode.removeChild(hs)}
setTimeout(unhide,8000);
var css=[
'#ushk{font-family:"DM Sans",system-ui,sans-serif;color:'+C.noche+';background:#fff;line-height:1.5;-webkit-font-smoothing:antialiased;text-align:left}',
'#ushk *,#ushk *:before,#ushk *:after{box-sizing:border-box}',
'.ushk-tn{position:absolute!important;left:-10000px!important;top:0!important;width:900px!important;height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important}',
'#ukc-sticky{display:none!important}',
'#ushk .k-pdp{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,1fr);gap:44px;max-width:1180px;margin:0 auto;padding:22px 28px 36px;align-items:start}',
'#ushk .k-gal{position:sticky;top:96px;min-width:0}',
'#ushk .k-main{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;border-radius:20px;background:'+C.crema+'}',
'#ushk .k-main::-webkit-scrollbar{display:none}',
'#ushk .k-main img{flex:0 0 100%;width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;aspect-ratio:1/1!important;object-fit:cover;scroll-snap-align:start;display:block;margin:0!important;position:static!important}',
'#ushk .k-thw{display:flex;align-items:center;gap:8px;margin-top:12px}',
'#ushk .k-th{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;flex:1;scroll-behavior:smooth;padding:2px}',
'#ushk .k-th::-webkit-scrollbar{display:none}',
'#ushk .k-th button{flex:0 0 74px;height:74px;border:2px solid transparent;border-radius:12px;padding:0;overflow:hidden;background:'+C.crema+';cursor:pointer;opacity:.72;transition:.2s}',
'#ushk .k-th button.on{border-color:'+C.nar+';opacity:1}',
'#ushk .k-th img{width:100%!important;height:100%!important;object-fit:cover;display:block;margin:0!important}',
'#ushk .k-ar{flex:0 0 34px;height:34px;border-radius:50%;border:1.5px solid '+C.borde+';background:#fff;color:'+C.noche+';font-size:20px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0 0 2px}',
'#ushk .k-ar:hover{border-color:'+C.nar+';color:'+C.nar+'}',
'#ushk .k-dots{display:none}',
'#ushk .k-off{border-radius:16px;padding:14px 16px;background:linear-gradient(135deg,'+C.nar+','+C.narO+');color:#fff;margin-bottom:14px;box-shadow:0 10px 26px rgba(255,122,69,.25)}',
'#ushk .k-off-t{display:flex;justify-content:space-between;align-items:center;font-size:10.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;opacity:.92}',
'#ushk .k-off-t em{font-style:normal;background:rgba(255,255,255,.2);border-radius:999px;padding:3px 9px;letter-spacing:.02em;text-transform:none;font-size:11px}',
'#ushk .k-off b{display:block;font-family:Fredoka,sans-serif;font-size:22px;font-weight:600;margin:6px 0 2px}',
'#ushk .k-off b u{text-decoration:none;background:#fff;color:'+C.narO+';border-radius:8px;padding:0 7px}',
'#ushk .k-off small{display:block;font-size:12.5px;opacity:.95}',
'#ushk .k-off-c{display:flex;flex-wrap:wrap;gap:6px 12px;margin-top:9px;font-size:11.5px;font-weight:600}',
'#ushk .k-off-c i{font-style:normal}',
'#ushk .k-off-c i:before{content:"✓ "}',
'#ushk .k-rt{display:flex;align-items:center;gap:7px;font-size:13px;margin-bottom:6px}',
'#ushk .k-rt .s{color:'+C.sol+';letter-spacing:1px;font-size:15px}',
'#ushk .k-rt span:last-child{color:'+C.gris+'}',
'#ushk .k-eye{display:inline-block;background:'+C.menta+';color:#fff;font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;padding:5px 11px;border-radius:999px;margin-bottom:8px}',
'#ushk h1{font-family:Fredoka,sans-serif;font-size:30px;font-weight:600;line-height:1.15;margin:0 0 14px;color:'+C.noche+';letter-spacing:-.01em;text-transform:none}',
'#ushk h1 b{color:'+C.nar+';font-weight:700}',
'#ushk .k-bul{list-style:none;margin:0 0 16px;padding:0;display:flex;flex-direction:column;gap:8px}',
'#ushk .k-bul li{display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.45;color:#3A4859;margin:0}',
'#ushk .k-bul li:before{content:"✓";flex:0 0 20px;height:20px;border-radius:50%;background:'+C.menta+';color:#fff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;margin-top:1px}',
'#ushk .k-bul b{color:'+C.noche+'}',
'#ushk .k-size{margin:0 0 12px;border:1.5px solid '+C.borde+';border-radius:14px;background:'+C.crema+'}',
'#ushk .k-size summary{list-style:none;cursor:pointer;padding:11px 14px;font-size:13.5px;font-weight:700;display:flex;justify-content:space-between;align-items:center}',
'#ushk .k-size summary::-webkit-details-marker{display:none}',
'#ushk .k-size summary:after{content:"Ver";background:'+C.noche+';color:#fff;border-radius:999px;padding:3px 11px;font-size:11px}',
'#ushk .k-size[open] summary:after{content:"Cerrar"}',
'#ushk .k-size .k-tb{padding:0 12px 12px}',
'#ushk .k-size table{width:100%;border-collapse:collapse;font-size:13px;background:#fff;border-radius:10px;overflow:hidden}',
'#ushk .k-size th{background:'+C.noche+';color:'+C.sol+';font-size:10.5px;text-transform:uppercase;letter-spacing:.05em;padding:9px;text-align:left}',
'#ushk .k-size td{padding:9px;border-top:1px solid #F3E8DE}',
'#ushk .k-size td:first-child{font-family:Fredoka,sans-serif;font-weight:600;color:'+C.nar+';font-size:15px}',
'#ushk .k-size p{font-size:12px;color:'+C.narO+';margin:8px 2px 0}',
'#ushk .k-sel{display:flex;gap:10px;margin-bottom:16px}',
'#ushk .k-sel label{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px;margin:0}',
'#ushk .k-sel span{font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:'+C.noche+'}',
'#ushk .k-sel select{width:100%;padding:13px 34px 13px 13px;border-radius:14px;border:2px solid '+C.noche+';background:#FFF4EC url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 12 8%27%3E%3Cpath d=%27M1 1l5 5 5-5%27 stroke=%27%23FF7A45%27 stroke-width=%272%27 fill=%27none%27/%3E%3C/svg%3E") no-repeat right 13px center/12px 8px;font-size:15px;font-weight:700;color:'+C.noche+';font-family:inherit;appearance:none;-webkit-appearance:none;cursor:pointer;box-shadow:0 3px 10px rgba(35,50,77,.08);height:auto;margin:0}',
'#ushk .k-sel select:focus{outline:none;border-color:'+C.nar+';box-shadow:0 0 0 4px rgba(255,122,69,.18)}',
'#ushk .k-pkh{display:flex;align-items:center;gap:12px;font-size:15px;font-weight:800;margin:4px 0 10px}',
'#ushk .k-pkh:before,#ushk .k-pkh:after{content:"";flex:1;height:1.5px;background:'+C.borde+'}',
'#ushk .k-cuo{display:flex;align-items:center;justify-content:center;gap:8px;background:'+C.noche+';color:#fff;border-radius:12px;padding:9px 12px;font-size:12.5px;margin-bottom:18px}',
'#ushk .k-cuo b{color:'+C.sol+'}',
'#ushk .k-pk{position:relative;border:1.5px solid #E7DCD2;border-radius:12px;background:#fff;margin-bottom:8px;cursor:pointer;transition:.18s;box-shadow:0 2px 10px rgba(35,50,77,.04)}',
'#ushk .k-pk:hover{border-color:#F7B595}',
'#ushk .k-pk.on{border:2px solid '+C.nar+';background:#FFFAF6;box-shadow:0 10px 28px rgba(255,122,69,.18)}',
'#ushk .k-tgs{position:absolute;top:-10px;right:10px;display:flex;gap:5px}','#ushk .k-tg2{background:'+C.noche+'!important}','#ushk .k-tg{font-style:normal;background:'+C.nar+';color:#fff;font-size:10px;font-weight:800;letter-spacing:.04em;padding:5px 11px;border-radius:999px;text-transform:uppercase;white-space:nowrap}',
'#ushk .k-pk:nth-child(3) .k-tg{background:'+C.menta+'}',
'#ushk .k-pk:nth-child(4) .k-tg{background:'+C.noche+'}',
'#ushk .k-tp{display:flex;align-items:center;gap:11px;padding:11px 12px}',
'#ushk .k-r{flex:0 0 20px;height:20px;border-radius:50%;border:2px solid #CBBFB4;position:relative}',
'#ushk .k-pk.on .k-r{border-color:'+C.nar+'}',
'#ushk .k-pk.on .k-r:after{content:"";position:absolute;inset:3px;border-radius:50%;background:'+C.nar+'}',
'#ushk .k-n{flex:1;min-width:0}',
'#ushk .k-n b{display:block;font-size:16px;font-weight:800;line-height:1.25}',
'#ushk .k-n em{display:inline-block;font-style:normal;background:'+C.noche+';color:#fff;font-size:11px;font-weight:700;border-radius:6px;padding:2px 7px;margin:4px 6px 0 0}',
'#ushk .k-n small{font-size:12.5px;font-weight:700;color:'+C.narO+'}',
'#ushk .k-p{text-align:right;white-space:nowrap}',
'#ushk .k-p b{display:block;font-size:18px;font-weight:800;line-height:1.15}',
'#ushk .k-p s{font-size:12px;color:#9AA3AE}',
'#ushk .k-p i{font-style:normal;background:#E8F7F1;color:'+C.menta+';font-size:11px;font-weight:800;border-radius:6px;padding:1px 6px;margin-left:5px}',
'#ushk .k-ex{list-style:none;margin:0;padding:0 14px 14px 46px;display:flex;flex-direction:column;gap:5px}',
'#ushk .k-ex li{font-size:12.5px;color:#3A4859;margin:0;line-height:1.4}',
'#ushk .k-ex li:before{content:"✓ ";color:'+C.menta+';font-weight:800}',
'#ushk .k-ex li.g:before{content:"🎁 "}',
'#ushk .k-ex li.g{color:'+C.narO+';font-weight:700}',
'#ushk .k-save{font-size:13px;color:'+C.menta+';font-weight:600;margin:-4px 0 12px;text-align:center}',
'#ushk .k-save b{font-weight:800}',
'#ushk .k-n .cn{font-weight:600;color:'+C.gris+';font-size:14px}','#ushk .k-ex{list-style:none;margin:0;padding:0 12px 8px 43px;display:flex;flex-direction:column;gap:2px}','#ushk .k-gf{display:flex;align-items:center;gap:9px;padding:5px 12px;font-size:12px;font-weight:700;color:'+C.noche+';border-top:1px solid #F3E8DE;background:'+C.crema+'}','#ushk .k-gf:last-child{border-radius:0 0 11px 11px}','#ushk .k-gf .ic{flex:0 0 24px;height:24px;border-radius:6px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:14px}','#ushk .k-gf .t{flex:1}','#ushk .k-gf s{color:#9AA3AE;font-weight:600}','#ushk .k-cuo{background:linear-gradient(135deg,'+C.nar+','+C.narO+')!important;font-size:13.5px!important;padding:12px!important;box-shadow:0 8px 20px rgba(255,122,69,.28)}','#ushk .k-cuo b{color:#fff!important;font-weight:800}','#ushk .k-cup{display:flex;align-items:center;justify-content:center;gap:8px;margin:0 0 12px;font-size:13px;color:'+C.narO+'}','#ushk .k-cup p{margin:0}','#ushk .k-tc2{border:1px solid '+C.borde+';border-radius:14px;margin-top:14px;padding:4px 14px}','#ushk .k-tc2>div{display:flex;gap:12px;align-items:center;padding:10px 0}','#ushk .k-tc2>div+div{border-top:1px solid #F3E8DE}','#ushk .k-tc2 .ic{flex:0 0 40px;height:32px;display:flex;align-items:center;justify-content:center;font-size:20px}','#ushk .k-tc2 .ic img{width:40px!important;height:auto!important;margin:0!important}','#ushk .k-tc2 b{display:block;font-size:13.5px}','#ushk .k-tc2 small{display:block;font-size:12px;color:'+C.gris+';line-height:1.35}','#ushk .k-leg{font-size:11px;color:'+C.gris+';text-align:center;margin:8px 0 0}','#ushk .user-content .udk-sec{padding-top:30px!important;padding-bottom:30px!important}','#ushk .user-content .ukc-ctaw{padding-bottom:22px!important;margin-top:-6px!important}','#ushk .user-content>p:empty{display:none!important}','#ushk .user-content>p{margin-bottom:0!important}','#ushk .k-n em.qc{font-style:normal;display:inline-block;vertical-align:2px;margin-left:7px;font-size:10.5px;font-weight:800;color:#fff;background:'+C.nar+';border-radius:5px;padding:2px 7px}','#ushk .k-n small.uc{display:block;font-size:12.5px;font-weight:600;color:'+C.gris+';margin-top:2px}','#ushk .k-n small.uc b{font-weight:800;color:'+C.noche+';font-size:13px}','#ushk .k-p s.ro{display:block;color:#c8203f;font-weight:700;font-size:12.5px}','#ushk .k-atc{width:100%;border:0;border-radius:16px;background:'+C.nar+';color:#fff;font-family:inherit;font-size:17px;font-weight:800;padding:17px 14px;cursor:pointer;box-shadow:0 10px 24px rgba(255,122,69,.35);transition:.15s;letter-spacing:.01em}',
'#ushk .k-atc:hover{background:'+C.narO+'}',
'#ushk .k-tc{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}',
'#ushk .k-tc div{background:'+C.crema+';border:1px solid '+C.borde+';border-radius:12px;padding:10px 6px;text-align:center;font-size:11.5px;line-height:1.3;color:#3A4859}',
'#ushk .k-tc i{display:block;font-style:normal;font-size:18px;margin-bottom:3px}',
'#ushk .k-tc b{display:block;color:'+C.noche+';font-size:12px}',
'#ushk .user-content{margin:0!important;max-width:none!important}','#ushk script,#ushk style,#ushk noscript{display:none!important}',
'#ushk-st{position:fixed;left:0;right:0;bottom:0;z-index:9990;display:flex;align-items:center;gap:12px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid '+C.borde+';box-shadow:0 -6px 20px rgba(35,50,77,.1);transform:translateY(110%);transition:transform .25s;font-family:"DM Sans",sans-serif}',
'#ushk-st.on{transform:none}',
'#ushk-st .tx{flex:1;min-width:0;font-size:12.5px;color:'+C.gris+';line-height:1.3}',
'#ushk-st .tx b{display:block;color:'+C.noche+';font-size:14px}',
'#ushk-st button{border:0;border-radius:12px;background:'+C.nar+';color:#fff;font-weight:800;font-size:14.5px;padding:12px 18px;font-family:inherit;cursor:pointer}',
'@media(max-width:899px){#ushk .k-pdp{grid-template-columns:1fr;gap:18px;padding:0 0 28px}#ushk .k-gal{position:static}#ushk .k-main{border-radius:0}#ushk .k-thw{padding:0 12px}#ushk .k-th button{flex-basis:62px;height:62px}#ushk .k-info{padding:0 16px}#ushk h1{font-size:25px}#ushk .k-off b{font-size:18.5px}#ushk .k-off-c{font-size:11px;gap:4px 10px}}','#ushk .k-off b u{white-space:nowrap}',
'@media(max-width:420px){#ushk .k-n b{font-size:14px;white-space:nowrap}#ushk .k-n .cn{font-size:12.5px}#ushk .k-tp .k-r{flex-basis:18px;height:18px}#ushk .k-p b{font-size:17px!important}#ushk .k-sel{gap:8px}#ushk .k-sel select{font-size:14px;padding:12px 30px 12px 11px}#ushk .k-p b{font-size:18px}#ushk .k-tp{gap:10px;padding:15px 12px 11px}#ushk .k-ex{padding-left:42px}}'
].join('');
var st=document.createElement('style');st.id='ushk-css';st.textContent=css;document.head.appendChild(st);
if(!document.querySelector('link[href*="Fredoka"]')){var fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=DM+Sans:wght@400;500;600;700;800&display=swap';document.head.appendChild(fl)}
function txt(e){return e?e.textContent.replace(/\s+/g,' ').trim():''}
function num(s){return parseInt(String(s).replace(/\D/g,''),10)||0}
function fmt(n){return '$'+String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function best(img){var s=img.getAttribute('data-srcset')||img.getAttribute('srcset')||'';var bw=0,u='';s.split(',').forEach(function(x){var q=x.trim().split(/\s+/),w=parseInt(q[1])||0;if(q[0]&&w<=1200&&w>=bw&&q[0].indexOf('/tmp/')<0){bw=w;u=q[0]}});if(!u)u=img.getAttribute('data-src')||img.src;if(u&&u.indexOf('//')==0)u='https:'+u;return u}
function fix(t){return t.replace(/garant[ií]a de 60 d[ií]as/gi,'garantía de 30 días')}

var FX=[[/Ten[ée]s 60 d[ií]as desde que te llega\.?\s*Si en ese tiempo[^.]*\./gi,'Si te llega con una falla de confección, tenés 30 días para que te lo cambiemos. Escribinos por WhatsApp y lo resolvemos.'],[/Por eso ten[ée]s 60 d[ií]as de garant[ií]a\.?/gi,''],[/Te garantizamos esto:[^.]*\./gi,'Lo que sí te garantizamos: si te llega con una falla de confección, en 30 días te lo cambiamos.'],[/Si en dos meses no ves[^.]*\.(\s*Sin vueltas[^.]*\.)?/gi,'Si te llega con una falla de confección, te lo cambiamos sin vueltas.'],[/60 d[ií]as de garant[ií]a de progreso/gi,'Garantía de 30 días por fallas de confección'],[/d[ií]as de garant[ií]a de progreso/gi,'días de garantía por fallas de confección'],[/60 d[ií]as de garant[ií]a/gi,'Garantía de 30 días'],[/garant[ií]a de 60 d[ií]as/gi,'garantía de 30 días'],[/Chau pañal en 3 semanas/gi,'Chau pañal']];
function fx1(t){FX.forEach(function(r){t=t.replace(r[0],r[1])});return t}
function fixTexts(sc){if(!sc)return;[].slice.call(sc.querySelectorAll('p,li,span,div,b,strong,summary,h2,h3')).forEach(function(e){if(e.closest('script,style')||e.querySelector('script,style,img,video,svg,button,a'))return;var t=e.textContent;if(!/60\s*d|dos meses|en 3 semanas|progreso/i.test(t))return;if([].slice.call(e.children).some(function(c){return /^(P|DIV|LI|UL|SECTION|H2|H3|TABLE)$/.test(c.tagName)}))return;var n=fx1(t);if(n!==t)e.textContent=n});var w=document.createTreeWalker(sc,NodeFilter.SHOW_TEXT),x;while((x=w.nextNode())){if(x.parentNode&&/SCRIPT|STYLE/.test(x.parentNode.nodeName))continue;if(/^\s*60 d[ií]as\s*$/i.test(x.nodeValue)&&/garant/i.test(((x.parentNode||{}).parentNode||{}).textContent||'')){x.nodeValue=x.nodeValue.replace('60','30');continue}var v=fx1(x.nodeValue);if(v!==x.nodeValue)x.nodeValue=v}[].slice.call(sc.querySelectorAll('.udk-big')).forEach(function(b){var f=b.firstElementChild||b;if(/^\s*60\s*$/.test(f.textContent))f.textContent='30'});[].slice.call(sc.querySelectorAll('*')).forEach(function(e){if(e.children.length==0&&/^\s*60\s*$/.test(e.textContent)&&/garant/i.test((e.parentNode||{}).textContent||''))e.textContent='30'})}
var root,bars,cont;
function build(){
 var sp=document.getElementById('single-product'),pk=document.getElementById('udl-pk'),ta=document.getElementById('udl-talle'),co=document.getElementById('udl-color'),uc=sp&&sp.querySelector('.user-content');
 if(!sp||!pk||pk.querySelectorAll('.bar').length<4||!ta||!co||!uc||!uc.querySelector('.udk-sec'))return false;
 cont=sp.querySelector('.container');if(!cont)return false;
 bars=[].slice.call(pk.querySelectorAll('.bar'));
 var ims=[],seen={};[].slice.call(sp.querySelectorAll('.js-product-slide img')).forEach(function(i){var u=best(i);if(!u||u.indexOf('/tmp/')>-1)return;var k=u.split('/').pop().replace(/-\d+-\d+\.(webp|png|jpe?g)$/,'').replace(/\.(webp|png|jpe?g)$/,'');if(!seen[k]){seen[k]=1;ims.push(u)}});
 var AL='Calzoncito de entrenamiento UltraDries Kids';
 var gal='<div class="k-gal"><div class="k-main">'+ims.map(function(u,i){return '<img src="'+u+'" alt="'+AL+'" width="1024" height="1024" loading="'+(i?'lazy':'eager')+'">'}).join('')+'</div><div class="k-thw"><button type="button" class="k-ar l" aria-label="Foto anterior">‹</button><div class="k-th">'+ims.map(function(u,i){return '<button type="button"'+(i?'':' class="on"')+' aria-label="Foto '+(i+1)+'"><img src="'+u+'" alt="" loading="lazy"></button>'}).join('')+'</div><button type="button" class="k-ar r" aria-label="Foto siguiente">›</button></div></div>';
 var sel=0;bars.forEach(function(b,i){if(b.classList.contains('sel'))sel=i});
 var NM={1:'Llevá 1',3:'Pack 3x1',5:'Pack semana',8:'Pack mensual'};
 var TG={3:['⭐ El más elegido'],5:['💬 Recomendado · Con asesoría'],8:['🔥 Mejor oferta']};
 var AS='<li>💬 Asesoría por WhatsApp · <b>GRATIS</b></li>';
 var G1='<div class="k-gf"><span class="ic">📘</span><span class="t">🎁 Guía de cuidado y lavado · GRATIS</span><s>$11.990</s></div>';
 var G2='<div class="k-gf"><span class="ic">👜</span><span class="t">🎁 Bolsa personalizada UltraDries · GRATIS</span><s>$14.990</s></div>';
 var packs=bars.map(function(b,i){var q=num(b.getAttribute('data-q'))||num(txt(b.querySelector('.qt'))),nm=NM[q]||txt(b.querySelector('.nm')),pr=txt(b.querySelector('.pr')),op=txt(b.querySelector('.op')),dc=txt(b.querySelector('.dc'));
  var ex=(q>=5?AS:'')+(q==8&&num(pr)>=100000?'<li>🚚 Envío a todo el país · <b>GRATIS</b></li>':'');var cu=(/\$[\d.]+\s*c\/u/.exec(txt(b.querySelector('.uni')))||[''])[0];
  var tgs=(TG[q]||[]).slice().reverse();
  return '<div class="k-pk'+(i==sel?' on':'')+'" role="radio" tabindex="0" aria-checked="'+(i==sel)+'" data-i="'+i+'">'+(tgs.length?'<span class="k-tgs">'+tgs.map(function(t,j){return '<i class="k-tg'+(j==0&&tgs.length>1?' k-tg2':'')+'">'+t+'</i>'}).join('')+'</span>':'')+'<div class="k-tp"><span class="k-r"></span><div class="k-n"><b>'+nm+'<em class="qc">'+q+(q==1?' calzoncito':' calzoncitos')+'</em></b><small class="uc">'+(q==1?'Para probarlo':'<b>'+cu+'</b>')+'</small></div><div class="k-p"><b>'+pr+'</b>'+(op?'<s class="ro">'+op+'</s>':'')+'</div></div>'+(ex?'<ul class="k-ex">'+ex+'</ul>':'')+(q>=3?G1:'')+(q==8?G2:'')+'</div>'}).join('');
 function sl(lbl,s){return '<label><span>'+lbl+'</span><select data-for="'+s.id+'" aria-label="'+lbl+'">'+[].slice.call(s.options).filter(function(o){return o.value}).map(function(o){return '<option value="'+o.value+'"'+(o.value==s.value?' selected':'')+'>'+o.textContent.trim()+'</option>'}).join('')+'</select></label>'}
 var rows=[].slice.call(document.querySelectorAll('#udl-size .tr')).map(function(r){return '<tr>'+[].slice.call(r.children).map(function(c){return '<td>'+txt(c)+'</td>'}).join('')+'</tr>'}).join('');
 var tip=txt(document.querySelector('#udl-size .tip'));
 var tabla='<details class="k-size"><summary>📏 Ver tabla de talles</summary><div class="k-tb"><table><thead><tr><th>Talle</th><th>Peso</th><th>Edad orientativa</th></tr></thead><tbody>'+(rows||'<tr><td>S</td><td>9–12 kg</td><td>1 a 2 años</td></tr><tr><td>M</td><td>12–16 kg</td><td>2 a 3 años</td></tr><tr><td>L</td><td>16–20 kg</td><td>3 a 4 años</td></tr><tr><td>XL</td><td>20–25 kg</td><td>4 a 5 años</td></tr>')+'</tbody></table>'+(tip?'<p>'+tip+'</p>':'')+'</div></details>';
 var bul=[].slice.call(document.querySelectorAll('#udl-bul li')).map(function(l){var sp2=l.querySelector('span');return '<li><span>'+(sp2?sp2.innerHTML:l.innerHTML)+'</span></li>'}).join('').replace(/<strong>/g,'<b>').replace(/<\/strong>/g,'</b>');
 var rat=document.getElementById('udl-rat'),rn=txt(rat&&rat.querySelector('.n'))||'4.9',rc=txt(rat&&rat.querySelector('.c'))||'';
 var p0=txt(bars[0].querySelector('.pr')),maxd=0;bars.forEach(function(b){var d=num(txt(b.querySelector('.dc')));if(d>maxd)maxd=d});
 var pi='<div class="k-info"><div class="k-off"><div class="k-off-t"><span>UltraDries Kids · Navidad</span><em>Stock disponible</em></div><b>Packs de Navidad · <u>hasta '+maxd+'% OFF</u></b><small>3 calzoncitos a '+p0+' · cuotas sin interés</small><div class="k-off-c"><i>Envío gratis a todo el país</i><i>Regalos desde 3 unidades</i><i>Garantía 30 días</i></div></div>'+
  '<div class="k-rt"><span class="s">★★★★★</span><b>'+rn.replace('.',',')+'</b><span>'+rc+'</span></div><span class="k-eye">Siento y Aprendo™</span><h1><b>UltraDries Kids</b> – Calzoncito de entrenamiento para dejar el pañal</h1><ul class="k-bul">'+bul+'</ul>'+
  tabla+'<div class="k-sel">'+sl('Elegí tu talle',ta)+sl('Elegí tu estampa',co)+'</div><div class="k-pkh">Elegí tu pack</div><div class="k-cuo">💳 <span><b>3 CUOTAS SIN INTERÉS</b> en todos los packs</span></div><div class="k-packs">'+packs+'</div><div class="k-save">→ Te estás ahorrando <b></b> en este pedido</div><div class="k-cup"><span>🎟️</span><p><b>Además, te regalamos 15% OFF</b> para tu próxima compra</p></div><button type="button" class="k-atc" data-atc>Agregar al carrito<span data-atc-p></span></button>'+
  '<div class="k-tc2"><div><span class="ic">🛡️</span><span><b>Garantía de 30 días</b><small>Comprá tranquila: los calzoncitos tienen 30 días de garantía.</small></span></div><div><span class="ic"><img src="https://dcdn-us.mitiendanube.com/assets/common/img/logos/payment/new_logos_payment/mercadopago@2x.png" alt="Mercado Pago" width="40" height="28" loading="lazy"></span><span><b>Pago seguro con Mercado Pago</b><small>Tarjetas, cuotas y dinero en cuenta, protegido de punta a punta.</small></span></div></div><p class="k-leg">La garantía cubre fallas de confección.</p></div>';
 root=document.createElement('div');root.id='ushk';
 root.innerHTML='<section class="k-pdp">'+gal+pi+'</section>';
 cont.parentNode.insertBefore(root,cont);cont.classList.add('ushk-tn');
 root.appendChild(uc);
 var rvb=document.createElement('div');rvb.id='ushk-revie';rvb.style.cssText='max-width:1100px;margin:30px auto 10px;padding:0 16px';root.appendChild(rvb);function mr(){var s=document.getElementById('nube-sdk-slot-after_product_description');if(s){var w=s.closest('.js-nubesdk-slot')||s;if(w.parentNode!==rvb)rvb.appendChild(w);return true}return false}if(!mr()){var nr=0,ir=setInterval(function(){if(mr()||++nr>120)clearInterval(ir)},250)}
 wire();fixTexts(root);fixTexts(document.getElementById('ukc-sticky'));setTimeout(function(){fixTexts(root)},1500);setTimeout(function(){fixTexts(root)},4000);return true}
function toBuy(e){if(e){e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation()}var t=root.querySelector('.k-pkh');var h=document.querySelector('header.js-head-main');window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-(h?h.offsetHeight:0)-12,behavior:'smooth'})}
function wire(){
 [].slice.call(root.querySelectorAll('.k-sel select')).forEach(function(x){var s=document.getElementById(x.getAttribute('data-for'));x.addEventListener('change',function(){s.value=x.value;s.dispatchEvent(new Event('change',{bubbles:true}));s.dispatchEvent(new Event('input',{bubbles:true}))})});
 var ks=[].slice.call(root.querySelectorAll('.k-pk'));
 function upd(){var k=root.querySelector('.k-pk.on')||ks[0],i=+k.getAttribute('data-i'),pr=txt(bars[i].querySelector('.pr')),old=txt(bars[i].querySelector('.op'));root.querySelector('[data-atc-p]').textContent=' · '+pr;var sv=root.querySelector('.k-save'),d=num(old)-num(pr);sv.style.display=(old&&d>0)?'':'none';sv.querySelector('b').textContent=fmt(d);var sb=document.querySelector('#ushk-st .tx span');if(sb)sb.textContent=txt(bars[i].querySelector('.qt'))+' · '+pr}
 ks.forEach(function(k){function pick(){var i=+k.getAttribute('data-i');ks.forEach(function(x){x.classList.toggle('on',x===k);x.setAttribute('aria-checked',x===k)});var mb=bars[i].querySelector('button.mn')||bars[i];mb.click();upd()}k.addEventListener('click',pick);k.addEventListener('keydown',function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();pick()}})});
 var atc=root.querySelector('[data-atc]');atc.addEventListener('click',function(){var n=cont.querySelector('input.js-addtocart.js-prod-submit-form')||cont.querySelector('.js-addtocart:not(.js-addtocart-placeholder)');if(n)n.click()});
 var gm=root.querySelector('.k-main'),th=[].slice.call(root.querySelectorAll('.k-th button')),tw=root.querySelector('.k-th');
 function gi(i){th.forEach(function(b,k){b.classList.toggle('on',k==i)});var b=th[i];if(b)tw.scrollTo({left:b.offsetLeft-tw.offsetLeft-tw.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})}
 th.forEach(function(b,i){b.addEventListener('click',function(){gm.scrollTo({left:i*gm.clientWidth,behavior:'smooth'});gi(i)})});
 var sc;gm.addEventListener('scroll',function(){clearTimeout(sc);sc=setTimeout(function(){if(gm.clientWidth)gi(Math.round(gm.scrollLeft/gm.clientWidth))},80)},{passive:true});
 [].slice.call(root.querySelectorAll('.k-ar')).forEach(function(a){a.addEventListener('click',function(){var c=0;th.forEach(function(b,k){if(b.classList.contains('on'))c=k});var i=c+(a.classList.contains('l')?-1:1);if(i<0)i=th.length-1;if(i>=th.length)i=0;th[i].click()})});
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.ukc-cta');if(b)toBuy(e)},true);
 var sk=document.createElement('div');sk.id='ushk-st';sk.innerHTML='<div class="tx"><b>UltraDries Kids</b><span></span></div><button type="button">Elegir mi pack</button>';document.body.appendChild(sk);sk.querySelector('button').addEventListener('click',toBuy);
 function chk(){var r=atc.getBoundingClientRect(),p=root.querySelector('.k-pkh').getBoundingClientRect();sk.classList.toggle('on',r.bottom<0&&p.top<0)}window.addEventListener('scroll',chk,{passive:true});chk();
 upd();
}
var tries=0;
function loop(){if(build())unhide();else if(++tries<60)setTimeout(loop,200);else unhide()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',loop);else loop();
})();
