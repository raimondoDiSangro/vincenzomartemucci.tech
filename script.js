(function(){
  var URL_='https://vincenzomartemucci.tech';
  var toast=document.getElementById('toast'),timer;
  function show(msg){toast.textContent=msg;toast.classList.add('on');clearTimeout(timer);timer=setTimeout(function(){toast.classList.remove('on')},1800)}
  function copy(){
    if(navigator.clipboard&&window.isSecureContext){return navigator.clipboard.writeText(URL_)}
    return new Promise(function(res,rej){var t=document.createElement('textarea');t.value=URL_;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy')?res():rej()}catch(e){rej(e)}document.body.removeChild(t)});
  }
  document.getElementById('share').addEventListener('click',function(){copy().then(function(){show('Link copied')},function(){show(URL_)})});

  document.querySelectorAll('[data-car]').forEach(function(car){
    var tr=car.querySelector('.track'),nx=car.querySelector('.next'),pv=car.querySelector('.prev');
    function step(){var s=tr.querySelector('.slide');return (s?s.offsetWidth:156)*2+16}
    function upd(){var max=tr.scrollWidth-tr.clientWidth-2;pv.hidden=tr.scrollLeft<=2;nx.hidden=tr.scrollLeft>=max}
    nx.addEventListener('click',function(){tr.scrollBy({left:step(),behavior:'smooth'})});
    pv.addEventListener('click',function(){tr.scrollBy({left:-step(),behavior:'smooth'})});
    tr.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();
  });
})();
