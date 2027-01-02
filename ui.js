document.querySelectorAll('.u-tabs').forEach(g=>{const t=g.querySelectorAll('[role=tab]'),p=g.querySelectorAll('.u-pane');t.forEach((b,i)=>b.onclick=()=>{t.forEach((o,k)=>o.setAttribute('aria-selected',k===i));p.forEach((o,k)=>o.hidden=k!==i)})});
// previews: draw at true device width, then scale to fit
{const v=document.getElementById('view'),f=document.getElementById('frame'),btn=[document.getElementById('desk'),document.getElementById('phone')];
const fit=()=>{const ph=v.classList.contains('phone'),w=ph?390:1280,h=ph?760:800;v.style.width='';const k=Math.min(1,(ph?Math.min(390,v.parentNode.clientWidth):v.parentNode.clientWidth)/w);
v.style.width=w*k+'px';v.style.height=h*k+'px';f.style.cssText=`width:${w}px!important;height:${h}px!important;transform:scale(${k});transform-origin:0 0;pointer-events:auto;max-width:none`;btn.forEach((b,i)=>b.setAttribute('aria-pressed',i===+ph))};
btn.forEach(b=>b.addEventListener('click',fit));new ResizeObserver(fit).observe(v.parentNode);fit()}
{const c=[...document.querySelectorAll('#check input')],$=i=>document.getElementById(i);
const draw=()=>{const gaps=c.filter(x=>!x.checked).map(x=>x.value),n=c.length-gaps.length;$('c-score').textContent=n+' of '+c.length;
$('c-msg').textContent=gaps.length?'Still to cover:':'You have the basics covered.';
$('c-gaps').replaceChildren(...gaps.map(t=>Object.assign(document.createElement('li'),{textContent:t})));
$('c-go').textContent=gaps.length?'Ask me about these':'Ask me about updates';
$('c-go').href='contact.html?'+new URLSearchParams({desc:gaps.length?'I would like help with: '+gaps.join('; ')+'.':'I would like to ask about updates to my website.'})};
c.forEach(x=>x.onchange=draw);draw()}
