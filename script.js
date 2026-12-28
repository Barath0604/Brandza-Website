const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.site-nav');
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close menu':'Open menu');nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open menu')}));
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelector('.filter.active')?.classList.remove('active');button.classList.add('active');const filter=button.dataset.filter;document.querySelectorAll('.project-card').forEach(card=>{card.hidden=filter!=='all'&&card.dataset.category!==filter})}));
document.querySelectorAll('#year,.year').forEach(node=>node.textContent=new Date().getFullYear());
const enquiryForm=document.getElementById('enquiry-form');
if(enquiryForm){
  const status=document.getElementById('form-status'), button=document.getElementById('enquiry-submit'),note=document.getElementById('enquiry-note');
  const service=new URLSearchParams(location.search).get('service');
  if(service && Array.from(enquiryForm.elements.service.options).some(o=>o.value===service)) enquiryForm.elements.service.value=service;
  const directEnabled=!enquiryForm.hasAttribute('data-netlify') && enquiryForm.querySelector('input[name="form-name"]')?.value==='project-enquiry';
  if(!directEnabled){button.innerHTML='Prepare enquiry email <span>↗</span>';note.textContent='Direct online submission is not yet available. This opens your email app with your details prepared. You can also call Brandza directly.';}
  enquiryForm.addEventListener('submit',async event=>{
    event.preventDefault();
    if(!enquiryForm.reportValidity()) return;
    const data=new FormData(enquiryForm);data.set('form-name','project-enquiry');
    if(!directEnabled){const subject=encodeURIComponent('Brandza enquiry — '+data.get('service'));const body=encodeURIComponent('Name: '+data.get('name')+'\nEmail: '+data.get('email')+'\nPhone: '+data.get('phone')+'\nLocation: '+data.get('city')+'\nService: '+data.get('service')+'\n\nProject details:\n'+data.get('message'));window.location.href='mailto:hello@brandza.in?subject='+subject+'&body='+body;status.textContent='Your email app should open with the enquiry prepared.';return;}
    button.disabled=true;status.textContent='Sending your enquiry…';
    try{const response=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(data)});if(!response.ok)throw new Error('Submission failed');enquiryForm.reset();status.textContent='Thank you. Your enquiry has been submitted. Brandza will get back to you.';status.classList.add('success');}
    catch{status.textContent='We could not confirm submission. Your details are still here; try again, or email or call Brandza directly.';}
    finally{button.disabled=false;}
  });
}
