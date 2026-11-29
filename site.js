(()=>{
const $=(s,r=document)=>r.querySelector(s);
const v=$('.reel'),pb=$('.pause');
if(v&&pb){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const setP=p=>{pb.setAttribute('aria-pressed',p);pb.setAttribute('aria-label',p?'Play the reel':'Pause the reel')};
  if(reduce.matches){v.removeAttribute('autoplay');v.pause();setP(true)}
  pb.addEventListener('click',()=>{if(v.paused){v.play();setP(false)}else{v.pause();setP(true)}});
  const mq=matchMedia('(max-width: 700px)');
  mq.addEventListener('change',()=>{const t=v.currentTime;v.load();v.currentTime=t;if(!reduce.matches)v.play().catch(()=>{})});
}

const bar=$('.bar'),btn=$('.menu'),nav=$('#nav');
if(btn&&nav){
  const set=o=>{bar.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
  btn.addEventListener('click',()=>set(btn.getAttribute('aria-expanded')!=='true'));
  nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&btn.getAttribute('aria-expanded')==='true'){set(false);btn.focus()}});
  document.addEventListener('click',e=>{if(!bar.contains(e.target))set(false)});
  matchMedia('(min-width: 1101px)').addEventListener('change',e=>{if(e.matches)set(false)});
}

const yr=$('#yr'); if(yr) yr.textContent=new Date().getFullYear();

/* Set a pixel ID here to load that tag. Leave blank until the account is ready. */
const META_PIXEL_ID='29504991075798846';
const TIKTOK_PIXEL_ID='DC64RFBC77U0CTGD13D0';

function loadMetaPixel(id){
  if(!id||window.fbq) return;
  const f=window,b=document,n=f.fbq=function(){
    n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments);
  };
  if(!f._fbq) f._fbq=n;
  n.push=n; n.loaded=!0; n.version='2.0'; n.queue=[];
  const t=b.createElement('script');
  t.async=!0;
  t.src='https://connect.facebook.net/en_US/fbevents.js';
  const s=b.getElementsByTagName('script')[0];
  s.parentNode.insertBefore(t,s);
  n('init',id);
  n('track','PageView');
}

function loadTikTokPixel(id){
  if(!id||window.ttq) return;
  const t='ttq';
  const ttq=window[t]=window[t]||[];
  window.TiktokAnalyticsObject=t;
  ttq.methods=['page','track','identify','instances','debug','on','off','once','ready','alias','group','enableCookie','disableCookie'];
  ttq.setAndDefer=function(obj,method){
    obj[method]=function(){obj.push([method].concat(Array.prototype.slice.call(arguments,0)))};
  };
  for(let i=0;i<ttq.methods.length;i++) ttq.setAndDefer(ttq,ttq.methods[i]);
  ttq.instance=function(sid){
    const inst=ttq._i[sid]||[];
    for(let n=0;n<ttq.methods.length;n++) ttq.setAndDefer(inst,ttq.methods[n]);
    return inst;
  };
  ttq.load=function(sid,opts){
    const src='https://analytics.tiktok.com/i18n/pixel/events.js';
    ttq._i=ttq._i||{}; ttq._i[sid]=[]; ttq._i[sid]._u=src;
    ttq._t=ttq._t||{}; ttq._t[sid]=+new Date;
    ttq._o=ttq._o||{}; ttq._o[sid]=opts||{};
    const o=document.createElement('script');
    o.async=!0;
    o.src=src+'?sdkid='+sid+'&lib='+t;
    const a=document.getElementsByTagName('script')[0];
    a.parentNode.insertBefore(o,a);
  };
  ttq.load(id);
  ttq.page();
}

loadMetaPixel(META_PIXEL_ID);
loadTikTokPixel(TIKTOK_PIXEL_ID);

const PACKAGES={
  '/u/VOw4MfH9':{package:'5-pack 30-min',value:300},
  '/u/hAFQ3nW9':{package:'5-pack 60-min',value:480}
};

function linkLabel(a){
  const fromData=a.getAttribute('data-lesson')||a.getAttribute('data-package')||a.getAttribute('data-side');
  if(fromData) return fromData.trim();
  const named=a.querySelector('.n');
  if(named) return named.textContent.trim();
  const clone=a.cloneNode(true);
  clone.querySelectorAll('.sr').forEach(el=>el.remove());
  return (clone.textContent||'').replace(/\s+/g,' ').trim();
}

function fireGtag(name,params){
  if(typeof gtag==='function') gtag('event',name,Object.assign({transport_type:'beacon'},params));
}

document.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(!a||!a.href) return;
  let url;
  try{url=new URL(a.href,location.href)}catch{return}
  const host=url.hostname;
  const path=url.pathname.replace(/\/$/,'');

  if(host==='book.squareup.com'||host.endsWith('.book.squareup.com')){
    const lesson=linkLabel(a);
    fireGtag('book_click',{lesson,label:lesson,link_url:url.href});
    if(window.fbq) fbq('track','Schedule');
    if(window.ttq&&typeof window.ttq.track==='function') ttq.track('ClickButton');
    return;
  }

  if(host==='square.link'||host==='www.square.link'){
    const pkg=PACKAGES[path];
    if(!pkg) return;
    fireGtag('package_click',{package:pkg.package,value:pkg.value,currency:'USD'});
    if(window.fbq) fbq('track','InitiateCheckout',{value:pkg.value,currency:'USD'});
    if(window.ttq&&typeof window.ttq.track==='function') ttq.track('InitiateCheckout',{value:pkg.value,currency:'USD'});
    return;
  }

  if(/\/(schoolyard|club-fair)\.pdf$/i.test(path)||/^(schoolyard|club-fair)\.pdf$/i.test(a.getAttribute('href')||'')){
    fireGtag('sides_download',{side:linkLabel(a),file:path.split('/').pop(),link_url:url.href});
  }
});

const COOKIE_KEY='tst-cookies-ok';
function hideCookie(el){
  if(el) el.remove();
  document.body.classList.remove('has-cookie');
}
if(!localStorage.getItem(COOKIE_KEY)){
  const el=document.createElement('div');
  el.className='cookie';
  el.setAttribute('role','region');
  el.setAttribute('aria-label','Cookie notice');
  el.innerHTML='<p>This site uses cookies to measure visits and ad performance. <a href="privacy.html">Privacy</a></p><button type="button" class="ok">OK</button>';
  document.body.appendChild(el);
  document.body.classList.add('has-cookie');
  el.querySelector('.ok').addEventListener('click',()=>{
    try{localStorage.setItem(COOKIE_KEY,'1')}catch(_){}
    hideCookie(el);
  });
}
})();
