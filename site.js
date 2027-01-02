const specialists = [
  {
    name: 'Estratégico', icon: 'compass', hue: 0,
    prompt: 'Vale a pena abrir uma loja em outra cidade?',
    title: 'Teste a demanda antes de alugar',
    steps: [
      'Mapeie os pedidos que já vêm da cidade.',
      'Teste entregas locais e calcule a margem por pedido.',
      'Divida os custos fixos pela margem média. O volume de pedidos cobre esse mínimo?'
    ]
  },
  {
    name: 'Pesquisa', icon: 'search', hue: -68,
    prompt: 'Recebi três propostas de frete. O que devo comparar além do preço?',
    title: 'Compare as mesmas rotas e volumes',
    steps: [
      'Custo total por entrega, incluindo seguro, pedágio e reentrega.',
      'Prazo prometido e percentual de entregas no prazo em cada região.',
      'Cobertura em caso de avaria e tempo para resolver ocorrências.'
    ]
  },
  {
    name: 'Operacional', icon: 'list', hue: -145,
    prompt: 'Preciso de um checklist curto para a conferência de carga.',
    title: 'Antes de liberar a descarga',
    steps: [
      'Confira a placa e o motorista com o agendamento.',
      'Compare fornecedor, itens e quantidades da nota fiscal com o pedido.',
      'Registre divergências e avise o responsável pelo recebimento.'
    ]
  },
  {
    name: 'Projetos', icon: 'chart', hue: -205,
    prompt: 'Monte um cronograma de 60 dias para trocar o fornecedor de embalagens.',
    title: 'Plano de transição em três etapas',
    steps: [
      'Dias 1 a 15. Compras confirma volumes, preços e prazos com os candidatos.',
      'Dias 16 a 35. Qualidade testa as amostras no transporte e aprova um lote piloto.',
      'Dias 36 a 60. Operações acompanha as primeiras entregas antes de encerrar o contrato anterior.'
    ]
  },
  {
    name: 'Tático', icon: 'layers', hue: -255,
    prompt: 'Temos um mês para reduzir atrasos nos pedidos. Por onde começar?',
    title: 'Plano para as próximas quatro semanas',
    steps: [
      'Semana 1. Separe os atrasos por etapa e identifique o maior gargalo.',
      'Semanas 2 e 3. Teste uma mudança nessa etapa em um único turno.',
      'Semana 4. Compare o percentual de pedidos no prazo e decida se vale ampliar o teste.'
    ]
  },
  {
    name: 'Produto', icon: 'box', hue: 34,
    prompt: 'Como saber se a nova busca da loja está funcionando melhor?',
    title: 'Acompanhe o caminho da busca à compra',
    steps: [
      'Compare a proporção de buscas que levam a uma compra antes e depois da mudança.',
      'Veja quantas consultas voltam sem resultado ou exigem uma nova tentativa.',
      'Analise celular e computador separadamente para identificar dificuldades em cada um.'
    ]
  },
  {
    name: 'Design', icon: 'pen', hue: -34,
    prompt: 'Quero entender por que as pessoas abandonam o cadastro. Como conduzir um teste?',
    title: 'Roteiro para observar o primeiro acesso',
    steps: [
      'Peça à pessoa que crie uma conta de teste com dados fictícios.',
      'Observe onde ela hesita, volta ou tenta tocar em algo. Evite dar pistas.',
      'Pergunte o que ela esperava que acontecesse no trecho mais difícil.'
    ]
  },
  {
    name: 'Requisitos', icon: 'note', hue: -100,
    prompt: 'Vamos criar uma tela de aprovação de despesas. O que preciso perguntar à equipe?',
    title: 'Perguntas para definir as regras de aprovação',
    steps: [
      'Quem aprova cada faixa de valor e quem assume nas ausências?',
      'Quais comprovantes são obrigatórios para cada tipo de despesa?',
      'O que acontece quando a despesa é recusada ou precisa de correção?'
    ]
  }
];

const find = selector => document.querySelector(selector);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const choices = find('.choices');
const scene = find('.scene');
let current = 0;

function reveal(element, delay = 0) {
  if (reducedMotion.matches) return;
  element.getAnimations().forEach(animation => animation.cancel());
  element.animate([
    { opacity: 0, transform: 'translateY(12px)' },
    { opacity: 1, transform: 'translateY(0)' }
  ], { duration: 360, delay, fill: 'backwards', easing: 'ease-out' });
}

const hero = find('.hero');
const intro = find('.intro');
const simulation = find('.case');

function showStep(step) {
  hero.dataset.state = step;
  intro.hidden = step !== 'inicio';
  simulation.hidden = !intro.hidden;
  find('.inspect').hidden = intro.hidden;
  find('.stamp').hidden = step !== 'aprovado';
  for (const panel of simulation.querySelectorAll(':scope > div[id]')) {
    panel.hidden = panel.id !== step;
  }
  const panel = intro.hidden ? document.getElementById(step) : intro;
  const focus = panel.querySelector('h2, .play');
  focus.focus({ preventScroll: true });
  if (intro.hidden) {
    reveal(panel.querySelector('h2'));
    reveal(panel.querySelector('p, blockquote'), 80);
    reveal(panel.querySelector('.calls, .primary'), 145);
  }
  if (hero.getBoundingClientRect().top < 0) hero.scrollIntoView();
}

hero.querySelectorAll('[data-step]').forEach(button => {
  button.addEventListener('click', () => showStep(button.dataset.step));
});
hero.addEventListener('keydown', event => {
  if (event.key === 'Escape' && intro.hidden) showStep('inicio');
});

function selectSpecialist(index) {
  current = (index + specialists.length) % specialists.length;
  const agent = specialists[current];
  const root = document.documentElement;
  root.style.setProperty('--accent', 'var(--agent-' + agent.icon + ')');
  root.style.setProperty('--hue', agent.hue + 'deg');
  Array.from(choices.children).forEach((button, i) => {
    button.setAttribute('aria-pressed', i === current);
  });
  for (const label of [find('.selected'), find('.answer h3')]) {
    label.querySelector('span').textContent = agent.name;
    label.querySelector('use').setAttribute('href', '#' + agent.icon);
  }
  find('[data-copy="prompt"] use').setAttribute('href', '#copy');
  find('#prompt').textContent = agent.prompt;
  find('.answer strong').textContent = agent.title;
  const items = agent.steps.map(step => {
    const item = document.createElement('li');
    item.textContent = step;
    return item;
  });
  find('.answer ul').replaceChildren(...items);
  reveal(find('.selected'));
  reveal(find('.question'));
  reveal(find('.answer'), 140);
  items.forEach((item, i) => reveal(item, 240 + i * 100));
  scene.dispatchEvent(new Event('specialistchange'));
}

specialists.forEach((agent, index) => {
  const button = document.createElement('button');
  const icon = find('.selected svg').cloneNode(true);
  icon.setAttribute('aria-hidden', 'true');
  icon.querySelector('use').setAttribute('href', '#' + agent.icon);
  button.append(icon, agent.name);
  button.addEventListener('click', () => selectSpecialist(index));
  choices.append(button);
});
selectSpecialist(0);
find('.prev').onclick = () => selectSpecialist(current - 1);
find('.next').onclick = () => selectSpecialist(current + 1);
find('.picker').addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') selectSpecialist(current - 1);
  if (event.key === 'ArrowRight') selectSpecialist(current + 1);
});

let swipeStart;
let dragged = false;
scene.onpointerdown = event => {
  if (!event.isPrimary || event.button !== 0) return;
  dragged = false;
  swipeStart = { x: event.clientX, y: event.clientY };
  scene.setPointerCapture(event.pointerId);
};
scene.onpointerup = event => {
  if (!event.isPrimary || !swipeStart) return;
  const dx = event.clientX - swipeStart.x;
  const dy = event.clientY - swipeStart.y;
  swipeStart = undefined;
  dragged = Math.hypot(dx, dy) > 10;
  if (Math.abs(dx) > 24 && Math.abs(dx) > Math.abs(dy)) {
    selectSpecialist(current + (dx > 0 ? -1 : 1));
  }
};
scene.onpointercancel = () => { swipeStart = undefined; };
scene.onclick = event => {
  if (!dragged || event.detail === 0) selectSpecialist(current + 1);
};

const app = find('#app');
const instruction = find('#instruction');
function showInstruction() {
  const text = app.selectedOptions[0].dataset.instruction;
  if (text === instruction.textContent) return;
  instruction.textContent = text;
  reveal(instruction);
}
app.addEventListener('input', showInstruction);
app.addEventListener('change', showInstruction);
window.addEventListener('pageshow', showInstruction);
showInstruction();

document.querySelectorAll('[data-app]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    app.value = link.dataset.app;
    showInstruction();
  });
});

let feedbackTimeout;
function notifyUser(message) {
  clearTimeout(feedbackTimeout);
  find('#feedback').textContent = message;
  feedbackTimeout = setTimeout(() => { find('#feedback').textContent = ''; }, 2800);
}

document.querySelectorAll('.copy').forEach(button => {
  let resetIcon;
  button.onclick = async () => {
    const source = document.getElementById(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(source.textContent);
      button.querySelector('use').setAttribute('href', '#check');
      notifyUser('Texto copiado');
      clearTimeout(resetIcon);
      resetIcon = setTimeout(() => button.querySelector('use').setAttribute('href', '#copy'), 1600);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      notifyUser('Texto selecionado. Use a opção Copiar.');
    }
  };
});

const toggle = find('.menu-toggle');
const menu = find('#menu');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', open);
  menu.classList.toggle('open', open);
  if (open) menu.querySelector('a').focus({ preventScroll: true });
}
toggle.onclick = () => setMenu(toggle.getAttribute('aria-expanded') !== 'true');
menu.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
function dismissMenu(event) {
  if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
}
document.addEventListener('pointerdown', dismissMenu);
document.addEventListener('focusin', dismissMenu);
matchMedia('(max-width: 800px)').addEventListener('change', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

// Slow, overlapping sine waves. Audio starts only after the visitor opts in.
const sound = find('.sound');
let audio;
function createAmbience() {
  const context = new AudioContext();
  const volume = context.createGain();
  volume.gain.value = 0;
  volume.connect(context.destination);
  for (const frequency of [146.83, 220, 293.66, 369.99, 440.5]) {
    const tone = context.createOscillator();
    tone.frequency.value = frequency;
    const gain = context.createGain();
    gain.gain.value = 0.5;
    const pulse = context.createOscillator();
    pulse.frequency.value = frequency / 3800;
    const depth = context.createGain();
    depth.gain.value = 0.45;
    pulse.connect(depth).connect(gain.gain);
    tone.connect(gain).connect(volume);
    pulse.start();
    tone.start();
  }
  volume.gain.setTargetAtTime(0.022, context.currentTime, 0.5);
  return context;
}
sound.onclick = async () => {
  try {
    if (!audio) audio = createAmbience();
    if (sound.getAttribute('aria-pressed') === 'true') await audio.suspend();
    else await audio.resume();
    sound.setAttribute('aria-pressed', audio.state === 'running');
    sound.title = audio.state === 'running' ? 'Desativar som' : 'Ativar som';
  } catch {
    notifyUser('O navegador bloqueou a reprodução do som.');
  }
};

// Pointer depth stays local to the desk. Touch and reduced motion use the still composition.
const desk = find('.desk');
hero.addEventListener('pointermove', event => {
  if (reducedMotion.matches || event.pointerType !== 'mouse') return;
  const bounds = hero.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - .5;
  const y = (event.clientY - bounds.top) / bounds.height - .5;
  desk.style.setProperty('--shift-x', x * 22 + 'px');
  desk.style.setProperty('--shift-y', y * 18 + 'px');
  desk.style.setProperty('--tilt', x * -18 + 'deg');
});
hero.addEventListener('pointerleave', () => {
  for (const name of ['--shift-x', '--shift-y', '--tilt']) desk.style.removeProperty(name);
});

// Animate each group once, only after it is visible. The HTML is visible without this enhancement.
if ('IntersectionObserver' in window) {
  const arrivals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      arrivals.unobserve(element);
      if (reducedMotion.matches || entry.boundingClientRect.top < 0) continue;
      if (element.matches('.workbench')) {
        element.dispatchEvent(new Event('arrival'));
      } else {
        const children = element.matches('.logos, .choices, .steps') ? [...element.children] : [element];
        children.forEach((child, i) => {
          child.animate([
            { opacity: .15, translate: '0 32px' },
            { opacity: 1, translate: '0 0' }
          ], { duration: 650, delay: 60 * i, easing: 'cubic-bezier(.18,.8,.25,1)', fill: 'backwards' });
        });
      }
    }
  }, { threshold: .12 });
  document.querySelectorAll('.section h2, .logos, .workbench, .choices, .steps, .faq details, .close')
    .forEach(section => arrivals.observe(section));
}
