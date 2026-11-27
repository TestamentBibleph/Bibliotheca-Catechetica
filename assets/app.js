(function(){var r=document.documentElement,b=document.querySelector('.theme');
function lab(){if(b)b.textContent=r.dataset.theme==='dark'?'☀ Day':'☾ Night'}
if(b){b.addEventListener('click',function(){var t=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=t;try{localStorage.setItem('bc-theme',t)}catch(e){}lab()});lab()}
var d=document.getElementById('tocd');if(d&&innerWidth<=860)d.open=false})();
