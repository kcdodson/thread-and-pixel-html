(function(){
var b=document.body;b.classList.remove('no-js');
requestAnimationFrame(function(){b.classList.add('loaded')});
var btn=document.querySelector('.menu-btn'),menu=document.getElementById('nav-menu');
if(btn&&menu){
 var close=function(){menu.classList.remove('open');btn.setAttribute('aria-expanded','false')};
 btn.addEventListener('click',function(){var o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false')});
 menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();btn.focus()}});
}
var targets=document.querySelectorAll('main section:not(.hero) .sec-head, main .card, main details, .stat');
targets.forEach(function(el){el.classList.add('rv')});
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -40px'});
 targets.forEach(function(el,i){el.style.transitionDelay=(i%4)*60+'ms';io.observe(el)});
}else{targets.forEach(function(el){el.classList.add('in')})}
function track(name,params){if(typeof window.gtag==='function'){window.gtag('event',name,params||{})}}
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href^="tel:"],a[href^="mailto:"]');
 if(!a)return;
 var h=a.getAttribute('href');
 if(h.indexOf('tel:')===0){track('phone_click',{link_url:h,page_location:location.href})}
 else{track('email_click',{link_url:h,page_location:location.href})}
});
})();
