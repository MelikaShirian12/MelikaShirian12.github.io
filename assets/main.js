(() => {
  const button = document.querySelector('.perturb-button');
  const sketch = document.getElementById('feature-space');
  const status = document.querySelector('.sketch-status');
  if (button && sketch && status) {
    button.addEventListener('click', () => {
      const active = sketch.classList.toggle('perturbed');
      button.setAttribute('aria-pressed', String(active));
      button.innerHTML = active ? 'Return <span aria-hidden="true">↙</span>' : 'Perturb <span aria-hidden="true">↗</span>';
      status.textContent = active ? 'Illustrative perturbed representation' : 'Original representation';
    });
  }

  const nav = [...document.querySelectorAll('.navigation [data-section]')];
  const sections = nav.map(link => document.getElementById(link.dataset.section)).filter(Boolean);
  if (!nav.length || !sections.length) return;
  function setCurrent(id) {
    for (const link of nav) {
      if (link.dataset.section === id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  let pending = false;
  function updateCurrent() {
    pending = false;
    const edge = Math.min(window.innerHeight * .33, 180);
    let active = sections[0].id;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= edge) active = section.id;
    }
    setCurrent(active);
  }
  window.addEventListener('scroll', () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(updateCurrent);
    }
  }, {passive: true});
  window.addEventListener('resize', updateCurrent);
  updateCurrent();
})();
