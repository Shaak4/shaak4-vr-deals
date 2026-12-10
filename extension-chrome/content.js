(() => {
  const STORES=[{"name":"Meta Quest","hosts":["meta.com","oculus.com"],"code":"GRATIS"},{"name":"KAT WALK VR","hosts":["kat-vr.com"],"code":"SHAAK"},{"name":"MAECKER","hosts":["maeckervr.com"],"code":"SHAAKVR"},{"name":"INFINITYONE3D","hosts":["infinityone3d.com"],"code":"SHAAK"},{"name":"AMVR","hosts":["amvrshop.com"],"code":"SHAAK4"},{"name":"VRCOVER","hosts":["vrcover.com"],"code":"SHAAK4VRQ3"},{"name":"ANNAPRO","hosts":["annapro.com"],"code":"SHAAK4VR"},{"name":"VRROCK","hosts":["vr-rock.com"],"code":"SHAAK4"},{"name":"VROPTICIAN","hosts":["vroptician.com"],"code":"SHAAK4"},{"name":"KIWI DESIGN","hosts":["kiwidesign.com"],"code":"SHAAK4"},{"name":"SKOLVR","hosts":["skolvr.com"],"code":"SHAAK4"},{"name":"PIMAX","hosts":["pimax.com"],"code":"SHAAK4"}];
  const LINKS=[{"name":"Amazon","hosts":["amazon.es"],"url":"https://amzn.to/48RcLUE","tag":"shaak4-21","kind":"amazon"},{"name":"AliExpress","hosts":["aliexpress.com"],"url":"https://s.click.aliexpress.com/e/_EG4qGiV","kind":"aliexpress"},{"name":"Pimax","hosts":["pimax.com"],"url":"https://pimax.com/?ref=pixmiwfe&utm_campaign=affiliate_promotions&utm_medium=affiliate&utm_source=goaffpro","kind":"pimax"}];
  const host=location.hostname.toLowerCase();
  function matches(list){return list.find(function(s){return s.hosts.some(function(h){return host===h||host.slice(-(h.length+1))==='.'+h;});});}
  const store=matches(STORES), link=matches(LINKS);
  if (link?.kind === 'pimax' && window.top === window) {
    const hasReferral = new URLSearchParams(location.search).getAll('ref').includes('pixmiwfe');
    pimaxReferral(hasReferral).then(opened => {
      if (!hasReferral && !opened) initLink(link);
    });
  } else if (link && link.kind !== 'pimax') {
    initLink(link);
  }
  function pimaxReferral(opened) {
    return chrome.runtime.sendMessage({type: 'pimax-referral', opened}).catch(() => false);
  }
  if(!store)return;
  function initLink(info){
    if(document.getElementById('shaak4-link-host'))return;
    var href=info.url;
    if(info.kind==='amazon'&&/^\/(dp|gp\/product)\//.test(location.pathname)){try{var u=new URL(location.href);u.searchParams.set('tag',info.tag);href=u.toString();}catch(e){}}
    var title='Apoya a Shaak4 en '+info.name;
    var sub=info.kind==='amazon'?'Abre este producto con nuestro enlace de afiliado. El precio es el mismo para ti.':
      info.kind==='pimax'?'Para que tu compra pueda contar como referido de Shaak4, abre este enlace antes de comprar. Shaak4 puede recibir una comisión.':
      'Abre nuestra selección de ofertas con el enlace de afiliado. El precio es el mismo para ti.';
    var cta=info.kind==='amazon'?'Abrir con enlace Shaak4':
      info.kind==='pimax'?'Abrir Pimax con enlace de afiliado':'Abrir ofertas Shaak4';
    var tiny=info.kind==='amazon'?'Enlace de afiliado · tag=shaak4-21':
      info.kind==='pimax'?'Enlace de afiliado · ref=pixmiwfe':'Enlace de afiliado · AliExpress Influencer';
    var h=document.createElement('div');h.id='shaak4-link-host';h.style.cssText='position:fixed;right:22px;bottom:22px;z-index:2147483647;width:min(340px,calc(100vw - 32px));';var s=h.attachShadow({mode:'open'});
    s.innerHTML='<style>*{box-sizing:border-box}.card{position:relative;background:linear-gradient(160deg,#102c3c,#07161f);border:1px solid rgba(255,222,89,.4);border-radius:16px;padding:16px;color:#fff;font:13px/1.45 system-ui,sans-serif;box-shadow:0 24px 60px rgba(0,0,0,.5)}.brand{font-size:20px;font-weight:900;letter-spacing:-.03em}.dot{color:#ffde59}.close{position:absolute;top:8px;right:10px;border:0;background:transparent;color:rgba(255,255,255,.45);font:700 16px system-ui;cursor:pointer}.title{font-weight:800;margin:8px 0 4px;font-size:14px}.sub{color:rgba(255,255,255,.6);font-size:12px;margin:0 0 12px}.cta{display:block;text-align:center;background:#ffde59;color:#0f2837;text-decoration:none;font-weight:900;border-radius:999px;padding:10px 12px;font-size:12px}.cta:hover{background:#ffe67a}.tiny{color:rgba(255,255,255,.38);font-size:10px;margin:9px 0 0}.tag{color:#ffde59}</style><div class="card"><button class="close" aria-label="Cerrar">×</button><div class="brand">Shaak4<span class="dot">.</span></div><div class="title">'+title+'</div><p class="sub">'+sub+'</p><a class="cta" target="_blank" rel="noopener noreferrer sponsored">'+cta+'</a><p class="tiny">'+tiny+'</p></div>';
    var affiliate = s.querySelector('.cta');
    affiliate.href = href;
    if (info.kind === 'pimax') {
      const remember = event => {
        if (event.type === 'auxclick' && event.button !== 1) return;
        pimaxReferral(true);
        h.remove();
      };
      affiliate.addEventListener('click', remember);
      affiliate.addEventListener('auxclick', remember);
    }
    document.documentElement.appendChild(h);
    s.querySelector('.close').onclick = () => h.remove();
  }
  let enabled=true,attempted=false,opened=false,timer=null;const handled=new WeakSet();
  const W=/(discount|promo|coupon|creator|referral|voucher|reductions|c[oó]digo|descuento)/i,A=/(gift\s*card\s*number|card\s*number|cvv|cvc|security\s*code|postal|zip|email|phone|password|search)/i,L=/(discount code or gift card|c[oó]digo de descuento o tarjeta regalo)/i,P=/^(apply|aplicar|apply code|aplicar c[oó]digo)$/i,D=/(add discount|a[nñ]adir descuento|add promo|a[nñ]adir c[oó]digo|discount code)/i,N=/(place order|pay now|buy now|pagar|finalizar compra|complete order)/i;
  function describe(el){const label=el.id?document.querySelector('label[for="'+CSS.escape(el.id)+'"]'):null;return[el.name,el.id,el.placeholder,el.getAttribute('aria-label'),el.getAttribute('data-testid'),el.getAttribute('autocomplete'),label&&label.textContent,el.closest('label')&&el.closest('label').textContent].filter(Boolean).join(' ');}
  function visible(el){return!!(el.offsetWidth||el.offsetHeight||el.getClientRects().length);}
  function isCodeInput(el){if(!el||el.tagName!=='INPUT'||el.disabled||el.readOnly)return false;if(el.type&&['text','search',''].indexOf(el.type)<0)return false;if(!visible(el)||handled.has(el))return false;const text=describe(el);if(L.test(text))return true;return W.test(text)&&!A.test(text);}
  function findInputs(){let list=Array.prototype.slice.call(document.querySelectorAll('input')).filter(isCodeInput);if(!list.length&&store.name==='Meta Quest'){const vw=window.innerWidth;list=Array.prototype.slice.call(document.querySelectorAll('input[type="text"]')).filter(function(el){if(!visible(el)||el.disabled||el.readOnly||handled.has(el))return false;const r=el.getBoundingClientRect();return r.top<500&&r.left>vw*0.5;});}return list;}
  function findAdd(){const all=document.querySelectorAll('button,[role="button"],a');for(let i=0;i<all.length;i++){const t=(all[i].textContent||'').trim();if(D.test(t)&&!P.test(t)&&!N.test(t))return all[i];}return null;}
  function setValue(el,value){const setter=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value')?.set;if(setter)setter.call(el,value);else el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}
  function findApply(input){let scope=input.parentElement;for(let i=0;i<6&&scope;i++,scope=scope.parentElement){const btns=scope.querySelectorAll('button,[role="button"],input[type="submit"]');for(let j=0;j<btns.length;j++){const t=(btns[j].textContent||btns[j].value||btns[j].getAttribute('aria-label')||'').trim();if(P.test(t)&&!N.test(t)&&!btns[j].disabled)return btns[j];}}return null;}
  function toast(){if(document.getElementById('shaak4-toast-host'))return;const h=document.createElement('div');h.id='shaak4-toast-host';h.style.cssText='position:fixed;right:18px;bottom:18px;z-index:2147483647;';const s=h.attachShadow({mode:'open'});s.innerHTML='<style>.t{background:#ffde59;color:#0f2837;border-radius:999px;padding:10px 15px;font:800 12px system-ui;box-shadow:0 12px 30px rgba(0,0,0,.35);animation:i .18s ease-out}@keyframes i{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}</style><div class="t">Shaak4 · código '+store.code+' rellenado</div>';document.documentElement.appendChild(h);setTimeout(function(){h.remove();},2600);}
  function clickAdd(){if(opened)return;const b=findAdd();if(b){opened=true;b.click();}}
  function fill(input){if(input.value.trim()){handled.add(input);return;}setValue(input,store.code);handled.add(input);attempted=true;toast();setTimeout(function(){const b=findApply(input);if(b)b.click();},600);}
  function run(){if(!enabled||attempted)return;const inputs=findInputs();if(!inputs.length){clickAdd();return;}fill(inputs[0]);}
  const observer=new MutationObserver(function(){if(timer)return;timer=setTimeout(function(){timer=null;run();},350);});
  try{chrome.storage.sync.get({enabled:true},function(s){enabled=s.enabled!==false;run();});chrome.storage.onChanged.addListener(function(ch){if(ch.enabled)enabled=ch.enabled.newValue!==false;});}catch(e){run();}
  observer.observe(document.documentElement,{childList:true,subtree:true});
})();