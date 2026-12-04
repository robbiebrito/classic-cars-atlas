const yearNav = document.querySelector('.year-nav');
const catalogContent = document.querySelector('#catalog-content');
let pendingSpec;

for (const link of yearNav.querySelectorAll('li a')) {
  const url = new URL(link.href);
  const photo = monzaPhotoFor(url);
  const file = photo?.file ?? (url.pathname.endsWith('/monza-gls-1996.html') ? 'monza-gls-1996.jpg' : null);
  if (!file) continue;

  const frame = document.createElement('span');
  frame.className = 'photo-frame year-photo';
  const image = document.createElement('img');
  image.alt = '';
  image.loading = 'lazy';
  image.src = `../assets/images/${file}`;
  frame.append(image);
  link.prepend(frame);
}

yearNav.addEventListener('click', async event => {
  const link = event.target.closest('a');
  if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  pendingSpec?.abort();
  const request = new AbortController();
  pendingSpec = request;
  catalogContent.setAttribute('aria-busy', 'true');

  try {
    const url = new URL(link.href);
    const response = await fetch(url, { signal: request.signal });
    if (!response.ok) throw new Error('Ficha indisponível.');

    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const spec = page.querySelector('main');
    if (!spec) throw new Error('Ficha indisponível.');
    if (request.signal.aborted) return;

    renderMonzaSpecs(spec, url);
    catalogContent.replaceChildren(...spec.childNodes);
    yearNav.querySelector('[aria-current]')?.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
    catalogContent.removeAttribute('aria-busy');
    catalogContent.focus({ preventScroll: true });
    catalogContent.scrollIntoView({ block: 'start' });
  } catch {
    if (!request.signal.aborted) window.location.assign(link.href);
  }
});
