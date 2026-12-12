import {stories,needsIntro} from '../core/life.mjs';
import {seasonGenerators} from '../core/season-one.mjs';

const families = {
 coffee:{name:'Café', code:'C'}, cleaning:{name:'Limpeza', code:'L'},
 beauty:{name:'Beleza', code:'B'}, fashion:{name:'Moda', code:'M'}
};

export const familyName = family => families[family]?.name ?? stories[family]?.label ?? seasonGenerators[family].familyName;
export const familyCode = family => families[family]?.code ?? stories[family]?.code ?? seasonGenerators[family].abbreviation;

function contents(value, index, zone, rules, visual, intro) {
 let label = (zone === 'board' ? 'Célula ' : 'Bolsa ') + (index + 1) + ': ';
 if (!value) return {className:'empty', label:label + 'vazia', children:[]};
 if (value.kind === 'locked') return {className:'locked', label:label + 'reservada', children:['×']};
 if (value.kind === 'generator') {
  const generator = rules.generators[value.family];
  if(intro)return {className:'generator has-scene',label:label+generator.name+', ver cena sem gastar energia',children:[visual(generator)]};
  return {className:'generator', label:label + generator.name + ', gerar', children:[visual(generator)]};
 }
 const def = rules.def(value);
 const badge = document.createElement('small');
 badge.textContent = familyCode(value.family) + ' · ' + value.level;
 return {className:'draggable-item', label:label + def.name + ', nível ' + value.level, children:[visual(def), badge]};
}

export function createBoardView(zone, size, rules, visual, choose) {
 const name = zone.id;
 const keys = Array(size);
 const buttons = Array.from({length:size}, (_, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.tabIndex = index === 0 ? 0 : -1;
  button.dataset.idx = index;
  button.onclick = () => choose(index);
  return button;
 });
 zone.append(...buttons);

 let tabStop = buttons[0];
 zone.addEventListener('focusin', event => {
  if (!buttons.includes(event.target) || event.target === tabStop) return;
  tabStop.tabIndex = -1;
  tabStop = event.target;
  tabStop.tabIndex = 0;
 });
 zone.addEventListener('keydown', event => {
  const index = buttons.indexOf(event.target);
  if (index === -1) return;
  const columns = name === 'board' ? rules.columns : getComputedStyle(zone).gridTemplateColumns.split(' ').length;
  const first = index - index % columns;
  const last = Math.min(first + columns - 1, size - 1);
  const next = {
   ArrowLeft:Math.max(first, index - 1), ArrowRight:Math.min(last, index + 1),
   ArrowUp:index - columns, ArrowDown:index + columns, Home:first, End:last
  }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  buttons[next]?.focus();
 });

 let selectedIndex = -1;
 function mark(index, pressed) {
  if (index === -1) return;
  const button = buttons[index];
  button.classList.toggle('selected', pressed);
  button.setAttribute('aria-pressed', String(pressed));
 }

 function select(selected) {
  const next = selected?.zone === name ? selected.i : -1;
  if (next === selectedIndex) return;
  mark(selectedIndex, false);
  mark(next, true);
  selectedIndex = next;
 }

 return {
  select,
  render(values, selected, blocked, state) {
   select(selected);
   for (const [index, button] of buttons.entries()) {
    const value = values[index];
    const intro = value?.kind==='generator' && state && needsIntro(state,value.family);
    const key = value ? [value.kind, value.id, value.family, value.level, intro].join('/') : '';
    if (keys[index] !== key) {
     const data = contents(value, index, name, rules, visual, intro);
     button.className = 'cell ' + data.className + (index === selectedIndex ? ' selected' : '');
     button.replaceChildren(...data.children);
     button.setAttribute('aria-label', data.label);
     if (value?.kind === 'item') button.setAttribute('aria-pressed',String(index === selectedIndex));
     else button.removeAttribute('aria-pressed');
     button.title = data.label;
     keys[index] = key;
    }
    if (button.disabled !== blocked) button.disabled = blocked;
   }
  }
 };
}
