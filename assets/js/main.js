
const h=document.querySelector('.hamb'), d=document.querySelector('.drawer');
if(h&&d){h.addEventListener('click',()=>{d.classList.toggle('open');h.setAttribute('aria-expanded',d.classList.contains('open'))})}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.13});
document.querySelectorAll('.reveal').forEach(x=>io.observe(x));
