/* Caminhos da Lapa Consent V3: single, consent-first, vanilla manager. */
(function(w,d){
"use strict";
if(w.CDLConsent)return;
var KEY="cdl.consent.v3",HOST="www.caminhosdalapategra.com.br",DAYS=365,TTL=DAYS*86400000;
// V59 permanece bloqueada até revisão de tags, consentimento e duplicidade.
var GTM="",GA="G-3LN8SFKYGW",live=w.location.protocol==="https:"&&w.location.hostname===HOST;
var REV_KEY=KEY+".revoked";
var state=null,gtmStarted=false,ui=null,manage=null,opened=false;
var zero={analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"};
w.dataLayer=w.dataLayer||[];
function gtag(){w.dataLayer.push(arguments);}
function flags(p){return{analytics_storage:p&&p.analytics?"granted":"denied",ad_storage:p&&p.marketing?"granted":"denied",ad_user_data:p&&p.marketing?"granted":"denied",ad_personalization:p&&p.marketing?"granted":"denied"};}
// Suppress GA4 before consent default and before any revocation cleanup. Vendor transport still requires real QA.
function gate(p){w["ga-disable-"+GA]=!(live&&p&&p.analytics===true);}
gate(null);
gtag("consent","default",zero);
w.dataLayer.push({event:"default_consent",analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
function parse(raw){
 try{var p=JSON.parse(raw);if(!p||p.version!==3||typeof p.analytics!=="boolean"||typeof p.marketing!=="boolean"||!Number.isSafeInteger(p.savedAt)||!Number.isSafeInteger(p.expiresAt))return null;
 if(p.savedAt>Date.now()||p.expiresAt!==p.savedAt+TTL||p.expiresAt<=Date.now())return null;
 return{version:3,analytics:p.analytics,marketing:p.marketing,savedAt:p.savedAt,expiresAt:p.expiresAt};
 }catch(e){return null;}
}
function peek(){try{return{rec:parse(w.localStorage.getItem(KEY))};}catch(e){return null;}}
function tomb(){try{var t=JSON.parse(w.sessionStorage.getItem(REV_KEY));return t&&Number.isSafeInteger(t.at)&&typeof t.analytics==="boolean"&&typeof t.marketing==="boolean"?t:null;}catch(e){return null;}}
function grants(r,p){return !!r&&((r.analytics&&!p.analytics)||(r.marketing&&!p.marketing));}
function read(){var v=peek(),r=v&&v.rec,t=r&&tomb();if(t&&r.savedAt<=t.at)r={version:3,analytics:r.analytics&&t.analytics,marketing:r.marketing&&t.marketing,savedAt:r.savedAt,expiresAt:r.expiresAt};return r||null;}
function restrictReload(p,now){
 var v=peek();if(v&&!grants(v.rec,p))return true;
 try{w.sessionStorage.setItem(REV_KEY,JSON.stringify({at:now,analytics:p.analytics,marketing:p.marketing}));}catch(e){}
 var t=tomb();return !!t&&t.at===now&&t.analytics===p.analytics&&t.marketing===p.marketing;
}
function allowed(kind){return !!(live&&state&&state[kind]===true);}
function cleanupCookies(){
 try{
 var names=d.cookie.split(";").map(function(x){return x.split("=")[0].trim();}).filter(function(k){return /^(?:_ga(?:_|$)|_gid$|_gat(?:_|$)|_gcl_|_clck$|_clsk$|_fbp$|_fbc$)/.test(k);});
 // This manager is restricted to the known canonical host; never target the public suffix .com.br.
 var domains=["",HOST,"."+HOST,".caminhosdalapategra.com.br"];
 names.forEach(function(name){domains.forEach(function(domain){
 var suf=domain?"; domain="+domain:"";
 d.cookie=name+"=; Max-Age=0; path=/; SameSite=Lax"+suf;
 });});
 }catch(e){}
 // Each getter and enumeration is isolated. Never remove lead markers or consent state.
 ["localStorage","sessionStorage"].forEach(function(name){
  try{var storage=w[name],drop=[];for(var i=0;i<storage.length;i++){var k=storage.key(i);if(k&&/^(?:_ga|_gcl|_clck|_clsk|clarity)/i.test(k))drop.push(k);}drop.forEach(function(k){storage.removeItem(k);});}catch(e){}
 });
}
function loadGTM(){
 if(!live||!GTM||gtmStarted)return;
 gtmStarted=true;
 w.dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});
 var j=d.createElement("script");j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+GTM;
 j.setAttribute("data-cdl-gtm-v3","");
 j.onload=function(){gate(state);if(state)gtag("consent","update",flags(state));};
 d.head.appendChild(j);
}
function same(a,b){return !!a===!!b&&(!a||a.analytics===b.analytics&&a.marketing===b.marketing);}
function announce(p){
 // Legacy custom GTM triggers receive full accept only; granular preferences never
 // fire the old grant-all event, preventing privilege escalation.
 if(!p)return;
 var f=flags(p),event=p.analytics&&p.marketing?"cdl_consent_accept":!p.analytics&&!p.marketing?"cdl_consent_reject":"cdl_consent_preferences";
 w.dataLayer.push({event:event,cdl_consent_version:3,cdl_consent_analytics:p.analytics,cdl_consent_marketing:p.marketing,analytics_storage:f.analytics_storage,ad_storage:f.ad_storage,ad_user_data:f.ad_user_data,ad_personalization:f.ad_personalization});
}
function apply(p,notify){
 var previous=state;
 state=p;
 gate(p);
 if(!live)return;
 gtag("consent","update",flags(p));
 if(p&&p.analytics)loadGTM();


 if(notify||(p&&!previous&&gtmStarted))announce(p);
 if(notify&&!same(previous,p))d.dispatchEvent(new Event("cdl:consent-changed"));
}
function refreshUI(){
 if(!ui)return;
 ui.hidden=!!state&&!opened;
 if(manage)manage.hidden=!ui.hidden;
 var a=ui.querySelector("[data-cdl-analytics]"),m=ui.querySelector("[data-cdl-marketing]");
 if(a)a.checked=!!(state&&state.analytics);
 if(m)m.checked=!!(state&&state.marketing);
}
function reopen(){
 if(!ui)return;
 opened=true;refreshUI();ui.hidden=false;
 var options=ui.querySelector("[data-cdl-options]");if(options)options.hidden=true;
 ui.querySelector("[data-cdl-v3-custom]").setAttribute("aria-expanded","false");
 ui.querySelector("[data-cdl-v3-reject]").focus({preventScroll:true});
}
function save(analytics,marketing){
 if(!live)return false;
 var prior=state,now=Date.now(),p={version:3,analytics:analytics===true,marketing:marketing===true,savedAt:now,expiresAt:now+TTL};
 var revoked=!!prior&&((prior.analytics&&!p.analytics)||(prior.marketing&&!p.marketing));
 // Disable before persistence or cleanup; a loaded vendor script cannot be unloaded.
 gate(p);
 var persisted=false,safeReload=true;
 try{w.localStorage.setItem(KEY,JSON.stringify(p));persisted=true;}catch(e){}
 if(persisted){try{w.sessionStorage.removeItem(REV_KEY);}catch(e){}}
 else if(revoked){
  try{w.localStorage.removeItem(KEY);}catch(e){}
  safeReload=restrictReload(p,now);
 }
 // Revoke in memory and send the denied update before touching cookies/storage.
 apply(p,!same(prior,p));
 if(revoked)cleanupCookies();
 opened=false;refreshUI();
 if(manage&&!manage.hidden)manage.focus({preventScroll:true});
 if(!persisted&&ui){
  var note=ui.querySelector("[data-cdl-storage-warning]");
  if(note){note.hidden=false;ui.hidden=false;opened=true;if(manage)manage.hidden=true;}
 }
 if(revoked&&safeReload)w.location.reload();
 return true;
}
function mount(){
 if(!live||ui||!d.body)return;
 var old=d.querySelector("[data-cdl-consent]");
 if(old)old.remove();
 var style=d.createElement("style");style.id="cdl-v3-style";
 style.textContent=".cdl-v3{box-sizing:border-box;position:fixed;z-index:2147480000;left:12px;right:12px;bottom:12px;max-height:min(88vh,700px);overflow:auto;margin:0 auto;padding:18px;max-width:620px;background:#1b1c18;color:#fff;border:1px solid #57574f;border-radius:16px;box-shadow:0 12px 45px #0008;font:400 14px/1.5 system-ui,-apple-system,sans-serif;text-align:left}.cdl-v3[hidden],.cdl-v3 [hidden]{display:none!important}.cdl-v3 strong{color:#fff;font-size:17px}.cdl-v3 p{margin:6px 0 14px;color:#e7e6e1}.cdl-v3-buttons{display:flex;gap:9px;flex-wrap:wrap}.cdl-v3 button{border:1px solid #c7c4b9;border-radius:9px;min-height:44px;padding:9px 13px;background:#2c2e2a;color:#fff;font:600 13px/1.3 system-ui;cursor:pointer}.cdl-v3 button.cdl-primary{background:#EBB92E;border-color:#EBB92E;color:#181913}.cdl-v3 button:focus-visible,.cdl-v3-manage:focus-visible{outline:3px solid #EBB92E;outline-offset:3px}.cdl-v3-options{margin-top:15px;border-top:1px solid #666;padding-top:12px}.cdl-v3-options label{display:flex;gap:10px;align-items:flex-start;margin:9px 0;color:#fff}.cdl-v3-options input{width:19px;height:19px;flex:none;accent-color:#EBB92E}.cdl-v3-note{font-size:12px!important}.cdl-v3-manage{display:inline-block;margin:12px 0;padding:9px 12px;min-height:44px;border-radius:8px;border:1px solid currentColor;background:transparent;color:inherit;font:600 13px system-ui;cursor:pointer}html:has(.cdl-v3:not([hidden])) :is(#mt-floating-dock,.cdl-floating-actions,.cdl-whatsapp-float,.cdl-contact-float){display:none!important}.cdl-v3{z-index:2147483647!important;bottom:max(12px,env(safe-area-inset-bottom));max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px - env(safe-area-inset-bottom));width:auto;min-width:0;max-width:480px;padding:14px}.cdl-v3-buttons{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}.cdl-v3-buttons button{white-space:normal;min-width:0;width:100%;box-sizing:border-box}.cdl-v3-buttons [data-cdl-v3-custom]{grid-column:1/-1}.cdl-v3-buttons [data-cdl-v3-accept],.cdl-v3-buttons [data-cdl-v3-reject]{background:#EBB92E;border-color:#EBB92E;color:#181913}.cdl-v3 p{margin:6px 0 12px}.cdl-v3-manage[hidden]{display:none!important}@media(min-width:700px){.cdl-v3{left:auto;right:20px;margin:0;width:min(480px,calc(100vw - 40px));max-width:480px}}@media(max-width:699px){.cdl-v3{font-size:13px;left:max(10px,env(safe-area-inset-left));right:max(10px,env(safe-area-inset-right));padding:12px;border-radius:12px}.cdl-v3 strong{font-size:16px}}";
 d.head.appendChild(style);
 ui=d.createElement("aside");ui.className="cdl-v3";ui.setAttribute("data-cdl-v3","");ui.setAttribute("role","region");ui.setAttribute("aria-label","Privacidade e cookies");
 ui.innerHTML='<strong>Privacidade e cookies</strong><p>Usamos cookies essenciais e, com sua autorização, cookies de análise e publicidade para medir a navegação, campanhas e personalizar anúncios. Escolha suas preferências.</p><div class="cdl-v3-buttons"><button type="button" class="cdl-primary" data-cdl-v3-accept>Aceitar todos</button><button type="button" data-cdl-v3-reject>Recusar todos</button><button type="button" data-cdl-v3-custom aria-expanded="false">Personalizar preferências</button></div><div class="cdl-v3-options" data-cdl-options hidden><label><input type="checkbox" id="cdl-v3-essential" name="cdl-v3-essential" checked disabled aria-label="Cookies essenciais sempre ativos"> Cookies essenciais: necessários ao funcionamento do site.</label><label><input type="checkbox" id="cdl-v3-analytics" name="cdl-v3-analytics" data-cdl-analytics> Análise e desempenho: Google Analytics 4.</label><label><input type="checkbox" id="cdl-v3-marketing" name="cdl-v3-marketing" data-cdl-marketing> Publicidade e marketing: atribuição, medição publicitária, remarketing e personalização.</label><button type="button" class="cdl-primary" data-cdl-v3-save>Salvar preferências</button><p class="cdl-v3-note">Suas preferências serão conservadas neste navegador por até 365 dias, salvo revogação ou exclusão dos dados.</p><button type="button" data-cdl-info aria-expanded="false">Como usamos cookies</button><p data-cdl-info-text hidden>Cookies essenciais mantêm as funções do site. Cookies de análise medem a navegação; cookies publicitários medem e personalizam campanhas. O formulário comercial funciona mesmo sem cookies não essenciais.</p></div><p data-cdl-storage-warning hidden role="status">O navegador bloqueou o armazenamento. Esta preferência vale apenas até sair desta página.</p>';
 d.body.appendChild(ui);
 manage=d.createElement("button");manage.type="button";manage.className="cdl-v3-manage";manage.textContent="Gerenciar cookies";manage.setAttribute("data-cdl-v3-manage","");
 (d.querySelector("footer:last-of-type")||d.querySelector("footer")||d.body).appendChild(manage);
 ui.querySelector("[data-cdl-v3-accept]").addEventListener("click",function(){save(true,true);});
 ui.querySelector("[data-cdl-v3-reject]").addEventListener("click",function(){save(false,false);});
 ui.querySelector("[data-cdl-v3-custom]").addEventListener("click",function(){
  var o=ui.querySelector("[data-cdl-options]");o.hidden=!o.hidden;this.setAttribute("aria-expanded",String(!o.hidden));
 });
 ui.querySelector("[data-cdl-v3-save]").addEventListener("click",function(){
  save(ui.querySelector("[data-cdl-analytics]").checked,ui.querySelector("[data-cdl-marketing]").checked);
 });
 ui.querySelector("[data-cdl-info]").addEventListener("click",function(){
  var o=ui.querySelector("[data-cdl-info-text]");o.hidden=!o.hidden;this.setAttribute("aria-expanded",String(!o.hidden));
 });
 manage.addEventListener("click",reopen);
 refreshUI();
}
w.CDLConsent=Object.freeze({get:function(){return state?Object.assign({},state):null;},allowed:allowed,save:save,signals:function(){return flags(state);},open:reopen,version:3});
if(live)apply(read(),false);
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
w.addEventListener("storage",function(e){
 if(!live||(e.key!==null&&e.key!==KEY))return;
 // Storage clear also revokes. Read errors are not proof that an old grant is gone.
 var v=peek(),p=v?read():null,previous=state;
 if(same(previous,p))return;
 var revoked=!!previous&&((previous.analytics&&!(p&&p.analytics))||(previous.marketing&&!(p&&p.marketing)));
 gate(p);
 var safeReload=!revoked||restrictReload(p||{analytics:false,marketing:false},Date.now());
 apply(p,true);
 if(revoked)cleanupCookies();
 opened=false;refreshUI();
 if(revoked&&safeReload)w.location.reload();
});
})(window,document);
