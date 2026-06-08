// Screenshot capture for README / App Store. Run: npx electron .claude/capture.js
// Produces 2560x1600 PNGs (1280x800 content @ 2x device scale) in docs/screenshots/.
const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..');
const OUTDIR = path.join(ROOT, 'docs', 'screenshots');

// Force 2x rendering so a 1280x800 window captures at 2560x1600 (App Store Mac spec).
app.commandLine.appendSwitch('force-device-scale-factor', '2');

const SEED = `(() => {
  Object.keys(localStorage).filter(k=>k.startsWith('dt:trade:')).forEach(k=>localStorage.removeItem(k));
  const mk = (o) => {
    const id = 'demo-'+Math.random().toString(36).slice(2,8);
    const t = { id, date:o.date, ticker:o.ticker, direction:'Long', instrument:'Stock',
      strategy:o.strat||'Momentum', score:o.score, override:!!o.override,
      entry:100, actualEntry:100, stop:99, target:103, shares:100,
      entryTime:o.entryTime, exitTime:o.exitTime||o.entryTime,
      signals:o.signals, contextSnapshot:{regime:o.regime},
      fills:[{shares:100, price:100+o.move, time:o.exitTime||o.entryTime, reason:o.move>=0?'Target Hit':'Stop Hit', fees:0}],
      review:o.review||null };
    localStorage.setItem('dt:trade:'+id, JSON.stringify(t));
  };
  const S=(a,b,c,d,e,f)=>({vpa:a,vwap:b,rvol:c,catalyst:d,market:e,level:f});
  mk({date:'2026-06-05',ticker:'AAPL',score:6,entryTime:'09:40',move:3,signals:S(1,1,1,1,1,1),regime:'Trending Up',review:{reviewedAt:'x',planFollowed:'Yes',execGrade:'A',mistakes:[],tags:['first 30 min']}});
  mk({date:'2026-06-05',ticker:'NVDA',score:6,entryTime:'09:50',move:2,signals:S(1,1,1,1,1,1),regime:'Trending Up',review:{reviewedAt:'x',planFollowed:'Yes',execGrade:'B',mistakes:[],tags:[]}});
  mk({date:'2026-06-05',ticker:'TSLA',score:5,entryTime:'10:30',move:-1,signals:S(1,1,1,0,1,1),regime:'Choppy',review:{reviewedAt:'x',planFollowed:'No',execGrade:'D',mistakes:['Chased entry'],tags:[]}});
  mk({date:'2026-06-04',ticker:'AMD',score:4,entryTime:'11:20',move:-1,signals:S(1,0,1,0,1,1),regime:'Choppy'});
  mk({date:'2026-06-04',ticker:'META',score:5,entryTime:'10:10',move:2,signals:S(1,1,0,1,1,1),regime:'Trending Up',review:{reviewedAt:'x',planFollowed:'Yes',execGrade:'A',mistakes:[],tags:[]}});
  mk({date:'2026-06-04',ticker:'SPY',score:6,entryTime:'09:45',move:1,signals:S(1,1,1,1,1,1),regime:'Trending Up'});
  return true;
})()`;

const sleep = (ms) => new Promise(r => setTimeout(r, ms));
function waitLoad(win) { return new Promise(res => win.webContents.once('did-finish-load', () => setTimeout(res, 500))); }
async function shot(win, name) {
  await sleep(500);
  const img = await win.webContents.capturePage();
  fs.writeFileSync(path.join(OUTDIR, name), img.toPNG());
  const { width, height } = img.getSize();
  console.log('saved', name, width + 'x' + height);
}

// Helpers injected into the page
const HELPERS = `
  window.__click = (pred) => { const el=[...document.querySelectorAll('button')].find(e=>pred(e.textContent.trim())&&e.offsetParent!==null); if(el){el.click();return true;} return false; };
  window.__setInput = (labelIncludes, value) => {
    const lab=[...document.querySelectorAll('label')].find(l=>l.textContent.trim().toLowerCase().includes(labelIncludes.toLowerCase()));
    const input=lab && lab.parentElement.querySelector('input');
    if(!input) return false;
    const setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
    setter.call(input,value); input.dispatchEvent(new Event('input',{bubbles:true})); return true;
  };
  true;
`;

app.whenReady().then(async () => {
  fs.mkdirSync(OUTDIR, { recursive: true });
  const win = new BrowserWindow({ show: false, width: 1280, height: 800, useContentSize: true, frame: false });

  // First load → seed → reload
  let load = waitLoad(win);
  win.loadFile(path.join(ROOT, 'index.html'));
  await load;
  await win.webContents.executeJavaScript(SEED);
  load = waitLoad(win);
  win.reload();
  await load;
  await win.webContents.executeJavaScript(HELPERS);

  // Into Day Trade
  await win.webContents.executeJavaScript(`__click(t=>t==='⚡ Day Trade')`); await sleep(400);

  // 1) Dashboard
  await win.webContents.executeJavaScript(`__click(t=>t==='Dashboard'); true`); await sleep(400);
  await win.webContents.executeJavaScript(`window.scrollTo(0,0)`);
  await shot(win, 'dashboard.png');

  // 2) Calculator at a GO verdict
  await win.webContents.executeJavaScript(`__click(t=>t==='Calculator'); true`); await sleep(400);
  await win.webContents.executeJavaScript(`
    __setInput('ticker','NVDA');
    __setInput('entry price','100');
    __setInput('stop price','99');
    __setInput('target price','103');
    __setInput('atr (','0.8');
    ['VPA Confirmed','Price vs. VWAP','RVOL','Catalyst Present','Broad Market Aligned','Clean Technical Level']
      .forEach(s => __click(t=>t.includes(s)));
    true;
  `);
  await sleep(500);
  // Scroll so the Verdict (GO) sits in view
  await win.webContents.executeJavaScript(`
    const v=[...document.querySelectorAll('*')].find(e=>e.textContent.trim()==='✓ GO');
    if(v) v.scrollIntoView({block:'end'}); else window.scrollTo(0, document.body.scrollHeight);
    true;
  `);
  await shot(win, 'calculator.png');

  // 3) Review modal (open from History)
  await win.webContents.executeJavaScript(`__click(t=>t.startsWith('History')); true`); await sleep(500);
  await win.webContents.executeJavaScript(`__click(t=>t.includes('REVIEW')); true`); await sleep(500);
  await shot(win, 'review.png');

  console.log('done');
  app.quit();
});
