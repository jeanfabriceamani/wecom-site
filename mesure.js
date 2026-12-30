// Google Analytics : visites, clics WhatsApp, appels et demandes de devis. Publicité désactivée.
(()=>{const ID='G-679ECYKDP9';if(!ID||!/(^|\.)wecomgroupe\.com$/.test(location.hostname))return;
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s);
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href],#fw');if(!a)return;const h=a.href||'';
if(a.id==='fw'||h.includes('wa.me/'))gtag('event','clic_whatsapp',{page:location.pathname});else if(h.startsWith('tel:'))gtag('event','clic_appel',{page:location.pathname})},true)})();
