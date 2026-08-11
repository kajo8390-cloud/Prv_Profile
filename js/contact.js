document.addEventListener('DOMContentLoaded', () => { const form = document.querySelector('#contactForm');
     form?.addEventListener('submit', e => { e.preventDefault();
         form.querySelectorAll('.form-error').forEach(x => x.remove());
          let valid = true;[['name', 'Name is required.'], ['email', 'A valid email is required.'], ['subject', 'Subject is required.'], ['message', 'Message is required.']].forEach(([n, msg]) => { let input = form.elements[n], bad = !input.value.trim() || (n === 'email' && !/^\S+@\S+\.\S+$/.test(input.value)); if (bad) { valid = false; input.insertAdjacentHTML('afterend', `<div class="form-error">${msg}</div>`) } });
           let status = form.querySelector('.form-status'); 
           if (!valid) { status.textContent = 'Please correct the highlighted fields.'; status.style.color = '#fb7185'; return } 
           let btn = form.querySelector('button'); btn.disabled = true; btn.innerHTML = 'Preparing message…'; setTimeout(() => { status.textContent = 'Looks good — this demo form has no email service connected, so no message was sent.'; status.style.color = 'var(--success)'; btn.disabled = false; btn.innerHTML = 'Send Message <i class="bi bi-arrow-up-right"></i>' }, 500) }) });
