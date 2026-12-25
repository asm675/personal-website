// Scroll reveal. Only blocks that start off screen are hidden, so without JS everything shows.
const observer = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    target.classList.toggle('pending', !isIntersecting);
    if (isIntersecting) observer.unobserve(target);
  }
});
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// The address is written as "name [at] site" in the HTML so simple email scrapers miss it.
document.querySelectorAll('.email').forEach((el) => {
  const link = document.createElement('a');
  link.textContent = el.textContent.replace(' [at] ', '@').replace(' [dot] ', '.');
  link.href = `mailto:${link.textContent}`;
  el.replaceWith(link);
});

// Contact form (contact.html only)
const form = document.querySelector('form');
form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const status = form.querySelector('[role="status"]');
  const button = form.querySelector('button');

  if (form.action.includes('YOUR_FORM_ID')) {
    status.textContent = 'This form isn’t connected yet, so nothing was sent.';
    return;
  }

  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(response.status);
    form.reset();
    status.textContent = 'Thank you. Your message was sent.';
  } catch {
    status.textContent = 'Your message wasn’t sent. Check your email address and try again, or email me directly using the email link on this page.';
  }
  button.disabled = false;
});
