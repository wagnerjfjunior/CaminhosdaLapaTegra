/* RESF-UPD-V1: autorização explícita no banner, sem dependência da captação comercial. */
(function(w,d){
  'use strict';
  if (typeof w.RESFCreateUPD !== 'function' || w.location.hostname !== 'www.{{DOMINIO}}' || w.location.protocol !== 'https:') return;
  function allowed(){try{return !!(w.{{U}}Consent && w.{{U}}Consent.allowed('analytics') && w.{{U}}Consent.allowed('marketing') && w.{{U}}Consent.allowed('upd') && w.{{U}}Consent.signals().ad_user_data === 'granted');}catch(_){return false;}}
  var u=w.RESFCreateUPD({window:w,project:'{{l}}',hasConsent:allowed});
  u.purgeExpired();
  function revoke(){if(!allowed())u.clear();}
  d.addEventListener('{{l}}:consent-changed',revoke);
  w.addEventListener('pageshow',function(e){if(e.persisted)u.clear();});
  w.{{U}}UPD=Object.freeze({allowed:allowed,stage:u.stage,consume:u.consume,read:u.read,clear:u.clear});
})(window,document);
