/* ============================================================
   BackendLog — Roadmap Tracker — app.js
   Pure HTML/CSS/JS. All state lives in localStorage.
   Depends on links.js (LEETCODE_LINKS) being loaded first.
   ============================================================ */

const STORAGE_KEYS = {
  phases: 'backendlog_phases_v2',
  progress: 'backendlog_progress_v2',
  notes: 'backendlog_notes_v2',
  theme: 'backendlog_theme_v2'
};

/* ---------- default roadmap data (from the user's sheet) ---------- */
const DEFAULT_PHASES = [
  { key:'p1', title:'Arrays & Hashing', problems:[
    ['Two Sum','Easy','HashMap'],
    ['Contains Duplicate','Easy','HashSet'],
    ['Valid Anagram','Easy','Frequency Map'],
    ['Group Anagrams','Medium','HashMap'],
    ['Majority Element','Easy','Hashing / Boyer-Moore'],
    ['Best Time to Buy and Sell Stock','Easy','One-pass'],
    ['Product of Array Except Self','Medium','Prefix/Suffix'],
    ['Maximum Subarray','Medium','Kadane'],
    ['Longest Consecutive Sequence','Medium','HashSet'],
    ['Top K Frequent Elements','Medium','HashMap + Heap'],
  ]},
  { key:'p2', title:'Two Pointers', problems:[
    ['Valid Palindrome','Easy','Two pointers'],
    ['Two Sum II','Medium','Two pointers'],
    ['3Sum','Medium','Sorting + pointers'],
    ['Container With Most Water','Medium','Two pointers'],
    ['Trapping Rain Water','Hard','Two pointers'],
  ]},
  { key:'p3', title:'Sliding Window', problems:[
    ['Best Time to Buy and Sell Stock','Easy','Window/one-pass'],
    ['Longest Substring Without Repeating Characters','Medium','Variable window'],
    ['Longest Repeating Character Replacement','Medium','Variable window'],
    ['Permutation in String','Medium','Fixed window'],
    ['Minimum Window Substring','Hard','Advanced window'],
  ]},
  { key:'p4', title:'Stack', problems:[
    ['Valid Parentheses','Easy','Stack'],
    ['Min Stack','Medium','Stack design'],
    ['Evaluate Reverse Polish Notation','Medium','Stack'],
    ['Daily Temperatures','Medium','Monotonic stack'],
    ['Largest Rectangle in Histogram','Hard','Monotonic stack'],
  ]},
  { key:'p5', title:'Binary Search', problems:[
    ['Binary Search','Easy','Basic BS'],
    ['Search Insert Position','Easy','Binary search'],
    ['Search a 2D Matrix','Medium','Binary search'],
    ['Find Minimum in Rotated Sorted Array','Medium','Modified BS'],
    ['Search in Rotated Sorted Array','Medium','Modified BS'],
  ]},
  { key:'p6', title:'Linked List', problems:[
    ['Reverse Linked List','Easy','Pointers'],
    ['Merge Two Sorted Lists','Easy','Pointers'],
    ['Linked List Cycle','Easy','Fast/slow'],
    ['Remove Nth Node From End of List','Medium','Two pointers'],
    ['Reorder List','Medium','Multiple techniques'],
    ['Copy List with Random Pointer','Medium','HashMap'],
    ['Add Two Numbers','Medium','Linked-list arithmetic'],
  ]},
  { key:'p7', title:'Trees', problems:[
    ['Maximum Depth of Binary Tree','Easy','DFS'],
    ['Invert Binary Tree','Easy','Recursion'],
    ['Same Tree','Easy','DFS'],
    ['Binary Tree Level Order Traversal','Medium','BFS'],
    ['Validate Binary Search Tree','Medium','BST'],
    ['Kth Smallest Element in a BST','Medium','Inorder'],
    ['Binary Tree Right Side View','Medium','BFS'],
    ['Lowest Common Ancestor of a Binary Tree','Medium','DFS'],
    ['Serialize and Deserialize Binary Tree','Hard','Tree design'],
  ]},
  { key:'p8', title:'Heap / Priority Queue', problems:[
    ['Kth Largest Element in an Array','Medium','Heap'],
    ['K Closest Points to Origin','Medium','PriorityQueue'],
    ['Find Median from Data Stream','Hard','Two heaps'],
  ]},
  { key:'p9', title:'Graphs', problems:[
    ['Number of Islands','Medium','DFS/BFS'],
    ['Clone Graph','Medium','Graph + HashMap'],
    ['Max Area of Island','Medium','DFS'],
    ['Rotting Oranges','Medium','Multi-source BFS'],
    ['Course Schedule','Medium','Topological sort'],
    ['Pacific Atlantic Water Flow','Medium','DFS/BFS'],
    ['Graph Valid Tree','Medium','DFS/Union Find'],
    ['Number of Connected Components in an Undirected Graph','Medium','DFS/Union Find'],
  ]},
  { key:'p10', title:'Backtracking', problems:[
    ['Subsets','Medium','Backtracking'],
    ['Combination Sum','Medium','Backtracking'],
    ['Permutations','Medium','Backtracking'],
    ['Letter Combinations of a Phone Number','Medium','Backtracking'],
    ['Word Search','Medium','DFS + backtracking'],
  ]},
  { key:'p11', title:'Intervals', problems:[] },
];

function leetcodeLinkFor(name){
  return (typeof LEETCODE_LINKS !== 'undefined' && LEETCODE_LINKS[name]) || '';
}

// build stable problem objects with ids
function buildDefaultPhases(){
  return DEFAULT_PHASES.map((ph)=>({
    key: ph.key,
    title: ph.title,
    custom:false,
    problems: ph.problems.map((p,i)=>({
      id: ph.key+'_'+i,
      name:p[0], difficulty:p[1], pattern:p[2],
      custom:false
    }))
  }));
}

/* ---------- state ---------- */
let phases = [];
let progress = {};
let notes = [];

function loadState(){
  const savedPhases = localStorage.getItem(STORAGE_KEYS.phases);
  const isFirstRun = !savedPhases;
  phases = savedPhases ? JSON.parse(savedPhases) : buildDefaultPhases();

  const savedProgress = localStorage.getItem(STORAGE_KEYS.progress);
  progress = savedProgress ? JSON.parse(savedProgress) : {};

  // first run: pre-fill each default problem's LeetCode link
  if(isFirstRun){
    phases.forEach(ph=>{
      if(ph.custom) return;
      ph.problems.forEach(p=>{
        if(p.custom) return;
        const link = leetcodeLinkFor(p.name);
        if(link) progress[p.id] = Object.assign({solved:false, problemLink:'', solutionLink:''}, progress[p.id], {problemLink:link});
      });
    });
    savePhases();
    saveProgress();
  }

  const savedNotes = localStorage.getItem(STORAGE_KEYS.notes);
  notes = savedNotes ? JSON.parse(savedNotes) : [];

  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
  document.body.setAttribute('data-theme', savedTheme);
  document.querySelectorAll('.theme-btn').forEach(b=>{
    b.classList.toggle('active', b.dataset.themeBtn === savedTheme);
  });
}

function savePhases(){ localStorage.setItem(STORAGE_KEYS.phases, JSON.stringify(phases)); }
function saveProgress(){ localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(progress)); }
function saveNotes(){ localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes)); }

function getEntry(id){
  return progress[id] || { solved:false, problemLink:'', solutionLink:'' };
}
function setEntry(id, patch){
  progress[id] = Object.assign(getEntry(id), patch);
  saveProgress();
}

/* ---------- toast ---------- */
let toastTimer;
function toast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), 2200);
}

/* ---------- rendering ---------- */
function totalCounts(){
  let total=0, solved=0;
  phases.forEach(ph=>ph.problems.forEach(p=>{
    total++;
    if(getEntry(p.id).solved) solved++;
  }));
  return {total, solved};
}

function phaseCounts(ph){
  let total = ph.problems.length, solved=0;
  ph.problems.forEach(p=>{ if(getEntry(p.id).solved) solved++; });
  return {total, solved};
}

function renderHeader(){
  const {total, solved} = totalCounts();
  const pct = total ? Math.round((solved/total)*100) : 0;
  document.getElementById('stat-solved').textContent = solved;
  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-pct').textContent = pct + '%';
  document.getElementById('gauge-fill').style.width = pct + '%';
}

function renderSidenav(){
  const nav = document.getElementById('sidenav');
  nav.innerHTML = '<p class="sidenav-title">Phases</p>';
  phases.forEach((ph)=>{
    const {total, solved} = phaseCounts(ph);
    const pct = total ? Math.round((solved/total)*100) : 0;
    const item = document.createElement('button');
    item.className = 'sidenav-item';
    item.innerHTML = `
      <div class="sn-top"><span class="sn-name">${escapeHtml(ph.title)}</span><span class="sn-pct">${pct}%</span></div>
      <div class="sn-bar"><i style="width:${pct}%"></i></div>
    `;
    item.addEventListener('click', ()=>{
      document.getElementById('phase-'+ph.key)?.scrollIntoView({behavior:'smooth', block:'start'});
    });
    nav.appendChild(item);
  });
  const addBtn = document.createElement('button');
  addBtn.className = 'sidenav-addphase';
  addBtn.textContent = '+ Add phase';
  addBtn.addEventListener('click', addPhase);
  nav.appendChild(addBtn);
}

function escapeHtml(str){
  const d = document.createElement('div');
  d.textContent = str == null ? '' : str;
  return d.innerHTML;
}

function renderPhases(){
  const container = document.getElementById('phase-container');
  container.innerHTML = '';
  phases.forEach((ph, phIdx)=>{
    const {total, solved} = phaseCounts(ph);
    const pct = total ? Math.round((solved/total)*100) : 0;

    const section = document.createElement('section');
    section.className = 'phase';
    section.id = 'phase-'+ph.key;

    const head = document.createElement('div');
    head.className = 'phase-head';
    head.innerHTML = `
      <div class="phase-head-left">
        <span class="phase-num">PHASE ${String(phIdx+1).padStart(2,'0')}</span>
        <h2 class="phase-title">${escapeHtml(ph.title)}</h2>
      </div>
      <div style="display:flex; align-items:center; gap:10px;">
        <span class="phase-count">${solved}/${total} solved</span>
        <div class="phase-progress-bar"><i style="width:${pct}%"></i></div>
      </div>
    `;
    section.appendChild(head);

    const table = document.createElement('div');
    table.className = 'problem-table';

    ph.problems.forEach((p, pIdx)=>{
      const entry = getEntry(p.id);
      const row = document.createElement('div');
      row.className = 'problem-row' + (entry.solved ? ' solved' : '');
      row.style.display = 'flex';
      row.style.flexWrap = 'wrap';
      row.style.alignItems = 'center';

      row.innerHTML = `
        <div class="p-cell p-check-cell"><input type="checkbox" class="p-check" ${entry.solved?'checked':''}></div>
        <div class="p-cell p-idx-cell">${pIdx+1}</div>
        <div class="p-cell p-name-cell" style="flex:1.4;">
          <div class="p-name">${escapeHtml(p.name)}</div>
          <div class="p-pattern">${escapeHtml(p.pattern||'')}</div>
        </div>
        <div class="p-cell" style="width:90px;"><span class="p-diff diff-${p.difficulty}">${p.difficulty}</span></div>
        <div class="p-cell p-link-cell" style="flex:1;">
          <span class="p-link-label">Problem link</span>
          <div class="p-link-row">
            <input type="url" class="in-problem-link" placeholder="https://leetcode.com/..." value="${escapeHtml(entry.problemLink)}">
            <a class="p-go ${entry.problemLink?'enabled':''}" href="${entry.problemLink?escapeHtml(entry.problemLink):'#'}" target="_blank" rel="noopener">↗</a>
          </div>
        </div>
        <div class="p-cell p-link-cell" style="flex:1;">
          <span class="p-link-label">Solution / Drive link</span>
          <div class="p-link-row">
            <input type="url" class="in-solution-link" placeholder="https://drive.google.com/..." value="${escapeHtml(entry.solutionLink)}">
            <a class="p-go ${entry.solutionLink?'enabled':''}" href="${entry.solutionLink?escapeHtml(entry.solutionLink):'#'}" target="_blank" rel="noopener">↗</a>
          </div>
        </div>
        <span class="stamp">Solved</span>
        ${p.custom ? '<button class="p-del" title="Remove problem">✕</button>' : '<span style="width:26px; display:inline-block;"></span>'}
      `;

      // wire events
      row.querySelector('.p-check').addEventListener('change', e=>{
        setEntry(p.id, {solved:e.target.checked});
        renderHeader();
        renderSidenav();
        row.classList.toggle('solved', e.target.checked);
        const barIdx = document.querySelector(`#phase-${ph.key} .phase-progress-bar i`);
        const cnt = phaseCounts(ph);
        const pc = cnt.total ? Math.round((cnt.solved/cnt.total)*100) : 0;
        if(barIdx) barIdx.style.width = pc+'%';
        const countEl = document.querySelector(`#phase-${ph.key} .phase-count`);
        if(countEl) countEl.textContent = `${cnt.solved}/${cnt.total} solved`;
      });

      const problemLinkInput = row.querySelector('.in-problem-link');
      const problemGo = row.querySelectorAll('.p-go')[0];
      problemLinkInput.addEventListener('input', e=>{
        setEntry(p.id, {problemLink:e.target.value});
        problemGo.href = e.target.value || '#';
        problemGo.classList.toggle('enabled', !!e.target.value);
      });

      const solutionLinkInput = row.querySelector('.in-solution-link');
      const solutionGo = row.querySelectorAll('.p-go')[1];
      solutionLinkInput.addEventListener('input', e=>{
        setEntry(p.id, {solutionLink:e.target.value});
        solutionGo.href = e.target.value || '#';
        solutionGo.classList.toggle('enabled', !!e.target.value);
      });

      const delBtn = row.querySelector('.p-del');
      if(delBtn){
        delBtn.addEventListener('click', ()=>{
          if(!confirm('Remove this problem from the list?')) return;
          ph.problems.splice(pIdx,1);
          delete progress[p.id];
          savePhases(); saveProgress();
          renderAll();
        });
      }

      table.appendChild(row);
    });

    section.appendChild(table);

    const foot = document.createElement('div');
    foot.className = 'phase-foot';
    const addProblemBtn = document.createElement('button');
    addProblemBtn.className = 'add-problem-btn';
    addProblemBtn.textContent = '+ Add problem to this phase';
    addProblemBtn.addEventListener('click', ()=>addProblem(ph));
    foot.appendChild(addProblemBtn);
    section.appendChild(foot);

    container.appendChild(section);
  });
}

function addProblem(ph){
  const name = prompt('Problem name:');
  if(!name) return;
  let difficulty = (prompt('Difficulty (Easy / Medium / Hard):','Medium')||'Medium').trim();
  if(!['Easy','Medium','Hard'].includes(difficulty)) difficulty = 'Medium';
  const pattern = prompt('Main pattern (optional):','') || '';
  const id = ph.key+'_c'+Date.now();
  ph.problems.push({id, name, difficulty, pattern, custom:true});
  // if this name happens to match a known LeetCode problem, pre-fill it too
  const link = leetcodeLinkFor(name);
  if(link) setEntry(id, {problemLink:link});
  savePhases();
  renderAll();
  toast('Problem added');
}

function addPhase(){
  const title = prompt('New phase title (e.g. "Intervals"):');
  if(!title) return;
  const key = 'custom_'+Date.now();
  phases.push({key, title, custom:true, problems:[]});
  savePhases();
  renderAll();
  toast('Phase added');
  document.getElementById('phase-'+key)?.scrollIntoView({behavior:'smooth'});
}

function renderAll(){
  renderHeader();
  renderSidenav();
  renderPhases();
}

/* ---------- notes ---------- */
function fmtDate(d){
  return d.toLocaleDateString(undefined, {weekday:'short', year:'numeric', month:'short', day:'numeric'}) +
    ' · ' + d.toLocaleTimeString(undefined, {hour:'2-digit', minute:'2-digit'});
}

function renderNotes(){
  document.getElementById('today-date').textContent = fmtDate(new Date());
  const list = document.getElementById('notes-list');
  list.innerHTML = '';
  if(notes.length === 0){
    list.innerHTML = '<div class="notes-empty">No entries yet. Write down what you learned today — future you will thank you.</div>';
    return;
  }
  [...notes].reverse().forEach(n=>{
    const div = document.createElement('div');
    div.className = 'note-entry';
    div.innerHTML = `
      <div class="note-entry-head">
        <span class="note-entry-date">${escapeHtml(n.date)}</span>
        <button class="note-entry-del" title="Delete entry">✕</button>
      </div>
      <div class="note-entry-text">${escapeHtml(n.text)}</div>
    `;
    div.querySelector('.note-entry-del').addEventListener('click', ()=>{
      if(!confirm('Delete this note?')) return;
      notes = notes.filter(x=>x.id !== n.id);
      saveNotes();
      renderNotes();
    });
    list.appendChild(div);
  });
}

document.getElementById('save-note-btn').addEventListener('click', ()=>{
  const ta = document.getElementById('note-input');
  const text = ta.value.trim();
  if(!text) return;
  notes.push({id:'n'+Date.now(), date:fmtDate(new Date()), text});
  saveNotes();
  ta.value = '';
  renderNotes();
  toast('Note saved');
});

/* ---------- tabs ---------- */
document.querySelectorAll('.tab-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('view-'+btn.dataset.view).classList.add('active');
  });
});

/* ---------- theme ---------- */
document.querySelectorAll('.theme-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const theme = btn.dataset.themeBtn;
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    document.querySelectorAll('.theme-btn').forEach(b=>b.classList.toggle('active', b===btn));
  });
});

/* ---------- settings: export / import / reset ---------- */
document.getElementById('export-btn').addEventListener('click', ()=>{
  const backup = {
    phases, progress, notes,
    exportedAt: new Date().toISOString(),
    app:'backendlog-roadmap-tracker', version:2
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'backendlog-backup-'+new Date().toISOString().slice(0,10)+'.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast('Backup downloaded');
});

document.getElementById('import-btn').addEventListener('click', ()=>{
  document.getElementById('import-file').click();
});

document.getElementById('import-file').addEventListener('change', (e)=>{
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = ()=>{
    try{
      const data = JSON.parse(reader.result);
      if(!data.phases || !data.progress) throw new Error('Invalid file');
      if(!confirm('Import this backup? It will replace your current data.')) return;
      phases = data.phases;
      progress = data.progress;
      notes = data.notes || [];
      savePhases(); saveProgress(); saveNotes();
      renderAll(); renderNotes();
      toast('Backup imported');
    }catch(err){
      alert('Could not read that file — make sure it is a BackendLog backup JSON.');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

document.getElementById('reset-btn').addEventListener('click', ()=>{
  if(!confirm('This will erase all progress, links, custom problems and notes. Continue?')) return;
  if(!confirm('Are you absolutely sure? This cannot be undone.')) return;
  localStorage.removeItem(STORAGE_KEYS.phases);
  localStorage.removeItem(STORAGE_KEYS.progress);
  localStorage.removeItem(STORAGE_KEYS.notes);
  phases = buildDefaultPhases();
  progress = {};
  phases.forEach(ph=>ph.problems.forEach(p=>{
    const link = leetcodeLinkFor(p.name);
    if(link) progress[p.id] = {solved:false, problemLink:link, solutionLink:''};
  }));
  notes = [];
  savePhases(); saveProgress(); saveNotes();
  renderAll(); renderNotes();
  toast('All progress reset');
});

/* ---------- init ---------- */
loadState();
renderAll();
renderNotes();
