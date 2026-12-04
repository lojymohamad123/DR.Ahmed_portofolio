const d=document.getElementById('d'),i=document.getElementById('di');
document.querySelectorAll('.cert').forEach(b=>b.onclick=()=>{i.src=b.dataset.src;i.alt=b.dataset.t;d.showModal()});
document.getElementById('x').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};
document.querySelector('[data-go]').onclick=e=>document.getElementById('certs').scrollIntoView({behavior:'smooth'});
document.querySelectorAll('.flip').forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true'));
