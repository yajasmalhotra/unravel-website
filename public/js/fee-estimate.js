// Client-side arithmetic only. No storage, booking hand-off or analytics events.
(() => {
  const box = document.querySelector('[data-fees]');
  if (!box) return;
  const fields = [...box.querySelectorAll('select[data-rate]')];
  const output = box.querySelector('output');
  const format = new Intl.NumberFormat('en-CA');
  const update = () => {
    const total = fields.reduce((sum, field) => sum + Number(field.dataset.rate) * Number(field.value), 0);
    output.textContent = 'CAD $' + format.format(total);
  };
  fields.forEach((field, index) => {
    for (let i = 0; i <= 10; i++) field.add(new Option(String(i), String(i)));
    field.value = index === 0 ? '2' : '0';
    field.addEventListener('change', update);
  });
  update();
  box.hidden = false;
})();
