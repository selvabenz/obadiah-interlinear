const state = { data: null, verse: 'all', query: '', meta: true, review: true };
const $ = (s) => document.querySelector(s);
const esc = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function metaHtml(group){
  return group.topWords.map(w => `<div><b>${esc(w.word)}</b><br>Strong: ${esc(w.strong || '—')}<br>Lemma: <span dir="rtl">${esc(w.lemma || '—')}</span><br>Morph: ${esc(w.morph || '—')}</div>`).join('');
}
function verseHtml(v){
  const lines = v.tamilLines.map(x => `<span class="tamil-line">${esc(x)}</span>`).join('');
  const groups = v.groups.map(g => `<article class="alignment-unit" tabindex="0" data-search="${esc((g.hebrew+' '+g.tamil+' '+g.topWords.map(w=>(w.strong||'')+' '+(w.lemma||'')+' '+(w.morph||'')).join(' ')).toLowerCase())}">
      <div class="hebrew-cell" lang="he" dir="rtl">${esc(g.hebrew) || '∅'}</div>
      <div class="tamil-cell" lang="ta">${esc(g.tamil) || '∅'}</div>
      <div class="meta ${state.meta?'':'hidden'}">${metaHtml(g)}</div>
    </article>`).join('');
  const label=v.changed?'திருத்தப்பட்டது':'சோதிக்கப்பட்டது';
  const review=v.review?`<aside class="review ${state.review?'':'hidden'}"><h3>${v.changed?'என்ன திருத்தப்பட்டது?':'சோதனை முடிவு'}</h3><p>${esc(v.review)}</p></aside>`:'';
  return `<article class="verse-card ${v.changed?'changed':'passed'}" id="verse-${v.verse}">
    <header class="verse-head">
      <span class="verse-num">${v.verse}</span>
      <div class="verse-title"><p class="tamil-full" lang="ta">${lines}</p><p class="hebrew-full" lang="he" dir="rtl">${esc(v.hebrew)}</p></div>
      <span class="badge">${label}</span>
    </header>
    <div class="alignment-wrap"><div class="alignment-grid">${groups}</div></div>
    ${review}
  </article>`;
}
function matches(v){
  if(state.verse !== 'all' && String(v.verse)!==state.verse) return false;
  if(!state.query) return true;
  const q=state.query.toLowerCase();
  const hay=[v.verse,v.tamil,v.hebrew,v.review,...v.groups.flatMap(g=>[g.hebrew,g.tamil,...g.topWords.flatMap(w=>[w.strong,w.lemma,w.morph])])].join(' ').toLowerCase();
  return hay.includes(q);
}
function render(){
  const filtered=state.data.verses.filter(matches);
  $('#verses').innerHTML=filtered.length?filtered.map(verseHtml).join(''):`<div class="no-results">பொருந்தும் வசனம் அல்லது சொல் இல்லை.</div>`;
  $('#status').textContent=`${filtered.length} வசனம் காட்டப்படுகிறது`;
}
function init(data){
  state.data=data;
  $('#summary').innerHTML=[`${data.summary.verses} வசனங்கள்`,`${data.summary.alignmentGroups} ஒப்பமைப்புகள்`,`${data.summary.hebrewTokens} எபிரெயச் சொற்கள்`,`${data.summary.tamilTokens} தமிழ்ச் சொற்கள்`].map(x=>`<span class="stat">${x}</span>`).join('');
  $('#verseSelect').innerHTML='<option value="all">அனைத்து வசனங்களும்</option>'+data.verses.map(v=>`<option value="${v.verse}">வசனம் ${v.verse}</option>`).join('');
  $('#verseSelect').addEventListener('change',e=>{state.verse=e.target.value;render(); if(state.verse!=='all') setTimeout(()=>document.querySelector(`#verse-${state.verse}`)?.scrollIntoView({block:'start'}),0)});
  $('#search').addEventListener('input',e=>{state.query=e.target.value.trim();render()});
  $('#toggleMeta').addEventListener('change',e=>{state.meta=e.target.checked;render()});
  $('#toggleReview').addEventListener('change',e=>{state.review=e.target.checked;render()});
  render();
}
if (window.OBA_DATA) { init(window.OBA_DATA); } else { $('#status').textContent='தரவை ஏற்ற முடியவில்லை.'; }
