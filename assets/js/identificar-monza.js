const monzaClueForm = document.querySelector('#monza-pistas');
const monzaClueResult = document.querySelector('#monza-resultado');
const monzaResultTitle = document.querySelector('#monza-resultado-titulo');
const monzaResultValue = document.querySelector('#monza-resultado-valor');
const monzaResultDetail = document.querySelector('#monza-resultado-detalhe');
const monzaColorField = monzaClueForm.elements.cor;
const monzaPaintField = monzaClueForm.elements.tinta;
const monzaColorGuide = document.querySelector('#monza-paleta');
const monzaPaintList = document.querySelector('#monza-tintas');
const monzaPaintStatus = document.querySelector('#monza-paleta-status');
const monzaClueFields = [...monzaClueForm.querySelectorAll('select')]
  .filter(field => field !== monzaColorField && field !== monzaPaintField);
const monzaCluePrompt = monzaResultDetail.textContent;

const monzaPaints = {
  verde: [
    ['Verde Claro', 1982], ['Verde Aquarius', 1984], ['Verde Acqua', 1985],
    ['Verde Esmeralda', 1986], ['Verde Vivaldi', 1994, 1994, '93210577'],
    ['Verde Durer', 1995, 1995, '93228227'], ['Verde Rousseau', 1996, 1996, '93236164'],
  ],
  azul: [
    ['Azul Rivera', 1983], ['Azul Rivera 2', 1984], ['Azul Marinho', 1985],
    ['Azul Celeste', 1986], ['Azul Búzio', 1987], ['Azul Médio', 1989], ['Azul Tiza', 1991],
    ['Azul Strauss', 1994, 1994, '93210583'], ['Azul Cézanne', 1994, 1994, '93228225'],
    ['Azul Vandyke', 1996, 1996, '93228229'], ['Azul Ticiano', 1996, 1996, '93236151'],
  ],
  vermelho: [
    ['Vermelho Chipre', 1994, 1994, '93204577'], ['Vermelho Schumann', 1994, 1994, '93210581'],
    ['Vermelho Goya', 1995, 1996, '93228211'], ['Vermelho Rembrandt', 1996, 1996, '93235436'],
  ],
  prata: [
    ['Prata Andino', 1985], ['Prata Lunas', 1988], ['Argenta', 1992, 1994, null, [1992, 1994]],
    ['Prata Rodin', 1995, 1996, '93228228'],
  ],
  cinza: [
    ['Cinza Camurça', 1984], ['Cinza Campestre', 1986], ['Cinza Urânio', 1986], ['Cinza Médio', 1989],
    ['Cinza Bartok', 1994, 1994, '93210575'], ['Cinza Holbein', 1996, 1996, '93236149'],
  ],
  branco: [['Branco Mahler', 1994, 1996, '93210568']],
  preto: [['Preto Granito', 1987], ['Preto Liszt', 1994, 1996, '93210565']],
  bege: [
    ['Dourado Cobre', 1984], ['Bege Champagne', 1985], ['Marrom Mirage', 1985], ['Marrom Barroca', 1986],
    ['Marrom Claro Metálico', 1989], ['Marrom Torá', 1991], ['Bege Saara', 1994, 1994, '93210602'],
    ['Bege Schubert', 1995, 1996, '93210574'], ['Bege El Greco', 1996, 1996, '93235442'],
  ],
};

function availableMonzaPaints(color) {
  return color ? (monzaPaints[color] ?? []) : Object.values(monzaPaints).flat();
}

function monzaPaintLabel([name, start, end = start, code, years]) {
  const date = years ? years.join(' e ') : start === end ? start : `${start}–${end}`;
  return `${name} · ${date}${code ? ` · GM ${code}` : ''}`;
}

function updateMonzaPaintOptions(color) {
  const options = availableMonzaPaints(color).map(paint => {
    const option = document.createElement('option');
    option.value = paint[0];
    option.textContent = monzaPaintLabel(paint);
    return option;
  });
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Não identifiquei';
  monzaPaintField.replaceChildren(placeholder, ...options);
}

function updateMonzaPalette(color, paint, years) {
  monzaColorGuide.hidden = !color && !paint;
  monzaColorGuide.dataset.color = color;
  const items = paint ? [paint] : availableMonzaPaints(color);
  const compatible = items.filter(([, start, end = start, , recorded]) =>
    years.some(year => recorded ? recorded.includes(year) : year >= start && year <= end));
  const display = compatible.length ? compatible : items;
  monzaPaintStatus.textContent = !items.length
    ? 'Sem amostras nesta família. Use as demais pistas para estimar o ano.'
    : !compatible.length
      ? 'Nenhuma amostra cadastrada coincide com as pistas selecionadas. A paleta cobre só parte das cores de fábrica.'
      : 'A cor vista orienta a busca por tintas. A faixa de anos só muda ao identificar uma tinta específica.';
  monzaPaintList.replaceChildren(...display.map(item => {
    const entry = document.createElement('li');
    entry.textContent = monzaPaintLabel(item);
    return entry;
  }));
}

function showMonzaResult(title, value, detail, state = '') {
  monzaClueResult.dataset.state = state;
  monzaResultTitle.textContent = title;
  monzaResultValue.textContent = value;
  monzaResultValue.hidden = !value;
  monzaResultDetail.textContent = detail;
}

function updateMonzaClues() {
  const paint = availableMonzaPaints(monzaColorField.value).find(item => item[0] === monzaPaintField.value);
  const ranges = monzaClueFields
    .filter(field => field.value)
    .map(field => field.value.split('-').map(Number));

  const years = Array.from({ length: 15 }, (_, index) => 1982 + index).filter(year => {
    if (!ranges.every(([start, end]) => year >= start && year <= end)) return false;
    if (!paint) return true;
    const [, start, end = start, , recorded] = paint;
    return recorded ? recorded.includes(year) : year >= start && year <= end;
  });
  updateMonzaPalette(monzaColorField.value, paint, years);

  if (!ranges.length && !paint) {
    showMonzaResult('Ano-modelo provável', '', monzaColorField.value
      ? 'A cor abre hipóteses. Compare a frente nas fotos abaixo para reduzir a busca.'
      : monzaCluePrompt);
    return;
  }

  if (!years.length) {
    showMonzaResult('Pistas em conflito', '', 'Confira se a lanterna, o emblema ou a pintura correspondem à configuração original.', 'conflict');
    return;
  }

  const first = years[0];
  const last = years.at(-1);
  const yearLabel = years.length === last - first + 1 ? `${first}–${last}` : years.join(', ');
  if (years.length === 1) {
    showMonzaResult('Ano-modelo sugerido', String(first), 'Confirme no campo ano-modelo do documento.');
    return;
  }
  const next = monzaClueForm.elements.emblema.value
    ? 'Confira a traseira e o ano-modelo no documento.'
    : 'Se conseguir ver o emblema da versão, use-o para reduzir a faixa.';
  showMonzaResult('Anos-modelo compatíveis', yearLabel, next);
}

monzaClueForm.addEventListener('change', event => {
  if (event.target === monzaColorField) updateMonzaPaintOptions(monzaColorField.value);
  updateMonzaClues();
});

monzaClueForm.addEventListener('reset', () => {
  showMonzaResult('Ano-modelo provável', '', monzaCluePrompt);
  monzaColorGuide.hidden = true;
  updateMonzaPaintOptions('');
});

for (const example of document.querySelectorAll('[data-monza-phase]')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'monza-example-button';
  button.textContent = example.dataset.monzaClue === 'lanternas' ? 'Usar esta traseira' : 'Usar esta frente';
  button.addEventListener('click', () => {
    monzaClueForm.elements[example.dataset.monzaClue].value = example.dataset.monzaPhase;
    updateMonzaClues();
    monzaClueResult.focus();
  });
  example.append(button);
}

updateMonzaPaintOptions('');
monzaClueForm.hidden = false;
