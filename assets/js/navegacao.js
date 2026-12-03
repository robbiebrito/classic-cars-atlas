const hoverDevice = window.matchMedia('(any-hover: hover)');

for (const nav of document.querySelectorAll('.site-nav, .year-nav')) {
  for (const group of nav.querySelectorAll('details')) {
    group.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && hoverDevice.matches) group.open = true;
    });

    group.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'mouse' || !hoverDevice.matches) return;
      group.open = false;
    });
  }

  nav.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;

    const openGroup = nav.querySelector('details[open]');
    if (!openGroup) return;

    openGroup.open = false;
    if (openGroup.contains(event.target)) openGroup.querySelector('summary').focus();
  });
}
