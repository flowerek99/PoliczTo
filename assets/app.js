(() => {
  'use strict';
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];
  const fmt = n => Number.isFinite(n) ? n.toLocaleString('pl-PL',{maximumFractionDigits:2}) : '—';
  const number = v => { if(v===null||v===undefined||String(v).trim()==='') return NaN; const n=Number(String(v).replace(',','.')); return Number.isFinite(n)?n:NaN; };
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const resultBox = (label,value,description='',details=[],kind='') => `<div class="result ${kind}"><div class="result-label">${label}</div><div class="result-value">${value}</div>${description?`<p>${description}</p>`:''}${details.length?`<div class="result-details">${details.map(([a,b])=>`<div class="detail-row"><span>${a}</span><strong>${b}</strong></div>`).join('')}</div>`:''}</div>`;
  const inputField = (label,id,value='',type='number',hint='') => `<div class="field"><label for="${id}">${label}</label><input id="${id}" type="${type}" value="${value}" ${type==='number'?'step="any"':''}>${hint?`<small>${hint}</small>`:''}</div>`;
  const toolRoot = $('#tool-app');
  const tool = document.body.dataset.tool;

  function renderAverage(weighted=false){
    toolRoot.innerHTML=`<div class="panel"><h2>${weighted?'Oceny i wagi':'Twoje oceny'}</h2><p class="muted">${weighted?'Dodaj oceny i przypisz każdej wagę.':'Dodaj oceny od 1 do 6, aby obliczyć średnią arytmetyczną.'}</p><div id="grade-rows" class="rows"></div><button class="btn ghost small" id="add-grade">＋ Dodaj ocenę</button><div id="average-result"></div></div>`;
    const rows=$('#grade-rows');
    const add=(v='',w='1')=>{const row=document.createElement('div');row.className='entry-row';row.innerHTML=`<div class="field-grid"><div class="field"><label>Ocena</label><input class="grade-value" type="number" min="1" max="6" step="0.01" value="${v}" placeholder="np. 5"></div>${weighted?`<div class="field"><label>Waga</label><input class="grade-weight" type="number" min="0.01" step="any" value="${w}"></div>`:''}</div><button class="btn danger" aria-label="Usuń ocenę">×</button>`;row.querySelector('button').onclick=()=>{if(rows.children.length>1){row.remove();calc();}};row.querySelectorAll('input').forEach(x=>x.addEventListener('input',calc));rows.append(row);};
    const calc=()=>{const entries=$$('.entry-row',rows).map(r=>({g:number($('.grade-value',r).value),w:weighted?number($('.grade-weight',r).value):1}));const good=entries.filter(x=>Number.isFinite(x.g)&&x.g>=1&&x.g<=6&&Number.isFinite(x.w)&&x.w>0);const totalW=good.reduce((s,x)=>s+x.w,0);const avg=totalW?good.reduce((s,x)=>s+x.g*x.w,0)/totalW:NaN;$('#average-result').innerHTML=Number.isFinite(avg)?resultBox('Twoja średnia',fmt(avg),weighted?'Średnia ważona z poprawnie wypełnionych ocen.':'Średnia arytmetyczna z poprawnie wypełnionych ocen.',[['Liczba ocen',good.length],...(weighted?[['Suma wag',fmt(totalW)]]:[])],'success'):`<div class="notice">Wpisz co najmniej jedną poprawną ocenę (od 1 do 6)${weighted?' i dodatnią wagę':''}.</div>`;};
    add('5');add('4');$('#add-grade').onclick=()=>add();calc();
  }
