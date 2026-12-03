'use strict';
const scenes = [
  {name:'家庭下午茶', icon:'🧁 🍪', tint:'#ffe9df', color:'#96352e', desc:'擺餐具、數點心，一起公平分享。', steps:[
    ['分配餐具','家裡有 4 個人。每人需要 1 個盤子、1 支叉子。',['👥 4 個人','🍽️ 每人 1 個盤子','🍴 每人 1 支叉子'],['盤子（個）','叉子（支）'],[4,4],'每人要一盤一叉。想一想，先數人還是先拿餐具？','如果只有 2 人，我先給第一人一盤一叉，再給第二人一盤一叉。共 2 盤、2 叉。','你是先看家裡有幾個人，還是先拿餐具？',['先看有幾個人','先拿餐具'],['3 人需要幾個盤子？',3]],
    ['確認點心數量','分開數一數，兩種點心各有多少？',['🧁 🧁 🧁\n🧁 🧁 🧁','🍪 🍪 🍪 🍪\n🍪 🍪 🍪 🍪'],['杯子蛋糕（個）','餅乾（片）'],[6,8],'可以先數蛋糕，再數餅乾。怎麼知道哪個已經數過了？','看這三個 🍪 🍪 🍪。我從左到右指著數：1、2、3。每個只數一次。','剛才數的時候，怎麼數才不會漏掉或重複？',['從左到右逐個數','分成兩排數'],['🍪 🍪 有幾片？',2]],
    ['平分點心','把點心公平分給 4 人。分不完的放回桌上。',['👥 4 個人','🧁 6 個蛋糕','🍪 8 片餅乾'],['每人蛋糕（個）','剩下蛋糕（個）','每人餅乾（片）'],[1,2,2],'每人先拿一個，輪一圈後數桌上的點心。還夠再分一圈嗎？','4 片餅乾分給 2 人，輪流各給 1 片。分完兩圈，每人有 2 片。','你是先分哪種點心？你怎麼讓每個人拿得一樣多？',['先分蛋糕，再輪流分餅乾','先分餅乾，再輪流分蛋糕'],['6 片餅乾分給 2 人，每人幾片？',3]]
  ]},
  {name:'學校營養午餐', icon:'🍱 🥣', tint:'#dbf5e6', color:'#17644c', desc:'點名用餐人數，再練習分餐和檢查。', steps:[
    ['確認用餐人數','全班 12 人，有 2 人請假。今天幾個人用餐？',['👥 全班 12 人','🏠 2 人請假'],['用餐人數'],[10],'請假的人不用餐。要從全班人數加上還是扣掉請假的人？','如果全班 6 人，有 1 人請假，我算 6 − 1 = 5，有 5 人用餐。','你是怎麼算出今天的用餐人數？',['全班人數減掉請假人數','從 12 倒數 2 人'],['全班 7 人，2 人請假，有幾人用餐？',5]],
    ['均分雞塊與菜湯','每人分得一樣多。分不完的留在桶裡。',['👥 10 人用餐','🍗 23 塊雞塊','🥣 31 勺菜湯'],['每人雞塊（塊）','桶內雞塊（塊）','每人菜湯（勺）','桶內菜湯（勺）'],[2,3,3,1],'每人先分一份。桶裡剩的夠再分給所有人嗎？','5 塊雞塊分給 2 人。每人分 2 塊，用掉 4 塊，剩下 1 塊留在桶裡。','你怎麼決定每人分多少？桶裡有剩的要怎麼處理？',['每輪每人一份，剩下留桶裡','試乘法找分量，剩下留桶裡'],['7 塊雞塊分給 2 人，桶裡剩幾塊？',1]],
    ['檢查分配','核對雞塊和菜湯的分配卡，選出正確的一張。',['👥 10 人用餐','🍗 原有 23 塊','🥣 原有 31 勺'],['每人 2 塊、3 勺｜桶內 3 塊、1 勺','每人 2 塊、3 勺｜桶內 1 塊、3 勺'],[0],'用每人的份量乘以人數，再加上桶裡剩下的。兩種餐點都和原來一樣多嗎？','3 人各拿 2 塊，桶裡留 1 塊。3 × 2 + 1 = 7，和原有的 7 塊相同。','檢查時你先看哪裡？為什麼？',['先確認用餐人數','先算分出去與剩下的合計'],['2 人各拿 2 塊，桶內 1 塊，原有幾塊？',5],'choice']
  ]},
  {name:'社區全聯採買', icon:'🛒 🥛', tint:'#e4e5ff', color:'#4842a2', desc:'照清單買東西，算總價、預算和找零。', steps:[
    ['從貨架選商品','購物清單上有牛奶和吐司。請在貨架上選出這兩樣。',['📋 清單：牛奶、吐司'],['🥛 牛奶｜85 元','🍎 蘋果｜42 元','🍞 吐司｜65 元','🧃 果汁｜39 元'],[0,2],'先找清單第一個品名，再找第二個。貨架上的名稱有對上嗎？','如果清單寫「香蕉」，我比對標籤「蘋果」和「香蕉」，看到一樣的名稱才選。','你怎麼找出清單上的商品，並跳過其他商品？',['逐一比對清單和標籤','找到第一樣再找下一樣'],['清單上有 1 種水果、1 種飲料，共要找幾樣？',2],'multi'],
    ['計算商品總價','牛奶和吐司一共多少元？',['🥛 牛奶 85 元','🍞 吐司 65 元'],['總價（元）'],[150],'要把兩個價格合起來。用直式算時，從個位開始還是十位？','用 23 + 18 練習。個位 3 + 8 = 11，寫 1、進 1。十位 2 + 1 + 1 = 4，所以是 41。','你先加哪兩個數字？怎麼算的？',['先加個位，再加十位','拆成整十和個位來加'],['24 + 17 等於多少？',41]],
    ['判斷錢夠不夠','你帶了 200 元，可以付這筆錢嗎？',['🧾 總價 150 元','👛 現金 200 元'],['夠','不夠'],[0],'把總價和皮夾裡的錢放在一起比。哪個比較大？','如果總價 30 元、現金 40 元，在數線上 40 在 30 右邊，所以夠付。','你是用哪兩個數字比一比才決定的？',['總價 150 元和現金 200 元','牛奶 85 元和吐司 65 元'],['有 50 元，商品 40 元，付完還有幾元？',10],'choice'],
    ['計算找零','拿 200 元給店員，店員要找你多少元？',['👛 實付 200 元','🧾 總價 150 元'],['找零（元）'],[50],'交出去的錢扣掉商品總價，剩下的要還給你。要用加法還是減法？','用 50 元買 30 元的商品。我交出 50 元，店員收 30 元，所以 50 − 30 = 20，找回 20 元。','你用哪兩個數字相減？為什麼這樣減？',['用 200 減 150，算付完剩下多少','從 150 往上數到 200，看看差多少'],['付 80 元，總價 60 元，找幾元？',20]]
  ]}
];

const app = document.querySelector('#app');
const titles = ['獨立完成','視覺聚焦','步驟拆解','示範與仿作'];
const historyKey = 'math-scenario-demo-reports-v1';
let scene, stepIndex, level, selected, events, records, started, sampleDone;
let timer, recognition, lastReport;
const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const activeStep = () => {
  const [title,prompt,facts,labels,expected,strategy,model,question,choices,sample,mode] = scene.steps[stepIndex];
  return {title,prompt,facts,labels,expected,strategy,model,question,choices,sample,mode};
};
function swap(html) {
  clearTimeout(timer);
  recognition?.abort();
  recognition = null;
  app.innerHTML = html;
  const heading = app.querySelector('h1');
  heading.tabIndex = -1;
  heading.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function home() {
  swap(`<section class="hero"><div class="hero-copy"><h1>跟思思一起<br><em>玩數學！</em></h1><p>選一個你想挑戰的生活任務。</p></div><div class="hero-art" aria-hidden="true"><span class="symbol plus">＋</span><span class="symbol times">×</span><span class="mascot">🦊</span><span class="symbol equal">＝</span><span class="symbol minus">−</span></div></section>
  <h2 class="section-title">今天想做哪個任務？</h2><div class="grid">${scenes.map((item,index)=>`
  <article class="card" style="--tint:${item.tint};--accent:${item.color}"><div class="tile" aria-hidden="true">${item.icon}</div><div class="meta">${item.steps.length} 個步驟</div><h3>${item.name}</h3><p>${item.desc}</p><button class="primary" data-scene="${index}">開始<span class="sr-only"> ${item.name}</span></button></article>`).join('')}</div>`);
}
function start(index) {
  scene = scenes[index];
  stepIndex = 0;
  records = [];
  startStep();
}
function startStep() {
  level = 0;
  sampleDone = false;
  selected = [];
  events = [];
  started = Date.now();
  exercise();
}
function progress() {
  return `<ol class="checklist" aria-label="任務步驟">${scene.steps.map(([title],index)=>`
  <li ${index===stepIndex?'aria-current="step"':''}>${index<stepIndex?'✓ ':''}${index+1}. ${title}</li>`).join('')}</ol>`;
}
function exercise() {
  const {title,prompt,facts,labels,expected,strategy,model,sample,mode} = activeStep();
  const help = ['先試試看。需要幫忙時，可以按「給我提示」。','看看亮起來的地方，再試一次。',strategy,model][level];
  let visuals = facts;
  if (level && scene === scenes[0] && stepIndex===2) {
    visuals = [...facts,'🍽️ 成員 1　🍽️ 成員 2\n🍽️ 成員 3　🍽️ 成員 4'];
  }
  if (level && scene === scenes[2] && stepIndex===3) {
    visuals = [...facts,'　200\n− 150\n────\n　　？'];
  }
  swap(`<p class="meta">${scene.name} · 第 ${stepIndex+1} 步，共 ${scene.steps.length} 步</p><h1>${title}</h1>${progress()}
  <div class="exercise"><section class="panel ${level?'focused':''}"><h2>${prompt}</h2>
  <div class="facts">${visuals.map(f=>`<div class="fact">${escape(f)}</div>`).join('')}</div>
  <form id="answer-form">
  ${mode ? `<div class="choices">${labels.map((label,index)=>`<button type="button" class="product ${mode==='multi'&&expected.includes(index)?'key':''}" data-pick="${index}" aria-pressed="${selected.includes(index)}">${label}</button>`).join('')}</div>` :
   `<div class="fields">${labels.map((label,index)=>`<label>${label}<input autocomplete="off" data-number="${index}" type="text" inputmode="numeric"></label>`).join('')}</div>`}
  <div class="actions"><button class="primary" type="submit">${title==='檢查分配'?'檢查完成':'確認答案'}</button>
  ${level<3?'<button type="button" class="outline" id="hint">給我提示</button>':''}
  ${!mode?'<button type="button" class="outline" data-mic="numbers">語音輸入</button>':''}</div><p class="status" id="feedback" role="status"></p></form></section>
  <aside class="panel"><div class="speaker"><span class="avatar" aria-hidden="true">🦊</span><h2>思思</h2></div>
  ${level?`<p class="meta">L${level} · ${titles[level]}</p>`:''}<p class="note" id="spoken">${help}</p>
  ${level===3?`<form id="practice-form" class="sample"><label>${sample[0]} <input id="sample" type="text" inputmode="numeric" ${sampleDone?'disabled':''}></label><div class="actions"><button class="outline" ${sampleDone?'disabled':''}>檢查小練習</button></div><p id="practice-status" role="status">${sampleDone?'仿作完成，回到原題試試看！':''}</p></form>`:''}
  <div class="actions"><button class="outline" id="listen">聽思思說</button></div></aside></div>`);
  if (level===0) timer = setTimeout(()=>raise('等待 30 秒'),30000);
}
function raise(reason) {
  if(level===3) return;
  const values = [...app.querySelectorAll('[data-number]')].map(input=>input.value);
  events.push({reason, level:++level});
  exercise();
  app.querySelectorAll('[data-number]').forEach((input,index)=>input.value=values[index]);
  feedback(reason==='作答有誤'?'再試一次，思思有新的提示。':'思思提供了一個提示。');
}
function feedback(message) {
  const status = document.querySelector('#feedback');
  if(status) status.textContent = message;
}
function numeric(text) {
  const normalized = text.trim().normalize('NFKC');
  return /^\d+$/.test(normalized) ? Number(normalized) : NaN;
}
function checkAnswer() {
  const {expected,mode,title} = activeStep();
  const answer = mode ? [...selected].sort((a,b)=>a-b) : [...app.querySelectorAll('[data-number]')].map(input=>numeric(input.value));
  if(!answer.length||answer.some(Number.isNaN)) return feedback('請先完成作答。');
  if(expected.length===answer.length && expected.every((number,index)=>number===answer[index])) {
    records.push({stage:title,level,events:[...events],seconds:Math.round((Date.now()-started)/1000),practice:level===3?sampleDone:null,answer});
    reflect();
  } else if(level<3) raise('作答有誤');
  else {
    events.push({reason:'作答有誤',level});
    feedback('可以先做右邊的小練習，再回來試。');
  }
}
function reflect() {
  const {title,question,choices} = activeStep();
  swap(`<p class="meta">${scene.name}</p><h1>${title}</h1>${progress()}<section class="panel"><div class="speaker"><span class="avatar" aria-hidden="true">🦊</span><h2>思思想聽你說</h2></div>
  <p>${level===0?'答對了，你自己完成了這一步！':'答對了，你完成了這一步！'}</p><p id="spoken">${question}</p>
  <div class="actions"><button class="outline" id="listen">聽思思說</button></div>
  <form id="reflection-form"><div class="choices">${choices.map((choice,index)=>`<button type="button" class="chip" data-reflect="${index}" aria-pressed="false">${choice}</button>`).join('')}</div>
  <textarea id="reflection" aria-label="我的想法" placeholder="也可以在這裡寫下你的想法" rows="3"></textarea>
  <div class="actions"><button type="submit" class="primary">${stepIndex+1===scene.steps.length?'完成任務':'進到下一步'}</button><button type="button" class="outline" data-mic="reflection">語音回答</button><button type="button" class="outline" id="skip">先跳過</button></div>
  <p id="feedback" class="status" role="status"></p></form></section>`);
}
function next(skip) {
  const choice = app.querySelector('.chip[aria-pressed=true]')?.textContent ?? '';
  const response = document.querySelector('#reflection').value.trim();
  if(!skip&&!choice&&!response) return feedback('可以選一個想法，或用自己的話回答。');
  Object.assign(records.at(-1),{choice:skip?'':choice,reflection:skip?'':response,skipped:skip});
  if(++stepIndex<scene.steps.length) return startStep();
  lastReport = {name:scene.name,date:new Date().toISOString(),records};
  try { localStorage.setItem(historyKey,JSON.stringify([lastReport,...history()].slice(0,30))); } catch {}
  showReport(lastReport,true);
}
function history() {
  try { return JSON.parse(localStorage.getItem(historyKey) || '[]'); } catch { return []; }
}
const dateLabel = date => new Date(date).toLocaleString('zh-TW',{timeZone:'Asia/Taipei',hour12:false});
function showReport(report,completed=false) {
  lastReport=report;
  swap(`<h1>${completed?'🌟 任務完成！':'教師紀錄'}</h1><p>${report.name} · ${dateLabel(report.date)}</p><div class="records">${report.records.map(record=>`
  <section class="panel"><h3>${record.stage}</h3><p><strong>L${record.level} · ${titles[record.level]}</strong> · ${record.seconds} 秒</p>
  <p>提示歷程：${record.events.map(event=>`L${event.level}（${event.reason}）`).join('、')||'無'}</p>
  ${record.practice===null?'':`<p>相似題仿作：${record.practice?'已完成':'未完成'}</p>`}
  <p>學生想法：${escape([record.choice,record.reflection].filter(Boolean).join('／')||'未填寫')}</p></section>`).join('')}</div>
  <div class="actions"><button class="primary" id="download">下載評量紀錄（CSV）</button><button class="outline" id="return">選其他任務</button></div>`);
}
function showHistory() {
  const reports=history();
  swap(`<h1>教師紀錄</h1><p>顯示這個瀏覽器最近完成的任務。</p><div class="records">${reports.length?reports.map((report,index)=>`
  <section class="panel"><h3>${report.name}</h3><p>${dateLabel(report.date)}</p><div class="actions"><button class="outline" data-report="${index}">查看評量</button></div></section>`).join(''):'<p>目前沒有已完成的任務。</p>'}</div>`);
}
function download() {
  const cell = value => {
    const string=String(value);
    const safe=/^[\s]*[=+\-@]/.test(string)?"'"+string:string;
    return '"'+safe.replaceAll('"','""')+'"';
  };
  const rows=[['情境','完成時間（台灣）','階段','提示層級','提示歷程','作答秒數','仿作','快捷選項','學生想法']];
  lastReport.records.forEach(record=>rows.push([lastReport.name,dateLabel(lastReport.date),record.stage,'L'+record.level,record.events.map(event=>`L${event.level} ${event.reason}`).join('、'),record.seconds,record.practice===null?'':record.practice?'完成':'未完成',record.choice,record.reflection]));
  const url=URL.createObjectURL(new Blob(['\ufeff',rows.map(row=>row.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
  const link=document.createElement('a');
  link.href=url;
  link.download=lastReport.name+'-動態評量.csv';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function dictate(target) {
  const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Recognition) return feedback('這個瀏覽器無法使用語音輸入，請改用鍵盤或選項。');
  if(recognition) return;
  const voice=new Recognition();
  recognition=voice;
  voice.lang='zh-TW';
  voice.onresult=event=>{
    if(recognition!==voice) return;
    const spoken=event.results[0][0].transcript;
    if(target==='reflection') {
      const field=document.querySelector('#reflection');
      field.value=[field.value,spoken].filter(Boolean).join(' ');
      feedback('已加入語音文字，可以再修改。');
    } else {
      const nums=spoken.normalize('NFKC').match(/\d+/g)||[];
      const inputs=[...app.querySelectorAll('[data-number]')];
      if(nums.length!==inputs.length) return feedback('請依序念出每一格的數字，或直接鍵入。');
      inputs.forEach((input,index)=>input.value=nums[index]);
      feedback('請確認語音辨識的數字。');
    }
  };
  voice.onerror=()=>{if(recognition===voice) feedback('語音輸入未完成，可以改用鍵盤或選項。');};
  voice.onend=()=>{if(recognition===voice) recognition=null;};
  try { voice.start(); feedback('請說話。'); } catch { recognition=null; feedback('無法啟動語音輸入。'); }
}
document.querySelector('#home').onclick=home;
document.querySelector('#reports').onclick=showHistory;
app.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button) return;
  const {scene:sceneId,pick,reflect:choice,report,mic}=button.dataset;
  if(sceneId!==undefined) start(Number(sceneId));
  if(pick!==undefined) {
    const index=Number(pick);
    selected=activeStep().mode==='multi'?(selected.includes(index)?selected.filter(item=>item!==index):[...selected,index]):[index];
    app.querySelectorAll('[data-pick]').forEach(item=>item.setAttribute('aria-pressed',selected.includes(Number(item.dataset.pick))));
  }
  if(choice!==undefined) app.querySelectorAll('[data-reflect]').forEach(item=>item.setAttribute('aria-pressed',item===button&&item.getAttribute('aria-pressed')==='false'));
  if(report!==undefined) showReport(history()[Number(report)]);
  if(mic) dictate(mic);
  if(button.id==='hint') raise('主動要求提示');
  if(button.id==='skip') next(true);
  if(button.id==='return') home();
  if(button.id==='download') download();
  if(button.id==='listen'&&window.speechSynthesis) {
    const utterance=new SpeechSynthesisUtterance(document.querySelector('#spoken').textContent);
    utterance.lang='zh-TW';
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  }
});
app.addEventListener('submit',event=>{
  event.preventDefault();
  if(event.target.id==='answer-form') checkAnswer();
  if(event.target.id==='reflection-form') next(false);
  if(event.target.id==='practice-form') {
    sampleDone=numeric(document.querySelector('#sample').value)===activeStep().sample[1];
    document.querySelector('#practice-status').textContent=sampleDone?'仿作完成，回到原題試試看！':'跟著思思的步驟算一次，再試試看。';
  }
});
home();
