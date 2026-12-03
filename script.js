
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-btn'), nav=document.querySelector('nav');
 if(toggle&&nav) toggle.addEventListener('click',()=>nav.classList.toggle('open'));
 const search=document.querySelector('#productSearch'), filter=document.querySelector('#categoryFilter');
 const items=[...document.querySelectorAll('.product')];
 function apply(){const q=(search?.value||'').toLowerCase(), c=filter?.value||'all';items.forEach(el=>{const ok=(el.innerText.toLowerCase().includes(q))&&(c==='all'||el.dataset.category===c);el.style.display=ok?'flex':'none';});}
 search?.addEventListener('input',apply);filter?.addEventListener('change',apply);
 const form=document.querySelector('#enquiryForm');
 form?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg=`Hello TIME WATCH CENTRE,%0AName: ${encodeURIComponent(d.get('name'))}%0APhone: ${encodeURIComponent(d.get('phone'))}%0AProduct/service: ${encodeURIComponent(d.get('subject'))}%0AMessage: ${encodeURIComponent(d.get('message'))}`;window.location.href=`https://wa.me/91XXXXXXXXXX?text=${msg}`;});
});
