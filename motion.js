// scroll reveals, self-scrolling text band and the large footer name
{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const foot=document.querySelector('footer');
foot.insertAdjacentHTML('beforeend','<svg class="mark" viewBox="0 0 1000 130" role="img" aria-label="Solis Web Co."><text x="0" y="105" textLength="1000" lengthAdjust="spacingAndGlyphs">SOLIS WEB CO.</text></svg>');
const mark=foot.querySelector('.mark'),work=document.getElementById('work');let band;
if(work){work.insertAdjacentHTML('beforebegin','<div class="roll" aria-hidden="true"><div>'+'Web design / Redesign / Maintenance / Small business websites / '.repeat(4)+'</div></div>');band=document.querySelector('.roll>div')}
if(!calm){
const io=new IntersectionObserver(list=>list.filter(x=>x.isIntersecting).forEach((x,i)=>{io.unobserve(x.target);
x.target.animate(x.target.tagName==='H2'?[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}]:[{opacity:0,transform:'translateY(50px) rotate(1.5deg)'},{opacity:1,transform:'none'}],{duration:700,delay:i*90,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})}),{threshold:.15});
document.querySelectorAll('main h2,main .info,main details,main form').forEach(x=>io.observe(x));
if(band)band.animate([{transform:'translateX(0)'},{transform:'translateX(-50%)'}],{duration:40000,iterations:Infinity});
const move=()=>{const r=mark.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight-r.top)/r.height));mark.style.setProperty('--fill',p)};
addEventListener('scroll',move,{passive:true});move()}}
