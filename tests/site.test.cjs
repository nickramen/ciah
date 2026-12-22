const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');
const source = readFileSync(resolve(__dirname, '../assets/js/site.js'), 'utf8');

function makeClassList() {
  const set = new Set();
  return {
    add: (...args) => args.forEach(x => set.add(x)),
    remove: (...args) => args.forEach(x => set.delete(x)),
    contains: x => set.has(x),
    toggle(x, force) { if (force === true || (force === undefined && !set.has(x))) { set.add(x); return true; } set.delete(x); return false; }
  };
}
function mockSummary() {
  return { handlers:{}, addEventListener(name, cb) { this.handlers[name] = cb; }, click() { this.handlers.click({preventDefault(){}}); } };
}
function mockDetails(open) {
  const summary = mockSummary(), body = {inert:!open};
  return {
    open, classList:makeClassList(), summary, body, lastAnimation:null,
    querySelector(s){ return s.includes('summary') ? summary : body; },
    getBoundingClientRect(){return {height:this.open?180:60};},
    animate(keyframes, options){const a={keyframes,options,cancelled:false,cancel(){this.cancelled=true;},finish(){this.onfinish?.();}};this.lastAnimation=a;return a;}
  };
}
function setup({reduced=false, now=0}={}) {
  const a=mockDetails(true), b=mockDetails(false), group={querySelectorAll:()=>[a,b]};
  const label={textContent:'Pausar'}, icon={textContent:'Ⅱ'};
  const button={hidden:true,attrs:{},handlers:{},setAttribute(k,v){this.attrs[k]=v;},querySelector(s){return s.includes('label')?label:icon;},addEventListener(s,fn){this.handlers[s]=fn;}};
  const ticker={classList:makeClassList(),querySelector:()=>button};
  const status={textContent:''}, fields=Object.fromEntries(['days','hours','minutes','seconds'].map(k=>[k,{textContent:''}]));
  const timestamp=Date.parse('2027-01-15T18:00:00-06:00');
  const timer={dataset:{countdown:'2027-01-15T18:00:00-06:00'},parentElement:{querySelector:()=>status},querySelector(s){return fields[s.slice(16,-1)];}};
  let callback=null, cleared=false;
  const clock={now:timestamp-now};
  class TestDate extends Date { static now(){return clock.now;} }
  const context=vm.createContext({
    window:{matchMedia:()=>({matches:reduced})},
    document:{querySelectorAll(s){if(s==='[data-exclusive]')return [group];if(s==='[data-ticker]')return [ticker];if(s==='[data-countdown]')return [timer];return [];},addEventListener(){}},
    getComputedStyle:()=>({getPropertyValue:()=> '340ms'}),
    Date:TestDate,
    setInterval(fn){callback=fn;return 1;},clearInterval(){cleared=true;}
  });
  vm.runInContext(source, context);
  return {a,b,ticker,button,label,icon,status,fields,timestamp,clock,tick(){callback?.();},cleared:()=>cleared};
}
test('History / FAQ open and close exclusively with a height animation',()=>{
  const {a,b}=setup();
  b.summary.click();
  assert.equal(a.lastAnimation.options.duration,340);
  assert.equal(a.lastAnimation.keyframes[0].height,'180px');
  assert.equal(a.lastAnimation.keyframes[1].height,'60px');
  assert.equal(b.lastAnimation.keyframes[0].height,'60px');
  assert.equal(b.lastAnimation.keyframes[1].height,'180px');
  a.lastAnimation.finish();b.lastAnimation.finish();
  assert.equal(a.open,false);assert.equal(b.open,true);
  assert.equal(a.body.inert,true);assert.equal(b.body.inert,false);
});
test('Rapid clicks cancel the previous disclosure animation',()=>{
  const {a,b}=setup();
  b.summary.click();const prev=b.lastAnimation;
  b.summary.click();
  assert.equal(prev.cancelled,true);
  b.lastAnimation.finish();assert.equal(b.open,false);
});
test('Reduced-motion mode switches accordion immediately',()=>{
  const {a,b}=setup({reduced:true});
  b.summary.click();
  assert.equal(a.open,false);assert.equal(b.open,true);
  assert.equal(b.lastAnimation,null);
});
test('Ticker pause and resume update state and accessible name',()=>{
  const {ticker,button,label}=setup();
  assert.equal(button.hidden,false);
  assert.equal(ticker.classList.contains('is-running'),true);
  button.handlers.click();
  assert.equal(button.attrs['aria-pressed'],'true');assert.equal(label.textContent,'Reanudar');
  button.handlers.click();
  assert.equal(button.attrs['aria-pressed'],'false');assert.equal(label.textContent,'Pausar');
});
test('Countdown computes remaining days, hours, minutes and seconds',()=>{
  const {fields}=setup({now:(2*86400+3*3600+4*60+5)*1000});
  assert.deepEqual(Object.values(fields).map(x=>x.textContent),['02','03','04','05']);
});
test('Countdown stops at zero and does not become negative',()=>{
  const s=setup({now:5000});
  s.clock.now=s.timestamp+1000;s.tick();
  assert.deepEqual(Object.values(s.fields).map(x=>x.textContent),['00','00','00','00']);
  assert.equal(s.cleared(),true);assert.match(s.status.textContent,/finalizado/);
});
