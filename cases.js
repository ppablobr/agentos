const tabs = [...document.querySelectorAll('#casos [role="tab"]')];
const minimum = find('#minimum');
const intent = find('#intent');
let selectedCase = 'estoque';
let complaintIndex = 1;
let setupComplaint = 0;

function turnPage(panel, direction = 1) {
  if (reducedMotion.matches) return;
  const sheet = panel.querySelector('.sheet');
  sheet.getAnimations().forEach(animation => animation.cancel());
  sheet.animate([
    { transform: 'perspective(900px) translateX(' + direction * 18 + '%) rotateY(' + direction * 35 + 'deg) rotate(8deg)', opacity: 0 },
    { transform: 'perspective(900px) translateX(-2%) rotateY(-3deg) rotate(-3deg)', opacity: 1, offset: .72 },
    { transform: 'perspective(900px) translateX(0) rotateY(0deg) rotate(-2deg)' }
  ], { duration: 580, easing: 'cubic-bezier(.22,.7,.25,1)' });
  reveal(sheet.querySelector('strong'), 310);
}

function activateCase(tab, direction) {
  const previous = tabs.indexOf(find('#casos [aria-selected=true]'));
  if (tabs[previous] === tab) return;
  selectedCase = tab.getAttribute('aria-controls');
  for (const option of tabs) {
    option.tabIndex = option === tab ? 0 : -1;
    option.setAttribute('aria-selected', option === tab);
    document.getElementById(option.getAttribute('aria-controls')).hidden = option !== tab;
  }
  const panel = document.getElementById(selectedCase);
  reveal(panel.querySelector('.task'));
  turnPage(panel, direction ?? Math.sign(tabs.indexOf(tab) - previous));
}

tabs.forEach((tab, index) => {
  tab.onclick = () => activateCase(tab);
  tab.onkeydown = event => {
    const destinations = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    const target = tabs[(destinations[event.key] + tabs.length) % tabs.length];
    target.focus();
    activateCase(target);
  };
});

// Swipe the document to change cases without blocking vertical scroll or the stock slider.
for (const sheet of document.querySelectorAll('.sheet')) {
  let start;
  sheet.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    start = { x: event.clientX, y: event.clientY };
    sheet.setPointerCapture(event.pointerId);
  };
  sheet.onpointercancel = () => { start = null; };
  sheet.onpointerup = event => {
    if (!event.isPrimary || !start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = null;
    if (Math.abs(dx) < 42 || Math.abs(dy) > Math.abs(dx)) return;
    const index = tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
    const direction = dx < 0 ? 1 : -1;
    activateCase(tabs[(index + direction + tabs.length) % tabs.length], direction);
  };
}

const format = (text, values) => text.replace(/{(\w+)}/g, (_, key) => values[key]);
const units = count => count + ' ' + (count === 1 ? labels.one : labels.many);
function updateStock() {
  const level = minimum.valueAsNumber;
  find('#quantity').textContent = units(level);
  minimum.setAttribute('aria-valuetext', units(level));
  find('.track').style.setProperty('--level', level / minimum.max);
  let total = 0;
  for (const row of find('#estoque tbody').rows) {
    const amount = Math.max(0, level - Number(row.cells[1].textContent));
    const cell = row.cells[2];
    if (Number(cell.textContent) !== amount) {
      cell.textContent = amount;
      if (!reducedMotion.matches) {
        cell.getAnimations().forEach(animation => animation.cancel());
        cell.animate([{ transform: 'translateY(-4px)' }, { transform: 'translateY(0)' }], {duration: 180});
      }
    }
    row.classList.toggle('enough', amount === 0);
    total += amount;
  }
  find('#total').textContent = total ? labels.buy + ' ' + units(total) : labels.enough;
}

function updateMinutes() {
  const owner = find('[name="owner"]:checked').value || labels.unassigned;
  find('#owner').textContent = owner;
  find('#pending').textContent = owner === labels.unassigned ? labels.unassignedHint : format(labels.assigned, {owner});
}

function updateComplaint(index) {
  complaintIndex = (index + complaints.length) % complaints.length;
  const entry = complaints[complaintIndex];
  find('#complaint').textContent = format(labels.message, entry);
  find('#position').textContent = format(labels.position, {index: complaintIndex + 1, count: complaints.length});
  find('#request').textContent = labels.order + ' ' + entry.order;
  find('#rule').textContent = entry.rule;
  find('#decision').textContent = entry.decision;
}

function updateSetup() {
  const owner = find('#owner').textContent;
  const messages = {
    estoque: [format(labels.stockPrompt, {units: units(minimum.valueAsNumber)}), labels.stockHint],
    reuniao: [
      labels.minutes + ' ' + (owner === labels.unassigned ? labels.pending : format(labels.testing, {owner})),
      labels.minutesHint
    ],
    atendimento: [
      labels.support,
      format(labels.supportHint, {index: setupComplaint + 1, order: complaints[setupComplaint].order})
    ],
    perfil: [labels.profile, labels.profileHint],
    processo: [labels.process, labels.processHint]
  };
  const [prompt, hint] = messages[intent.value];
  if (find('#setup').textContent !== prompt) {
    find('[data-copy="setup"] use').setAttribute('href', '#copy');
    find('#setup').textContent = prompt;
    reveal(find('.command'));
  }
  find('#hint').textContent = hint;
}

minimum.oninput = () => {
  updateStock();
  if (intent.value === 'estoque') updateSetup();
};
find('#reuniao fieldset').onchange = () => {
  updateMinutes();
  reveal(find('#owner'));
  reveal(find('#pending'), 100);
  if (intent.value === 'reuniao') updateSetup();
};
find('.paging').querySelectorAll('button').forEach((button, i) => {
  button.onclick = () => {
    const direction = i ? 1 : -1;
    updateComplaint(complaintIndex + direction);
    reveal(find('#complaint'));
    turnPage(find('#atendimento'), direction);
  };
});
find('#try-case').onclick = () => {
  intent.value = selectedCase;
  setupComplaint = complaintIndex;
  updateSetup();
};
find('#try-marina').onclick = () => {
  intent.value = 'atendimento';
  setupComplaint = 0;
  updateSetup();
};
intent.onchange = updateSetup;
window.addEventListener('pageshow', () => {
  updateStock();
  updateMinutes();
  updateSetup();
});
updateComplaint(complaintIndex);

find('.workbench').addEventListener('arrival', () => turnPage(document.getElementById(selectedCase)));
