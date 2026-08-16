document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.querySelector('.nav-toggle');
  const nav=document.querySelector('.main-nav');
  if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}

  document.querySelectorAll('[data-carousel]').forEach(carousel=>{
    const slides=[...carousel.querySelectorAll('[data-slide]')];
    const dots=[...carousel.querySelectorAll('[data-dot]')];
    const counter=carousel.querySelector('[data-counter]');
    let index=0;
    const show=i=>{index=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle('active',n===index));dots.forEach((d,n)=>d.classList.toggle('active',n===index));if(counter)counter.textContent=`${index+1} / ${slides.length}`;};
    carousel.querySelectorAll('[data-prev]').forEach(b=>b.addEventListener('click',()=>show(index-1)));
    carousel.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>show(index+1)));
    dots.forEach((d,n)=>d.addEventListener('click',()=>show(n)));
    let startX=null;
    carousel.addEventListener('touchstart',e=>startX=e.touches[0].clientX,{passive:true});
    carousel.addEventListener('touchend',e=>{if(startX===null)return;const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>45)show(index+(dx<0?1:-1));startX=null;},{passive:true});
    show(0);
  });
  });


  document.querySelectorAll('.copy-email-btn').forEach(button=>{
    button.addEventListener('click',async()=>{
      const email=button.dataset.email;
      const status=button.closest('.enquiry-card')?.querySelector('.copy-email-status');
      try{
        await navigator.clipboard.writeText(email);
        if(status) status.textContent=button.dataset.copiedLabel || 'Email address copied';
      }catch(err){
        // Fallback for browsers where Clipboard API is unavailable.
        const temp=document.createElement('textarea');
        temp.value=email;
        temp.setAttribute('readonly','');
        temp.style.position='fixed';
        temp.style.opacity='0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
        if(status) status.textContent=button.dataset.copiedLabel || 'Email address copied';
      }
    });
  });

  document.querySelectorAll('a.pending').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
});