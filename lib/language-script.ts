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

/**
 * Inline script for the header's language button: points it at
 * /language/?next=<this page's path, query and hash>, refreshed on click so a
 * #section jumped to after load is included. On the language page itself the
 * existing ?next is kept. Without JS the link is the plain /language/ page.
 */
export const languageLinkScript = `(function(){try{
var a=document.querySelector('[data-language-link]');if(!a)return;
var base=a.getAttribute('href').split('?')[0];
var upd=function(){
if(location.pathname===base){a.setAttribute('href',base+location.search);return;}
a.setAttribute('href',base+'?next='+encodeURIComponent(location.pathname+location.search+location.hash));
};
upd();a.addEventListener('click',upd);
}catch(e){}})();`;

/**
 * Inline script for the language page:
 * - ?next=<path>: each language option links to that page in its language
 *   (the path's own language prefix is swapped). Only same-site paths are
 *   accepted; anything else, or a missing ?next, keeps the default links to
 *   each language's home page.
 * - Clicking an option remembers that language (LANGUAGE in localStorage).
 */
export const languagePickerScript = `(function(){try{
var L=${JSON.stringify(languages)};
var next=new URLSearchParams(location.search).get('next');
if(next&&next.charAt(0)==='/'&&next.charAt(1)!=='/'&&next.charAt(1)!=='\\\\'){
var u=new URL(next,location.origin);
if(u.origin===location.origin){
var p=u.pathname,seg=p.split('/')[1];
if(seg&&L.indexOf(seg)!==-1)p=p.slice(seg.length+1)||'/';
if(p.indexOf('/language/')!==0){
var rest=p+u.search+u.hash;
document.querySelectorAll('[data-lang]').forEach(function(a){
var c=a.getAttribute('data-lang');
a.setAttribute('href',(c==='en'?'':'/'+c)+rest);
});
}
}
}
}catch(e){}
document.addEventListener('click',function(e){try{
var a=e.target&&e.target.closest&&e.target.closest('[data-lang]');
if(a)localStorage.setItem('LANGUAGE',a.getAttribute('data-lang'));
}catch(_){}});
})();`;
