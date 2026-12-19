(function(){
  var nav=document.getElementById('nav');
  var burger=document.getElementById('burger');
  var menu=document.getElementById('menu');
  var links=[].slice.call(menu.querySelectorAll('a'));

  function onScroll(){nav.classList.toggle('scrolled',window.scrollY>10)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  function setMenu(open){
    burger.setAttribute('aria-expanded',open?'true':'false');
    burger.setAttribute('aria-label',open?'Close menu':'Open menu');
    menu.classList.toggle('open',open);
    document.body.classList.toggle('locked',open);
  }
  burger.addEventListener('click',function(){setMenu(burger.getAttribute('aria-expanded')!=='true')});
  links.forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);burger.focus()}});
  window.matchMedia('(min-width:821px)').addEventListener('change',function(e){if(e.matches)setMenu(false)});

  /* project accordion */
  [].slice.call(document.querySelectorAll('.proj-head')).forEach(function(btn){
    btn.addEventListener('click',function(){
      var proj=btn.closest('.proj');
      var open=proj.classList.toggle('open');
      btn.setAttribute('aria-expanded',open?'true':'false');
    });
  });

  if(!('IntersectionObserver' in window)){
    [].slice.call(document.querySelectorAll('.reveal')).forEach(function(el){el.classList.add('in')});
    return;
  }

  /* reveal on scroll */
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}});
  },{threshold:.08,rootMargin:'0px 0px -4% 0px'});
  [].slice.call(document.querySelectorAll('.reveal')).forEach(function(el){io.observe(el)});

  /* current section in the nav */
  var map={};
  links.forEach(function(a){var id=a.getAttribute('href').slice(1);var s=document.getElementById(id);if(s)map[id]={a:a,s:s}});
  var spy=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting)return;
      links.forEach(function(a){a.removeAttribute('aria-current')});
      var m=map[en.target.id];if(m)m.a.setAttribute('aria-current','true');
    });
  },{rootMargin:'-45% 0px -50% 0px'});
  Object.keys(map).forEach(function(id){spy.observe(map[id].s)});
})();
