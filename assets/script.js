document.addEventListener('DOMContentLoaded',()=>{

  // Mobile navigation
  const toggle=document.querySelector('.nav-toggle');
  const nav=document.querySelector('.main-nav');
  if(toggle&&nav){
    toggle.addEventListener('click',()=>{
      const open=nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded',String(open));
    });
  }

  // Carousels
  document.querySelectorAll('[data-carousel]').forEach(carousel=>{
    const slides=[...carousel.querySelectorAll('[data-slide]')];
    const dots=[...carousel.querySelectorAll('[data-dot]')];
    const counter=carousel.querySelector('[data-counter]');
    if(!slides.length) return;

    let index=0;

    const show=i=>{
      index=(i+slides.length)%slides.length;
      slides.forEach((slide,n)=>slide.classList.toggle('active',n===index));
      dots.forEach((dot,n)=>dot.classList.toggle('active',n===index));
      if(counter) counter.textContent=`${index+1} / ${slides.length}`;
    };

    carousel.querySelectorAll('[data-prev]').forEach(button=>{
      button.addEventListener('click',()=>show(index-1));
    });

    carousel.querySelectorAll('[data-next]').forEach(button=>{
      button.addEventListener('click',()=>show(index+1));
    });

    dots.forEach((dot,n)=>{
      dot.addEventListener('click',()=>show(n));
    });

    let startX=null;
    carousel.addEventListener('touchstart',event=>{
      startX=event.touches[0].clientX;
    },{passive:true});

    carousel.addEventListener('touchend',event=>{
      if(startX===null) return;
      const dx=event.changedTouches[0].clientX-startX;
      if(Math.abs(dx)>45) show(index+(dx<0?1:-1));
      startX=null;
    },{passive:true});

    show(0);
  });

  // Copy branded contact email
  document.querySelectorAll('.copy-email-btn').forEach(button=>{
    button.addEventListener('click',async()=>{
      const email=button.dataset.email;
      const status=button.closest('.enquiry-card')?.querySelector('.copy-email-status');

      try{
        await navigator.clipboard.writeText(email);
      }catch(error){
        const temp=document.createElement('textarea');
        temp.value=email;
        temp.setAttribute('readonly','');
        temp.style.position='fixed';
        temp.style.opacity='0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }

      if(status){
        status.textContent=button.dataset.copiedLabel || 'Email address copied';
      }
    });
  });

  // Disabled placeholder links
  document.querySelectorAll('a.pending').forEach(link=>{
    link.addEventListener('click',event=>event.preventDefault());
  });

});
