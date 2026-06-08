// One-off screenshot capture for the README. Run: npx electron .claude/capture.js
const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'docs', 'screenshot.png');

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
  mk({date:'2026-06-05',ticker:'AAPL',score:6,entryTime:'09:40',move:3,signals:S(1,1,1,1,1,1),regime:'Trending Up',review:{reviewedAt:'x',planFollowed:'Yes',mistakes:[],tags:[]}});
  mk({date:'2026-06-05',ticker:'NVDA',score:6,entryTime:'09:50',move:2,signals:S(1,1,1,1,1,1),regime:'Trending Up',review:{reviewedAt:'x',planFollowed:'Yes',mistakes:[],tags:[]}});
  mk({date:'2026-06-05',ticker:'TSLA',score:5,entryTime:'10:30',move:-1,signals:S(1,1,1,0,1,1),regime:'Choppy',review:{reviewedAt:'x',planFollowed:'No',mistakes:['Chased entry'],tags:[]}});
  mk({date:'2026-06-04',ticker:'AMD',score:4,entryTime:'11:20',move:-1,signals:S(1,0,1,0,1,1),regime:'Choppy'});
  mk({date:'2026-06-04',ticker:'META',score:5,entryTime:'10:10',move:2,signals:S(1,1,0,1,1,1),regime:'Trending Up',review:{reviewedAt:'x',planFollowed:'Yes',mistakes:[],tags:[]}});
  mk({date:'2026-06-04',ticker:'SPY',score:6,entryTime:'09:45',move:1,signals:S(1,1,1,1,1,1),regime:'Trending Up'});
  return true;
})()`;

const NAV = `(async () => {
  const sleep = (ms) => new Promise(r=>setTimeout(r,ms));
  const click = (pred) => { const el=[...document.querySelectorAll('button')].find(e=>pred(e.textContent.trim())&&e.offsetParent!==null); if(el){el.click();return true;} return false; };
  click(t=>t==='⚡ Day Trade'); await sleep(300);
  click(t=>t==='Dashboard'); await sleep(500);
  window.scrollTo(0,0);
  return true;
})()`;

function waitLoad(win) {
  return new Promise(res => win.webContents.once('did-finish-load', () => setTimeout(res, 400)));
}

app.whenReady().then(async () => {
  fs.mkdirSync(path.join(ROOT, 'docs'), { recursive: true });
  const win = new BrowserWindow({ show: false, width: 1320, height: 1480, webPreferences: { offscreen: false } });
  const load1 = waitLoad(win);
  win.loadFile(path.join(ROOT, 'index.html'));
  await load1;
  await win.webContents.executeJavaScript(SEED);
  const load2 = waitLoad(win);
  win.reload();
  await load2;
  await win.webContents.executeJavaScript(NAV);
  await new Promise(r => setTimeout(r, 600));
  const img = await win.webContents.capturePage();
  fs.writeFileSync(OUT, img.toPNG());
  console.log('Saved', OUT, fs.statSync(OUT).size, 'bytes');
  app.quit();
});
