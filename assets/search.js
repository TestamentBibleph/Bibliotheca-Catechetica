(function(){var F=window.BCFILES||[],N=window.BCNAMES||{},rows=[],ready=null,$=function(i){return document.getElementById(i)};
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/æ/g,'ae').replace(/œ/g,'oe').replace(/j/g,'i').replace(/v/g,'u')}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function toks(q){var t=[],re=/"([^"]+)"|(\S+)/g,m;while((m=re.exec(q))){var w=norm(m[1]||m[2]).trim();if(w)t.push(w)}return t}
function load(){if(ready)return ready;var n=0;ready=new Promise(function(res){F.forEach(function(f){var s=document.createElement('script');s.src='search-data/'+f+'.js';s.onload=s.onerror=function(){n++;$('status').textContent='Loading texts… '+n+' / '+F.length;if(n===F.length)res()};document.head.appendChild(s)})}).then(function(){var D=(window.BC&&window.BC.d)||{};F.forEach(function(f){(D[f]||[]).forEach(function(r){rows.push({f:f,id:r[0],h:r[1],t:r[2],n:null})})})});return ready}
function snip(raw,ts){var n=norm(raw),i=-1;for(var k=0;k<ts.length;k++){i=n.indexOf(ts[k]);if(i>-1)break}if(i<0)i=0;var s=Math.max(0,i-80),e=Math.min(raw.length,i+220),w=raw.slice(s,e),nn=norm(w),rg=[];
ts.forEach(function(t){var p=0,j;while((j=nn.indexOf(t,p))>-1){rg.push([j,j+t.length]);p=j+t.length}});rg.sort(function(a,b){return a[0]-b[0]});var o='',p=0;
rg.forEach(function(r){if(r[0]<p)return;o+=esc(w.slice(p,r[0]))+'<mark>'+esc(w.slice(r[0],r[1]))+'</mark>';p=r[1]});return(s>0?'… ':'')+o+esc(w.slice(p))+(e<raw.length?' …':'')}
function run(){var q=$('q').value.trim(),R=$('results');R.innerHTML='';var ts=toks(q);if(!ts.length)return;try{history.replaceState(null,'','?q='+encodeURIComponent(q))}catch(e){}
$('status').textContent='Searching…';load().then(function(){var hits=[];for(var i=0;i<rows.length;i++){var r=rows[i];if(r.n===null)r.n=norm(r.t);var ok=true;for(var k=0;k<ts.length;k++){if(r.n.indexOf(ts[k])<0){ok=false;break}}if(ok)hits.push(r)}
$('status').textContent=hits.length+' passage'+(hits.length===1?'':'s')+' found';var shown=0;
function more(){var end=Math.min(hits.length,shown+80),h='<ol>';for(var i=shown;i<end;i++){var r=hits[i];h+='<li><div class="w"><a href="'+r.f+'.html#'+r.id+'">'+esc(N[r.f]||r.f)+'</a></div><p>'+snip(r.t,ts)+'</p></li>'}h+='</ol>';R.insertAdjacentHTML('beforeend',h);shown=end;var b=$('more');if(b)b.remove();if(shown<hits.length){R.insertAdjacentHTML('beforeend','<p id="more"><button type="button">Show more</button></p>');$('more').firstChild.onclick=more}}
if(hits.length)more();else R.innerHTML='<p>No passages match. Try fewer words.</p>'})}
$('sf').addEventListener('submit',function(e){e.preventDefault();run()});var p=new URLSearchParams(location.search).get('q');if(p){$('q').value=p;run()}})();
