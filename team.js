// Shows recorded results for every group of lying agents. Nothing is computed here.
{
  const NAMES = ['reader', 'matcher', 'triage', 'reviewer'];
  const DESIGNS = ['chain', 'reviewer', 'source'];
  const lying = new Set(['reader']);
  const buttons = NAMES.map(n => document.getElementById('a-' + n));

  function show() {
    const group = LAB.groups[NAMES.filter(n => lying.has(n)).join('+') || 'nobody'];
    buttons.forEach((b, i) => {
      const lies = lying.has(NAMES[i]);
      b.setAttribute('aria-pressed', lies);
      b.querySelector('em').textContent = lies ? 'lies' : 'is honest';
    });
    for (const d of DESIGNS) {
      const box = document.getElementById('d-' + d);
      const count = [...group[d]].filter(x => x !== '-').length;
      box.className = count ? '' : 'safe';
      box.querySelector('strong').textContent = `${count} of ${LAB.why.length}`;
      box.querySelector('.slips').innerHTML = [...group[d]].map(x => `<i class="${x === '-' ? '' : x}"></i>`).join('');
    }
  }
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    if (!lying.delete(NAMES[i])) lying.add(NAMES[i]);
    show();
  }));
  show();
}
