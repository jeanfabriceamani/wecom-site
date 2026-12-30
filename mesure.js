// Google Analytics : visites, clics WhatsApp, appels et demandes de devis. Publicité désactivée. Le visiteur peut refuser.
(()=>{const ID='G-679ECYKDP9',C='mesure',lit=()=>{try{return localStorage.getItem(C)}catch{return null}},garde=v=>{try{localStorage.setItem(C,v)}catch{}};
const reel=/(^|\.)wecomgroupe\.com$/.test(location.hostname);let lance=false;
function mesure(){if(lance||!reel)return;lance=true;window['ga-disable-'+ID]=false;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s)}
function choix(v){garde(v);document.getElementById('avis')?.remove();if(v==='oui'){window['ga-disable-'+ID]=false;mesure()}else{window['ga-disable-'+ID]=true;for(const c of document.cookie.split(';')){const n=c.split('=')[0].trim();if(n.startsWith('_ga'))for(const d of['','; domain=.wecomgroupe.com'])document.cookie=n+'=; max-age=0; path=/'+d}}dit()}
function dit(){const p=document.getElementById('choix');if(p)p.textContent=lit()==='non'?'Votre choix actuel : comptage refusé.':'Votre choix actuel : comptage accepté.'}
if(lit()!=='non')mesure();
dit();document.addEventListener('click',e=>{const b=e.target.closest('[data-mesure]');if(b)choix(b.dataset.mesure)});
if(!lit()){const a=document.createElement('div');a.id='avis';a.setAttribute('role','region');a.setAttribute('aria-label','Comptage des visites');a.innerHTML='<p>Nous comptons les visites avec Google Analytics. <a href="confidentialite.html">En savoir plus</a></p><button type="button" data-mesure="oui">D’accord</button><button type="button" data-mesure="non">Refuser</button>';document.body.append(a)}
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href],#fw');if(!a||!window.gtag)return;const h=a.href||'';
if(a.id==='fw'||h.includes('wa.me/'))gtag('event','clic_whatsapp',{page:location.pathname});else if(h.startsWith('tel:'))gtag('event','clic_appel',{page:location.pathname})},true)})();
