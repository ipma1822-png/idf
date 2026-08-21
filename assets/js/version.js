(function(){
  const VERSION='IDF v3.2.4 · IDF ADMIN REDIRECT FIX · 2026.08.20';
  document.addEventListener('DOMContentLoaded',function(){
    if(document.querySelector('.idp-version-bar')) return;
    const bar=document.createElement('div');
    bar.className='idp-version-bar';
    bar.innerHTML='<span>INTERNATIONAL DRONE FEDERATION</span><strong>'+VERSION+'</strong>';
    document.body.appendChild(bar);
  });
})();