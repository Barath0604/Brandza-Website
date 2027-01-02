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

// Keep a direct wa.me link when JavaScript or native popovers are unavailable.
function enhanceWhatsApp(link) {
  if (!link || !('popoverTargetElement' in HTMLButtonElement.prototype)) return;

  const panel = document.createElement('div');
  panel.id = 'whatsapp-chat';
  panel.className = 'wa-chat';
  panel.popover = 'auto';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Chat with Brandza on WhatsApp');
  panel.innerHTML = `
    <div class="wa-bar">
      <strong>WhatsApp</strong>
      <button type="button" popovertarget="whatsapp-chat" popovertargetaction="hide"
              aria-label="Close WhatsApp panel" autofocus>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M5 5l14 14M5 19 19 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>
    </div>
    <div class="wa-conversation">
      <div class="wa-line">
        <span class="wa-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <p>Hi, welcome to <strong>Brandza!</strong></p>
      </div>
      <div class="wa-line">
        <span class="wa-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <p>Have a project in mind? Tell us about it on WhatsApp.</p>
      </div>
    </div>
    <a class="wa-send" target="_blank" rel="noopener noreferrer"
       aria-label="Chat on WhatsApp with Brandza at +91 93608 04905 (opens in a new tab)">
      WhatsApp
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path class="wa-plane" pathLength="1" d="M15 16H7L3 4l26 12L3 28l2.4-7.2"/>
        <path class="wa-bubble" pathLength="1" d="M27.8 21A13 13 0 0 1 10 27.5L3 29l1.7-7.1A13 13 0 1 1 29 16"/>
      </svg>
      <span class="wa-qr" aria-hidden="true">
        <span><strong>Chat with Brandza</strong>Scan with your phone or click WhatsApp below.</span>
        <img src="assets/brandza-whatsapp.svg" alt="" width="185" height="185">
      </span>
    </a>`;

  const icon = link.querySelector('svg');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'whatsapp-float';
  button.setAttribute('aria-label', 'Open WhatsApp chat with Brandza');
  button.setAttribute('aria-haspopup', 'dialog');
  button.popoverTargetElement = panel;
  button.append(icon.cloneNode(true));
  panel.querySelector('.wa-bar').prepend(icon.cloneNode(true));
  const chat = panel.querySelector('.wa-send');
  chat.href = link.href;

  // The new chat button opens under the pointer. Wait for a deliberate
  // hover so the QR card doesn't cover the greeting as soon as it opens.
  panel.addEventListener('beforetoggle', () => chat.classList.remove('wa-scan'));
  chat.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse') chat.classList.add('wa-scan');
  });
  chat.addEventListener('pointerleave', () => chat.classList.remove('wa-scan'));
  link.replaceWith(button, panel);
}
enhanceWhatsApp(document.querySelector('.whatsapp-float'));
