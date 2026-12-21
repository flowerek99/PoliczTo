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

