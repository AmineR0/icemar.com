(() => {
  const panel = document.querySelector('[data-dossier]');
  if (!panel) return;
  const boxes = [...panel.querySelectorAll('input')];
  const key = 'icm:dossier:' + panel.dataset.dossier;
  const name = box => box.parentElement.textContent.trim();
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved)) boxes.forEach(box => { box.checked = saved.includes(name(box)); });
  } catch {}
  function update() {
    const count = boxes.filter(box => box.checked).length;
    panel.querySelector('output').textContent = count + ' / ' + boxes.length + ' pièces préparées';
  }
  panel.addEventListener('change', () => {
    update();
    try { localStorage.setItem(key, JSON.stringify(boxes.filter(box => box.checked).map(name))); } catch {}
  });
  update();
  const button = panel.querySelector('button');
  button.hidden = false;
  button.addEventListener('click', () => window.print());
})();
