(function(){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:0.12});
  document.querySelectorAll('.reveal').forEach(function(el,i){el.style.transitionDelay=(Math.min(i%4,3)*80)+'ms';io.observe(el);});
  var burger=document.querySelector('.id-nav__burger'), links=document.querySelector('.id-nav__links');
  if(burger&&links){
    burger.addEventListener('click',function(e){e.stopPropagation();links.classList.toggle('is-open');burger.classList.toggle('is-active');});
    links.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){links.classList.remove('is-open');burger.classList.remove('is-active');});});
    document.addEventListener('click',function(e){if(links.classList.contains('is-open')&&!links.contains(e.target)&&!burger.contains(e.target)){links.classList.remove('is-open');burger.classList.remove('is-active');}});
  }
  var I18N=window.__I18N__||{};
  function applyLang(lang){
    document.documentElement.lang=lang;
    document.querySelectorAll('[data-i18n]').forEach(function(el){var k=el.getAttribute('data-i18n');var v=I18N[k]&&I18N[k][lang];if(v!=null)el.textContent=v;});
    document.querySelectorAll('[data-i18n-html]').forEach(function(el){var k=el.getAttribute('data-i18n-html');var v=I18N[k]&&I18N[k][lang];if(v!=null)el.innerHTML=v;});
    document.querySelectorAll('.id-lang button').forEach(function(b){b.classList.toggle('is-active',b.getAttribute('data-lang')===lang);});
    if(window.__TITLES__&&window.__TITLES__[lang])document.title=window.__TITLES__[lang];
    try{localStorage.setItem('integra_lang',lang);}catch(e){}
  }
  var saved='bg';
  try{
    var stored=localStorage.getItem('integra_lang');
    if(stored==='bg'||stored==='en')saved=stored;
    else if(document.documentElement.lang==='bg'||document.documentElement.lang==='en')saved=document.documentElement.lang;
  }catch(e){}
  document.querySelectorAll('.id-lang button').forEach(function(b){b.addEventListener('click',function(){applyLang(b.getAttribute('data-lang'));});});
  applyLang(saved);
})();
