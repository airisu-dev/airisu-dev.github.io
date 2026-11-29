import { languages, type Lang } from "@/lib/languages";

/**
 * Inline <head> script: first visit without a saved choice is sent to the
 * same page in the browser's preferred site language (same rules as the old
 * Jekyll site). Runs before paint.
 */
export function redirectScript(current: Lang): string {
  return `(function(){try{
if(localStorage.getItem('LANGUAGE'))return;
var L=${JSON.stringify(languages)},cur=${JSON.stringify(current)};
var tags=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language];
var best=null;
for(var i=0;i<tags.length;i++){
var t=String(tags[i]||'').toLowerCase(),c=t.slice(0,2);
if(c==='zh')c=/^zh-(hant|tw|hk|mo)/.test(t)?'zh-Hant':'zh-Hans';
else if(c==='in')c='id';
else if(c==='pt')c='pt-BR';
if(L.indexOf(c)!==-1){best=c;break;}
}
if(!best||best===cur)return;
var p=location.pathname,seg=p.split('/')[1];
if(seg&&seg!=='en'&&L.indexOf(seg)!==-1)p=p.slice(seg.length+1)||'/';
location.replace((best==='en'?'':'/'+best)+p+location.search+location.hash);
}catch(e){}})();`;
}

/** Inline script for the language page: remember the clicked language. */
export const rememberLanguageScript = `document.addEventListener('click',function(e){try{
var a=e.target&&e.target.closest&&e.target.closest('[data-lang]');
if(a)localStorage.setItem('LANGUAGE',a.getAttribute('data-lang'));
}catch(_){}});`;
