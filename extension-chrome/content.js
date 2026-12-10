(() => {
  const STORES=[{"name":"Meta Quest","hosts":["meta.com","oculus.com"],"code":"GRATIS"},{"name":"KAT WALK VR","hosts":["kat-vr.com"],"code":"SHAAK"},{"name":"MAECKER","hosts":["maeckervr.com"],"code":"SHAAKVR"},{"name":"INFINITYONE3D","hosts":["infinityone3d.com"],"code":"SHAAK"},{"name":"AMVR","hosts":["amvrshop.com"],"code":"SHAAK4"},{"name":"VRCOVER","hosts":["vrcover.com"],"code":"SHAAK4VRQ3"},{"name":"ANNAPRO","hosts":["annapro.com"],"code":"SHAAK4VR"},{"name":"VRROCK","hosts":["vr-rock.com"],"code":"SHAAK4"},{"name":"VROPTICIAN","hosts":["vroptician.com"],"code":"SHAAK4"},{"name":"KIWI DESIGN","hosts":["kiwidesign.com"],"code":"SHAAK4"},{"name":"SKOLVR","hosts":["skolvr.com"],"code":"SHAAK4"},{"name":"PIMAX","hosts":["pimax.com"],"code":"SHAAK4"}];
  const LINKS=[{"name":"Amazon","hosts":["amazon.es"],"url":"https://amzn.to/48RcLUE","tag":"shaak4-21","kind":"amazon"},{"name":"AliExpress","hosts":["aliexpress.com"],"url":"https://s.click.aliexpress.com/e/_EG4qGiV","kind":"aliexpress"},{"name":"Pimax","hosts":["pimax.com"],"url":"https://pimax.com/?ref=pixmiwfe&utm_campaign=affiliate_promotions&utm_medium=affiliate&utm_source=goaffpro","kind":"pimax"},{"name":"PcComponentes","hosts":["pccomponentes.com"],"url":"https://tidd.ly/4CNiLxr","kind":"pccomponentes"},{"name":"Humble Bundle","hosts":["humblebundle.com"],"url":"https://humblebundleinc.sjv.io/bkrxMg","kind":"humblebundle"}];
  const ext=(typeof browser!=='undefined')?browser:chrome;
  const host=location.hostname.toLowerCase();
  function isMobileWidth(){return window.innerWidth<600;}
  function matches(list){return list.find(function(s){return s.hosts.some(function(h){return host===h||host.slice(-(h.length+1))==='.'+h;});});}
  const store=matches(STORES),link=matches(LINKS);
  if (link?.kind === 'pimax' && window.top === window.self) {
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
    if(window.top!==window.self)return;
    if(info.kind==='amazon'&&!/(?:^|\/)(?:dp|gp\/product|gp\/aw\/d)\/[A-Z0-9]{10}(?:[\/?]|$)/i.test(location.pathname))return;
    if(info.kind==='aliexpress'&&!/(?:^|\/)(?:item|i)\//.test(location.pathname))return;
    if(info.kind==='aliexpress'){
      try{
        var openUrl=new URL(location.href);
        if(openUrl.searchParams.get('shaak4_open')==='1'){
          openUrl.searchParams.delete('shaak4_open');
          history.replaceState(null,'',openUrl.toString());
          return;
        }
      }catch(e){}
    }
    var doneKey='shaak4_link_done_'+info.kind;
    try{if(sessionStorage.getItem(doneKey))return;}catch(e){}
    if(document.getElementById('shaak4-link-host'))return;
    var href=info.url;
    if(info.kind==='amazon'){try{var u=new URL(location.href);u.searchParams.set('tag',info.tag);href=u.toString();}catch(e){}}
    var heading='Apoya a Shaak4 en '+info.name;
    var productLink=info.kind==='amazon'||info.kind==='aliexpress';
    var sub=productLink?'Abre este producto con nuestro enlace de afiliado. El precio es el mismo para ti.':
      'Para que tu compra pueda contar como referido de Shaak4, abre este enlace antes de comprar. Shaak4 puede recibir una comisión.';
    var cta=info.kind==='amazon'?'Abrir con enlace Shaak4':
      info.kind==='aliexpress'?'Abrir producto con Shaak4':'Abrir '+info.name+' con enlace de afiliado';
    var detail=info.kind==='amazon'?'tag='+info.tag:
      info.kind==='aliexpress'?'AliExpress Influencer':info.kind==='pimax'?'ref=pixmiwfe':new URL(info.url).hostname;
    var tiny='Enlace de afiliado · '+detail;
    var h=document.createElement('div');h.id='shaak4-link-host';h.style.cssText='position:fixed;right:'+(isMobileWidth()?'12px':'22px')+';bottom:'+(isMobileWidth()?'90px':'22px')+';z-index:2147483647;width:min(340px,calc(100vw - '+(isMobileWidth()?'24px':'32px')+'));';
    var s=h.attachShadow({mode:'open'});
    var style=document.createElement('style');style.textContent='*{box-sizing:border-box}.card{position:relative;background:linear-gradient(160deg,#102c3c,#07161f);border:1px solid rgba(255,222,89,.4);border-radius:16px;padding:16px;color:#fff;font:13px/1.45 system-ui,sans-serif;box-shadow:0 24px 60px rgba(0,0,0,.5)}.brand{font-size:20px;font-weight:900;letter-spacing:-.03em}.dot{color:#ffde59}.close{position:absolute;top:8px;right:10px;border:0;background:transparent;color:rgba(255,255,255,.45);font:700 16px system-ui;cursor:pointer}.title{font-weight:800;margin:8px 0 4px;font-size:14px}.sub{color:rgba(255,255,255,.6);font-size:12px;margin:0 0 12px}.cta{display:block;text-align:center;background:#ffde59;color:#0f2837;text-decoration:none;font-weight:900;border-radius:999px;padding:10px 12px;font-size:12px}.cta:hover{background:#ffe67a}.tiny{color:rgba(255,255,255,.38);font-size:10px;margin:9px 0 0}.card.compact .brand,.card.compact .tiny{display:none}.card.compact .title{margin-top:0}.card.compact{padding:12px}';s.appendChild(style);var mobileStyle=document.createElement('style');mobileStyle.textContent='@media (max-width:600px){.close{top:2px;right:4px;min-width:36px;min-height:36px;font-size:20px}.cta,.copy{min-height:44px}}';s.appendChild(mobileStyle);
    var card=document.createElement('div');card.className='card';
    var close=document.createElement('button');close.className='close';close.setAttribute('aria-label','Cerrar');close.textContent='×';
    var brand=document.createElement('div');brand.className='brand';brand.textContent='Shaak4';var dot=document.createElement('span');dot.className='dot';dot.textContent='.';brand.appendChild(dot);
    var t=document.createElement('div');t.className='title';t.textContent=heading;
    var p=document.createElement('p');p.className='sub';p.textContent=sub;
    var a=document.createElement('a');a.className='cta';a.href=href;a.target='_blank';a.rel='noopener noreferrer sponsored';a.textContent=cta;
    var small=document.createElement('p');small.className='tiny';small.textContent=tiny;
    card.append(close,brand,t,p,a,small);s.appendChild(card);if(isMobileWidth())card.classList.add('compact');document.documentElement.appendChild(h);
    window.addEventListener('resize',function(){var c=document.getElementById('shaak4-link-host');if(!c)return;c.style.cssText='position:fixed;right:'+(isMobileWidth()?'12px':'22px')+';bottom:'+(isMobileWidth()?'90px':'22px')+';z-index:2147483647;width:min(340px,calc(100vw - '+(isMobileWidth()?'24px':'32px')+'));';var k=c.shadowRoot&&c.shadowRoot.querySelector('.card');if(k)k.classList.toggle('compact',isMobileWidth());});
    close.onclick=function(){try{sessionStorage.setItem(doneKey,'1');}catch(e){}h.remove();};
    if (info.kind === 'pimax') {
      a.addEventListener('auxclick', function(e) {
        if (e.button !== 1) return;
        pimaxReferral(true);
        h.remove();
      });
    }
    a.addEventListener('click',function(e){
      if (info.kind === 'pimax') pimaxReferral(true);
      try{sessionStorage.setItem(doneKey,'1');}catch(err){}
      if(info.kind==='aliexpress'){
        var productUrl=location.href;
        try{var pu=new URL(productUrl);pu.searchParams.set('shaak4_open','1');productUrl=pu.toString();}catch(err){}
        var w=null;
        try{w=window.open(info.url,'_blank');}catch(err){}
        if(w){
          e.preventDefault();
          setTimeout(function(){try{w.location.href=productUrl;}catch(err){}},2200);
        }
      }
      h.remove();
    });
  }
  let enabled=true,attempted=false,opened=false,summaryTried=false,timer=null;let handled=new WeakSet();
  const W=/(discount|promo|coupon|cup[oó]n|creator|referral|voucher|reductions|c[oó]digo|descuento|\bcode\b)/i,A=/(gift\s*card\s*number|card\s*number|cvv|cvc|security\s*code|postal|zip|email|phone|password|search)/i,L=/(discount code or gift card|c[oó]digo de descuento o tarjeta regalo)/i,P=/^(apply|aplicar|apply code|aplicar c[oó]digo|apply coupon|aplicar cup[oó]n|redeem|redeem code|redeem coupon|canjear|canjear c[oó]digo|canjear cup[oó]n)$/i,D=/(add discount|a[ñn]adir descuento|add promo code|a[ñn]adir c[oó]digo promocional|add coupon|a[ñn]adir cup[oó]n)/i,N=/(place order|pay now|buy now|pagar|finalizar compra|complete order)/i;
  function describe(el){const root=el.getRootNode?el.getRootNode():document;const label=el.id&&root.querySelector?root.querySelector('label[for="'+CSS.escape(el.id)+'"]'):null;return[el.name,el.id,el.placeholder,el.getAttribute('aria-label'),el.getAttribute('data-testid'),el.getAttribute('autocomplete'),label&&label.textContent,el.closest('label')&&el.closest('label').textContent].filter(Boolean).join(' ');}
  function visible(el){return!!(el.offsetWidth||el.offsetHeight||el.getClientRects().length);}
  function isCodeInput(el){if(!el||el.tagName!=='INPUT'||el.disabled||el.readOnly)return false;if(el.type&&['text','search',''].indexOf(el.type)<0)return false;if(!visible(el)||handled.has(el))return false;const text=describe(el);if(/gift|tarjeta regalo|tarjeta de regalo|regalo|wallet|saldo|store credit/i.test(text)&&!/(discount|promo|descuento|c[oó]digo promocional|c[oó]digo de descuento)/i.test(text))return false;if(L.test(text))return true;return W.test(text)&&!A.test(text);}
  function queryAllDeep(root,selector){const out=[];const walk=function(node){if(!node||!node.querySelectorAll)return;for(const el of node.querySelectorAll(selector))out.push(el);for(const el of node.querySelectorAll('*')){if(el.shadowRoot)walk(el.shadowRoot);}};walk(root||document);return out;}
  function allInputs(root){return queryAllDeep(root,'input');}
  function metaModalCodeInput(){
    const dialogs=queryAllDeep(document,'dialog[open],[role="dialog"],[aria-modal="true"]');
    for(let i=0;i<dialogs.length;i++){
      const d=dialogs[i];
      if(!visible(d))continue;
      const text=(d.innerText||'').toLowerCase();
      if(!/(code|promo|discount|c[oó]digo|descuento|creator|voucher|canjear|redeem)/.test(text))continue;
      const ins=allInputs(d).filter(function(el){return el.tagName==='INPUT'&&visible(el)&&!el.disabled&&!el.readOnly&&['text','search',''].indexOf(el.type)>=0&&!handled.has(el);});
      for(let j=0;j<ins.length;j++){
        const el=ins[j];const desc=describe(el);
        if(A.test(desc))continue;
        if(/gift|tarjeta regalo|tarjeta de regalo|regalo|wallet|saldo|store credit/i.test(desc)&&!/(discount|promo|descuento|c[oó]digo promocional|c[oó]digo de descuento)/i.test(desc))continue;
        if(W.test(desc)||/(code|c[oó]digo|promo|discount|descuento)/i.test(desc))return el;
      }
      const plausible=ins.filter(function(el){const desc=describe(el);if(A.test(desc))return false;if(/gift|tarjeta regalo|tarjeta de regalo|regalo|wallet|saldo|store credit/i.test(desc)&&!/(discount|promo|descuento|c[oó]digo promocional|c[oó]digo de descuento)/i.test(desc))return false;return true;});
      if(plausible.length===1)return plausible[0];
    }
    return null;
  }
  function findInputs(){let list=allInputs(document).filter(isCodeInput);if(!list.length&&store.name==='Meta Quest'){const m=metaModalCodeInput();if(m)list=[m];}return list;}
  function findAdd(){const all=document.querySelectorAll('button,[role="button"]');for(let i=0;i<all.length;i++){if(!visible(all[i]))continue;const t=(all[i].textContent||'').trim();if(D.test(t)&&!P.test(t)&&!N.test(t))return all[i];}return null;}
  function openOrderSummary(){if(summaryTried)return false;const all=document.querySelectorAll('button,[role="button"],summary');for(let i=0;i<all.length;i++){const b=all[i];if(!visible(b))continue;const t=(b.textContent||'').trim();if(!/order summary|resumen del pedido/i.test(t)||N.test(t))continue;if(b.getAttribute('aria-expanded')==='true')continue;summaryTried=true;b.click();setTimeout(run,600);return true;}return false;}
  function setValue(el,value){const setter=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value')?.set;if(setter)setter.call(el,value);else el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}
  function pickApply(scope,input){const btns=scope.querySelectorAll('button,[role="button"],input[type="submit"]');let first=null;for(let j=0;j<btns.length;j++){const t=(btns[j].textContent||btns[j].value||btns[j].getAttribute('aria-label')||'').trim();if(!P.test(t)||N.test(t)||btns[j].disabled)continue;if(!first)first=btns[j];if(input.compareDocumentPosition(btns[j])&4)return btns[j];}return first;}
  function findApply(input){let scope=input.parentElement;for(let i=0;i<6&&scope;i++,scope=scope.parentElement){const b=pickApply(scope,input);if(b)return b;}const d=input.closest('dialog,[role="dialog"],[aria-modal="true"]');if(d){return pickApply(d,input);}return null;}
  function toast(){
    if(document.getElementById('shaak4-toast-host'))return;
    var h=document.createElement('div');h.id='shaak4-toast-host';h.style.cssText='position:fixed;right:18px;bottom:'+(isMobileWidth()?'90px':'18px')+';z-index:2147483647;';
    var s=h.attachShadow({mode:'open'});
    var style=document.createElement('style');style.textContent='.t{background:#ffde59;color:#0f2837;border-radius:999px;padding:10px 15px;font:800 12px system-ui;box-shadow:0 12px 30px rgba(0,0,0,.35)}';s.appendChild(style);var mobileStyle=document.createElement('style');mobileStyle.textContent='@media (max-width:600px){.close{top:2px;right:4px;min-width:36px;min-height:36px;font-size:20px}.cta,.copy{min-height:44px}}';s.appendChild(mobileStyle);
    var t=document.createElement('div');t.className='t';t.textContent='Shaak4 · código '+store.code+' rellenado';s.appendChild(t);
    document.documentElement.appendChild(h);setTimeout(function(){h.remove();},2600);
  }
  function clickAdd(){if(opened)return false;const b=findAdd();if(b){opened=true;b.click();setTimeout(run,500);return true;}return false;}
  function fill(input){if(input.value.trim()){handled.add(input);return;}setValue(input,store.code);handled.add(input);attempted=true;toast();var applied=false;var tryApply=function(){if(applied)return;const b=findApply(input);if(b){applied=true;b.click();}};setTimeout(tryApply,600);setTimeout(tryApply,1500);}
  var lastPageHref=location.href;
  function resetForNewPage(){if(location.href!==lastPageHref){lastPageHref=location.href;handled=new WeakSet();attempted=false;opened=false;summaryTried=false;}}
  function run(){if(!enabled)return;resetForNewPage();const inputs=findInputs();if(inputs.length){fill(inputs[0]);return;}if(attempted)return;if(store.name==='Meta Quest')return;if(clickAdd())return;if(openOrderSummary())return;}
  const observer=new MutationObserver(function(){if(timer)return;timer=setTimeout(function(){timer=null;run();},350);});
  function getEnabled(cb){try{const p=ext.storage.sync.get({enabled:true});if(p&&typeof p.then==='function'){p.then(function(s){cb(s.enabled!==false);}).catch(function(){cb(true);});}else{ext.storage.sync.get({enabled:true},function(s){cb(s.enabled!==false);});}}catch(e){cb(true);}}
  getEnabled(function(v){enabled=v;run();});
  try{ext.storage.onChanged.addListener(function(ch){if(ch.enabled)enabled=ch.enabled.newValue!==false;});}catch(e){}
  observer.observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('click',function(){setTimeout(run,400);setTimeout(run,1400);},true);
})();