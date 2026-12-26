(function(d){
const P=d.people,F=d.families,T='@I5115@',M='@I5116@',branch=P[T].branch;
const books=['6423b314-638d-424a-9bc6-c87f7506b482','a69600b3-38ec-47c4-a9dc-5310b2f4d807','d75df079-7a34-4e93-b7fe-593c4bd320e5','743839e8-3760-412e-9254-f6877cb9702b','2806f7b6-990d-4e74-9df5-05e133dbc4f3'];
const link=(n,label,b=0)=>'<a target="_blank" rel="noopener" href="https://yandex.ru/archive/catalog/'+books[b]+'/'+n+'">'+label+'</a>';
const place='Кочелаево, Наровчатский уезд';
function person(key,name,sex,birthDate,deathDate,story,sources,status='confirmed'){
 const id='@I_KO_'+key+'@';
 P[id]={id,name,sex,birthDate,deathDate,birthYear:/^\d{2}\.\d{2}\./.test(birthDate)?birthDate.slice(-4):'',deathYear:deathDate.slice(-4),birthPlace:birthDate.startsWith('0')||birthDate.startsWith('30.')?place:'',deathPlace:deathDate?place:'',branch,status,mystery:status!=='confirmed',story,sources,hypotheses:[],parents:[],children:[],spouses:[],occu:''};return id
}
const src=n=>'ЦГАРМ, ф. 57, оп. 4, д. 130, скан '+n;
const mar=person('MA','Марфа Абрамовна Прохорова','F','ок. 1866–1867','11.07.1892','Первая жена Тимофея. В записи о смерти указаны возраст 25 лет и горячка. Девичья фамилия неизвестна.',[src(49),src(238)]);
const kos=person('KO','Косьма Тимофеевич Прохоров','M','30.10.1891','','Крещён 31 октября. Восприемники Антон Иванов Прохоров и Наталья Абрамова Купцова.',[src(49)]);
const st=person('ST','Степан Матвеевич Дудин','M','ок. 1871','19.03.1892','Стефан, сын Матвея Георгиева Дудина. Погребён 21 марта, 20 лет. Сопоставление записей о браке и смерти вероятное.',[src(62),src(217)],'hypothesis');
const md=person('MD','Матрона Степановна Дудина','F','04.04.1892','','Родители записаны как Степан Матвеев Дудин и Матрона Семёнова. Связь с семьёй Прохоровых установлена косвенно.',[src(135)],'hypothesis');
const se=person('SE','Семён Тимофеевич Прохоров','M','01.09.1898','','Симеон. Крёстные Николай Семёнов Гущанов и Анна Иванова Саввина. Не путать с сыном Петра Дмитриевича.', ['ЦГАРМ, ф. 57, оп. 5, д. 23, скан 163']);
function family(id,husb,wife,chil,date){
 F[id]={id,husb,wife,chil,marr:{date,place}};
 P[husb].spouses.push(wife);P[wife].spouses.push(husb);
 for(const k of chil){P[k].parents=[husb,wife];for(const a of [husb,wife])P[a].children.push(k)}
}
family('@F_KO_T@',T,mar,[kos],'');family('@F_KO_M@',st,M,[md],'21.01.1891');
F['@F52@'].chil.push(se);F['@F52@'].marr={date:'18.10.1892',place};P[se].parents=[T,M];for(const id of [T,M])P[id].children.push(se);
const nik=person('NI','Николай Семёнович Гущанов','M','ок. 1853–1854','05.03.1908','Поручитель Матроны и крёстный её сына. Погребён 7 марта в возрасте 54 лет. Жена Ксения Ивановна, сын Иван по записи 1895 года.',['ЦГАРМ, ф. 57, оп. 5, д. 29, скан 603',src(395)]);
P[nik].hypotheses=['Возможный брат Матроны. Общие родители пока не установлены.'];
const updates={
 [T]:{birthDate:'ок. 1866–1867',birthYear:'',story:'Билетный солдат. С Марфой Абрамовной у него родился Косьма. После смерти Марфы 18 октября 1892 года Тимофей, 25 лет, обвенчался с Матроной Дудиной. Для обоих это был второй брак.'},
 [M]:{name:'Матрона Семёновна Прохорова (вероятно, ур. Гущанова)',birthDate:'ок. 1868–1872',birthYear:'',story:'В январе 1891 года Матрона Симеонова Гущанова, 19 лет, вышла за Степана Дудина. В октябре 1892 года Матрона Семёнова Дудина, 23 лет, вышла за Тимофея Прохорова. Поручитель Николай Семёнов связывает обе записи. Возраст расходится.'}
};
for(const k of [T,M]){Object.assign(P[k],updates[k]);P[k].sources.push(src(186),src(k===M?62:49));}
P[M].hypotheses.push('Николай Семёнов Гущанов и Марфа Семёновна, жена Владимира Савина, могли быть братом и сестрой Матроны.');
const art=d.artifacts.find(a=>a.id==='art-kochelaevo-1894-wedding');
Object.assign(art,{title:'Венчание Тимофея Прохорова и Матроны Дудиной',date:'1892-10-18',year:'1892',transcription:P[T].story+' '+P[M].story});
art.facsimile.fields[0][1]='Тимофей Петров Прохоров, билетный солдат, 25 лет, второй брак';
art.facsimile.fields[1][1]='Матрона Семёнова Дудина, государственная крестьянка, 23 года, второй брак';
for(const c of d.chapters){c.body=c.body.map(p=>p.replace('~1894 г.','18 октября 1892 г.'));for(const a of c.scans||[])if(a.artifactId===art.id)a.title='18 октября 1892 г. · Кочелаево'}
const body=[
'<a href="kochelaevo.csv" download>Указатель по селу · 99 записей CSV</a>. Для поиска семей до реформы пригодятся <a href="https://nashipredki.com/archive/gapo-penza/fond-60/opis-4/delo-480" target="_blank" rel="noopener">описание дела 480</a> и <a href="https://arhivpnz.ru/ais/" target="_blank" rel="noopener">правила доступа ГАПО</a>. В деле 1012 листов. Кроме листа 262, в указателе отмечены листы 489 и 515 с отставными военными, 502 и 518 с солдатскими детьми и родителями.',
'В '+link(337,'записи о крещении Михаила Савина',1)+' за 1890 год рядом стоят два имени. Незамужняя Матрона Семёнова Гущанова и Николай Семёнов Гущанов стали крёстными у Владимира Захарова Савина и Марфы Семёновны.',
'21 января 1891 года Матрона '+link(62,'вышла за Степана Дудина')+'. За неё поручились Николай Гущанов и Владимир Савин. '+link(217,'19 марта 1892 года умер Стефан')+', 20-летний сын Матвея Георгиева Дудина. Вероятно, это тот же Степан. Спустя 16 дней '+link(135,'родилась дочь Матрона')+'.',
'В другой семье того же села 30 октября 1891 года '+link(49,'родился Косьма')+'. Его родители — Тимофей Петров Прохоров и Марфа Абрамова. '+link(238,'11 июля 1892 года Марфа умерла')+' от горячки в возрасте 25 лет.',
'18 октября 1892 года '+link(186,'Тимофей и Матрона обвенчались')+'. Николай записан Гущиновым. Девичья фамилия Гущанова весьма вероятна, хотя в первой записи невесте 19 лет, а менее чем через два года уже 23. Даты приведены по старому стилю.',
'1 сентября 1898 года родился '+link(163,'Симеон Тимофеевич',2)+'. Крёстным стал Николай Семёнов Гущанов. Не следует переносить на Симеона смерть '+link(232,'одноимённого близнеца из семьи Петра Дмитриева',2)+'.',
'Николай встречается '+link(229,'уже в 1883 году',4)+'. В '+link(395,'1895 году')+' его жена записана Ксенией Ивановной. Тимофей поручился за '+link(425,'Григория Николаева Гущанова')+' и '+link(471,'Алексея Николаева Гущанова',3)+'. В '+link(80,'1901 году',3)+' Николай и Тимофей вместе поручились за Николая Малахова. '+link(603,'5 марта 1908 года Николай умер',3)+' в возрасте 54 лет. Эти связи не доказывают общего родителя.',
'Кто были родители? По отчествам известны имена Пётр и Семён. '+link(50,'Пётр Ильин Прохоров')+' и '+link(157,'Пётр Дмитриев Прохоров',2)+' требуют раздельной проверки. У обоих жена записана Евдокией Степановой. Имена матерей Тимофея и Матроны пока неизвестны.',
'По <a href="https://arhivpnz.ru/nsa/tematicheskie-bazy/" target="_blank" rel="noopener">указателям ГАПО</a> рождения следует искать в фонде 182, описи 5, делах 89, 92, 94, 96 и 98 за 1866–1870 годы. Для Николая — дела 68 и 70 за 1853–1854 годы. Далее нужны исповедная ведомость 1863 года (ф. 182, оп. 1, д. 2055, л. 1–21) и ревизия 1858 года (ф. 60, оп. 4, д. 480, л. 262). Указатель сообщает место хранения, состав семей предстоит проверить.',
'Более ранние ревизии того же фонда и описи — 1850 год, дело 351, 1834 год, дела 264 и 265, 1811 год, дела 161 и 164. Для 1795 года потребуется сверить границы Троицкого уезда, дело 136. Исповедные ведомости 1837 и 1809 годов — фонд 182, опись 1, дела 1424 и 597.'
];
body.push(body.shift());
d.chapters.push({id:'koch1892',title:'Две семьи в Кочелаеве',num:'VII',subtitle:'Прохоровы, Дудины и Гущановы · 1883–1908',body});
for(const [date,title,people,n] of [['21.01.1891','Первый брак Матроны Гущановой',[M,st],1],['30.10.1891','Родился Косьма Прохоров',[T,mar,kos],2],['19.03.1892','Умер Стефан Дудин',[st],1],['04.04.1892','Родилась Матрона Дудина',[md,M],1],['11.07.1892','Умерла Марфа Абрамовна',[mar,T],2],['18.10.1892','Венчание Тимофея и Матроны',[T,M],3],['01.09.1898','Родился Симеон Прохоров',[T,M,se],4],['05.03.1908','Умер Николай Гущанов',[nik],5]])d.timeline.push({date,title,people,year:+date.slice(-4),branch,place,desc:body[n],epoch:'Кочелаево',status:'confirmed',artifactId:n===3?art.id:null});
d.timeline.sort((a,b)=>a.year-b.year);
d.inquiries.push({id:'inq-forest',archive:'Национальный архив Республики Карелия',date:'24.12.2026',status:'sent',topic:'Фонды лесхозов Карелии. Фёдор Петрович Рокин',people:['@I571@'],note:'Уточнение о сохранности документов по личному составу.',email:'narchive@karelia.ru'});
d.stats.totalPeople=Object.keys(P).length;d.stats.totalFamilies=Object.keys(F).length;d.stats.totalInquiries=d.inquiries.length;
})(window.FAMILY_DATA);
(function () {
  const BASE = window.FAMILY_DATA;
  // Old local snapshots contain the former base data as well as user edits.
  const previous = {'@I5115@':'ок. 1869–1870','@I5116@':'ок. 1871–1872'};
  // Clone mutable data and merge localStorage overrides
  const PEOPLE = JSON.parse(JSON.stringify(BASE.people));
  const FAMILIES = JSON.parse(JSON.stringify(BASE.families));
  const ARTIFACTS = BASE.artifacts;
  const TIMELINE = BASE.timeline;
  const PLACES = BASE.places;
  const ROUTES = BASE.routes || [];
  const CHAPTERS = BASE.chapters;
  let INQUIRIES = JSON.parse(JSON.stringify(BASE.inquiries || []));

  try {
    const savedPeople = JSON.parse(localStorage.getItem('rokin_custom_people') || '{}');
    Object.keys(savedPeople).forEach(k => { PEOPLE[k] = Object.assign(PEOPLE[k] || {}, savedPeople[k]); });
    const savedFams = JSON.parse(localStorage.getItem('rokin_custom_fams') || '{}');
    Object.keys(savedFams).forEach(k => { FAMILIES[k] = savedFams[k]; });
    const savedInq = JSON.parse(localStorage.getItem('rokin_custom_inquiries') || 'null');
    if (Array.isArray(savedInq) && savedInq.length) INQUIRIES = savedInq.concat(INQUIRIES.filter(i=>!savedInq.some(t=>t.id===i.id)));
  } catch (e) { console.warn('Storage load:', e); }

  for(const [id,date] of Object.entries(previous)){
    const person=PEOPLE[id],current=BASE.people[id];
    if(person.birthDate===date){person.birthDate=current.birthDate;person.birthYear=current.birthYear}
    if(person.name==='Матрона Семёновна Прохорова (Дудина)')person.name=current.name;
    if(person.story?.includes('~1894/1895')||person.story?.startsWith('Государственная крестьянка с. Кочелаево (23 года на свадьбе'))person.story=current.story;
    for(const k of ['children','spouses','sources','hypotheses'])person[k]=[...new Set([...(person[k]||[]),...current[k].filter(v=>k==='sources'||k==='hypotheses'||v.startsWith('@I_KO_'))])];
  }
  if(!FAMILIES['@F52@'].chil.includes('@I_KO_SE@'))FAMILIES['@F52@'].chil.push('@I_KO_SE@');
  if(!FAMILIES['@F52@'].marr?.date)FAMILIES['@F52@'].marr=BASE.families['@F52@'].marr;
  function saveCustomData() {
    localStorage.setItem('rokin_custom_people', JSON.stringify(PEOPLE));
    localStorage.setItem('rokin_custom_fams', JSON.stringify(FAMILIES));
  }
  function saveInquiries() {
    localStorage.setItem('rokin_custom_inquiries', JSON.stringify(INQUIRIES));
  }

  const BRANCH_META = {
    'root': { label: 'Центр древа', fill: '#2D4A3E', ink: '#FFFFFF' },
    'paternal-rokin': { label: 'Отцовская • Рокины', fill: '#C8D9E6', ink: '#264860' },
    'paternal-yumo': { label: 'Отцовская • Юмолайнены / Прохоровы', fill: '#CBE0CE', ink: '#2B5734' },
    'maternal-kochurov': { label: 'Материнская • Кочуровы / Чивелевы', fill: '#EDE0C8', ink: '#7A4F1E' },
    'maternal-bykov': { label: 'Материнская • Быковы / Мичковы / Сенькины', fill: '#EBD3CA', ink: '#7E3A28' },
    'maternal-shishkunov': { label: 'Материнская • Шишкуновы / Демидовы', fill: '#DFD4E6', ink: '#533666' },
    'other': { label: 'Боковая ветвь', fill: '#E6E2DA', ink: '#4A4A46' }
  };

  let state = {
    view: 'tree',
    treeMode: 'fan',
    centerId: BASE.rootId,
    maxGen: 10,
    mysteryMode: false,
    zoom: 1, panX: 0, panY: 0,
    selectedPersonId: null,
    drawerTab: 'story',
    dirBranch: 'all', dirQuery: '',
    artifactFilter: 'all',
    timelineBranch: 'all',
    inquiryFilter: 'all',
    mapEngine: 'osm',
    showRoutes: true,
    mapInitialized: false,
    mapInstance: null,
    routeLayer: null,
    markers: {},
    scanZoom: 1,
    lightboxShowFacsimile: false
  };

  function updatePeopleCount() {
    document.getElementById('totalPeopleCount').textContent = Object.keys(PEOPLE).length;
  }

  // --- Navigation ---
  document.querySelectorAll('#mainNav .nav-pill').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  function switchView(viewName) {
    state.view = viewName;
    document.querySelectorAll('#mainNav .nav-pill').forEach(b => b.classList.toggle('active', b.dataset.view === viewName));
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + viewName));
    if (viewName === 'places') initMap();
    if (viewName === 'inquiries') renderInquiries();
  }

  // --- Tree Mode & Controls ---
  updatePeopleCount();
  document.querySelectorAll('#treeModeToggle .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.treeMode = btn.dataset.mode;
      document.querySelectorAll('#treeModeToggle .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.getElementById('fanViewport').style.display = state.treeMode === 'fan' ? 'block' : 'none';
      document.getElementById('classicViewport').style.display = state.treeMode === 'classic' ? 'block' : 'none';
      document.getElementById('directoryViewport').style.display = state.treeMode === 'directory' ? 'block' : 'none';
      document.getElementById('genPickerWrap').style.display = state.treeMode === 'fan' ? 'flex' : 'none';
      document.getElementById('branchLegend').style.display = state.treeMode === 'directory' ? 'none' : 'flex';
      if (state.treeMode === 'fan') renderFanChart();
      if (state.treeMode === 'classic') renderClassicTree();
      if (state.treeMode === 'directory') renderDirectory();
    });
  });

  document.querySelectorAll('.gen-picker .chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.maxGen = parseInt(btn.dataset.gen, 10);
      document.querySelectorAll('.gen-picker .chip-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderFanChart();
    });
  });

  document.getElementById('mysteryToggleBtn').addEventListener('click', e => {
    state.mysteryMode = !state.mysteryMode;
    e.currentTarget.classList.toggle('active', state.mysteryMode);
    if (state.treeMode === 'fan') renderFanChart();
    if (state.treeMode === 'classic') renderClassicTree();
  });

  document.getElementById('resetCenterBtn').addEventListener('click', () => {
    state.centerId = BASE.rootId;
    document.getElementById('resetCenterBtn').style.display = 'none';
    renderFanChart();
    if (state.treeMode === 'classic') renderClassicTree();
  });

  // --- Pan & Zoom for Fan Chart ---
  const fanRoot = document.getElementById('fanRoot');
  const fanViewport = document.getElementById('fanViewport');
  function applyTransform() {
    document.getElementById('zoomResetBtn').textContent=Math.round(100*state.zoom)+'%';
    fanRoot.setAttribute('transform', `translate(${state.panX}, ${state.panY}) scale(${state.zoom})`);
  }
  document.getElementById('zoomInBtn').addEventListener('click', () => { state.zoom = Math.min(9, state.zoom * 1.18); applyTransform(); });
  document.getElementById('zoomOutBtn').addEventListener('click', () => { state.zoom = Math.max(0.45, state.zoom / 1.18); applyTransform(); });
  document.getElementById('zoomResetBtn').addEventListener('click', () => { state.zoom = 1; state.panX = 0; state.panY = 0; applyTransform(); });

  let drag;
  const svgFan=document.getElementById('fanSvg');
  const point=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svgFan.getScreenCTM().inverse());
  svgFan.onpointerdown=e=>{drag={p:point(e),x:state.panX,y:state.panY}};
  svgFan.onpointermove=e=>{
    if(!drag)return;
    const p=point(e);
    if(Math.hypot(p.x-drag.p.x,p.y-drag.p.y)<5)return;
    svgFan.setPointerCapture(e.pointerId);
    state.panX=drag.x+p.x-drag.p.x;state.panY=drag.y+p.y-drag.p.y;applyTransform();
  };
  window.addEventListener('pointerup',()=>drag=null);
  svgFan.onpointercancel=()=>drag=null;
  svgFan.addEventListener('wheel',e=>{
    e.preventDefault();const p=point(e),z=Math.max(.45,Math.min(9,state.zoom*(e.deltaY<0?1.12:1/1.12)));
    state.panX=p.x-(p.x-state.panX)*z/state.zoom;state.panY=p.y-(p.y-state.panY)*z/state.zoom;
    state.zoom=z;applyTransform();
  },{passive:false});
  document.getElementById('findings').onclick=()=>{switchView('summary');document.getElementById('koch1892').scrollIntoView()};
  // --- Radial Fan Chart (SVG) ---
  function polarToCartesian(r, angleDeg) {
    const rad = (angleDeg - 90) * Math.PI / 180;
    return { x: r * Math.cos(rad), y: r * Math.sin(rad) };
  }
  function arcPath(rInner, rOuter, startAngle, endAngle) {
    const p1 = polarToCartesian(rOuter, startAngle);
    const p2 = polarToCartesian(rOuter, endAngle);
    const p3 = polarToCartesian(rInner, endAngle);
    const p4 = polarToCartesian(rInner, startAngle);
    const largeArc = (endAngle - startAngle) > 180 ? 1 : 0;
    return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)} A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)} Z`;
  }
  function collectAncestors(centerId, maxGen) {
    const nodes = [];
    function walk(id, gen, idx) {
      if (gen > maxGen || !id || !PEOPLE[id]) return;
      const p = PEOPLE[id];
      nodes.push({ id, person: p, gen, idx });
      if (gen < maxGen) {
        const famId = Object.keys(FAMILIES).find(fid => (FAMILIES[fid].chil || []).includes(id)) || null;
        if (famId) {
          const fam = FAMILIES[famId];
          if (fam.husb) walk(fam.husb, gen + 1, idx * 2);
          if (fam.wife) walk(fam.wife, gen + 1, idx * 2 + 1);
        } else if (p.parents && p.parents.length) {
          if (p.parents[0]) walk(p.parents[0], gen + 1, idx * 2);
          if (p.parents[1]) walk(p.parents[1], gen + 1, idx * 2 + 1);
        }
      }
    }
    walk(centerId, 0, 0);
    return nodes;
  }
  function shortName(fullName, maxLen) {
    if (!fullName || fullName === 'Имя неизвестно') return '?';
    const parts = fullName.split(' ');
    if (fullName.length <= maxLen) return fullName;
    if (parts.length >= 3) return parts[0] + ' ' + parts[2];
    return fullName.slice(0, maxLen - 1) + '…';
  }
  function isMystery(p) {
    return p.mystery || (p.hypotheses && p.hypotheses.length > 0) || p.name === 'Имя неизвестно';
  }

  function renderFanChart() {
    fanRoot.innerHTML = '';
    const SVG_NS = 'http://www.w3.org/2000/svg';
    const nodes = collectAncestors(state.centerId, state.maxGen);
    const actualMaxGen = Math.max(3, ...nodes.map(n => n.gen));
    const displayMaxGen = Math.min(state.maxGen, actualMaxGen);
    const ringRadii = [0, 78, 166, 251, 325, 387, 444, 496, 545, 590, 633, 673];
    const outerR = ringRadii[displayMaxGen + 1] || 966;
    const svg=document.getElementById('fanSvg');
    // Allocate wider sectors to lines with more known ancestors.
    const slots=new Map(nodes.map(n=>[n.gen+':'+n.idx,n]));
    const children=n=>[0,1].map(i=>slots.get((n.gen+1)+':'+(2*n.idx+i))).filter(Boolean);
    function weight(n){return n.weight=Math.max(1,children(n).reduce((a,b)=>a+weight(b),0));}
    if(!nodes.length)return;
    weight(nodes[0]);
    function spread(n,a,b){
      n.startA=a+.09;n.endA=b-.09;
      const kids=children(n);
      const total=kids.reduce((v,k)=>v+Math.sqrt(k.weight),0);
      let x=a;
      for(const k of kids){const y=x+(b-a)*Math.sqrt(k.weight)/total;spread(k,x,y);x=y}
    }
    spread(nodes[0],-103,103);
    const edges=nodes.flatMap(n=>[n.startA,n.endA].map(a=>polarToCartesian(ringRadii[n.gen+1],a).x));
    const left=Math.min(...edges)-38,right=Math.max(...edges)+38;
    svg.setAttribute('viewBox',[left,-outerR-25,right-left,Math.max(outerR+112,outerR+Math.max(...nodes.map(n=>polarToCartesian(ringRadii[n.gen+1],Math.max(Math.abs(n.startA),Math.abs(n.endA))).y))+50)].join(' '));
    nodes.forEach(node => {
      const p = node.person;
      const meta = BRANCH_META[p.branch] || BRANCH_META.other;
      const gEl = document.createElementNS(SVG_NS, 'g');
      let cls = 'fan-wedge';
      if (state.mysteryMode) {
        if (isMystery(p)) cls += ' mystery-hl';
        else if (node.gen > 0) cls += ' dimmed';
      }
      gEl.setAttribute('class', cls);
      const title=document.createElementNS(SVG_NS,'title');title.textContent=p.name+' '+(p.birthDate||'');gEl.append(title);
      gEl.setAttribute('tabindex','0');gEl.setAttribute('role','button');gEl.onkeydown=e=>{if(e.key==='Enter')openPersonDrawer(p.id)};
      gEl.addEventListener('click', () => openPersonDrawer(p.id));

      if (node.gen === 0) {
        const c = document.createElementNS(SVG_NS, 'circle');
        c.setAttribute('r', ringRadii[1] - 3);
        c.setAttribute('fill', '#2D4A3E');
        c.setAttribute('stroke', '#FAF8F4');
        c.setAttribute('stroke-width', '3');
        gEl.appendChild(c);

        const parts = p.name.split(' ');
        const t1 = document.createElementNS(SVG_NS, 'text');
        t1.setAttribute('y', -6); t1.setAttribute('text-anchor', 'middle');
        t1.setAttribute('fill', '#FFFFFF'); t1.setAttribute('font-size', '13.5');
        t1.setAttribute('font-family', 'Cormorant Garamond, Georgia, serif'); t1.setAttribute('font-weight', '700');
        t1.textContent = parts.slice(0, 2).join(' ');
        gEl.appendChild(t1);

        const t2 = document.createElementNS(SVG_NS, 'text');
        t2.setAttribute('y', 12); t2.setAttribute('text-anchor', 'middle');
        t2.setAttribute('fill', '#DCE8E2'); t2.setAttribute('font-size', '12.5');
        t2.setAttribute('font-family', 'Cormorant Garamond, Georgia, serif');
        t2.textContent = parts[2] || (p.birthYear ? 'р. ' + p.birthYear : '');
        gEl.appendChild(t2);
      } else {
        const ang = node;
        if (!ang) return;
        const { startA, endA } = ang;
        const rIn = ringRadii[node.gen] + 2;
        const rOut = ringRadii[node.gen + 1] - 2;

        const path = document.createElementNS(SVG_NS, 'path');
        path.setAttribute('d', arcPath(rIn, rOut, startA, endA));
        path.setAttribute('fill', meta.fill);
        path.setAttribute('stroke', '#faf9f4');
        path.setAttribute('stroke-width', node.gen >= 5 ? '1.8' : '1.5');
        gEl.appendChild(path);

        const midA = (startA + endA) / 2;
        const midR = (rIn + rOut) / 2;
        const pos = polarToCartesian(midR, midA);
        const textG = document.createElementNS(SVG_NS, 'g');
        let rot=midA>90?midA-180:midA< -90?midA+180:midA;
        textG.setAttribute('transform', `translate(${pos.x.toFixed(1)}, ${pos.y.toFixed(1)}) rotate(${rot.toFixed(1)})`);

        const fontSize = node.gen <= 2 ? 12 : node.gen === 3 ? 10.5 : node.gen === 4 ? 9.5 : 11.5;
        const maxLen = node.gen <= 2 ? 22 : node.gen === 3 ? 18 : node.gen === 4 ? 15 : 22;
        const label = document.createElementNS(SVG_NS, 'text');
        label.setAttribute('class', 'fan-label');
        label.setAttribute('text-anchor', 'middle'); label.setAttribute('dominant-baseline', 'central');
        label.setAttribute('y', p.birthYear || p.deathYear ? -6.5 : 0);
        label.setAttribute('fill', meta.ink); label.setAttribute('font-size', fontSize);
        const span=(endA-startA)*Math.PI/180*rIn;
        label.textContent=shortName(p.name,maxLen);
        const size=Math.min(18,span/(label.textContent.length*.63));
        label.setAttribute('font-size',size);
        if(size<8){label.textContent=p.name.split(' ')[0];label.setAttribute('font-size',Math.min(10,span/(label.textContent.length*.65)))}
        if(span<34)textG.style.display='none';
        textG.appendChild(label);

        if (p.birthYear || p.deathYear) {
          const yr = document.createElementNS(SVG_NS, 'text');
          yr.setAttribute('class', 'fan-sublabel');
          yr.setAttribute('text-anchor', 'middle'); yr.setAttribute('dominant-baseline', 'central');
          yr.setAttribute('y', 7.5); yr.setAttribute('fill', meta.ink);
          yr.setAttribute('font-size', Math.max(8, fontSize - 1.5));
          yr.textContent = `${p.birthYear || '?'}–${p.deathYear || ''}`.replace(/–$/, '');
          textG.appendChild(yr);
        }

        if (state.mysteryMode && isMystery(p)) {
          const hPos = polarToCartesian(rOut - 8, midA);
          const dot = document.createElementNS(SVG_NS, 'circle');
          dot.setAttribute('cx', hPos.x.toFixed(1)); dot.setAttribute('cy', hPos.y.toFixed(1));
          dot.setAttribute('r', '4'); dot.setAttribute('fill', '#8C4A32');
          gEl.appendChild(dot);
        }
        gEl.appendChild(textG);
      }
      fanRoot.appendChild(gEl);
    });
    applyTransform();
  }

  // --- Famytale-Style Interactive Branching Family Tree (Pan/Zoom + SVG Connectors) ---
  function getSiblings(id) {
    const p = PEOPLE[id];
    if (!p || !p.parents.length) return [];
    const sibs = new Set();
    p.parents.forEach(pid => {
      if (PEOPLE[pid]) (PEOPLE[pid].children || []).forEach(c => { if (c !== id) sibs.add(c); });
    });
    return Array.from(sibs);
  }

  const famState = { scope: 'all', scale: 0.72, tx: 60, ty: 40, dragging: false, sx: 0, sy: 0, initialized: false, posMap: {}, worldW: 2000, worldH: 1200 };

  function applyFamTransform() {
    const world = document.getElementById('famWorld');
    if (world) world.style.transform = `translate(${famState.tx}px, ${famState.ty}px) scale(${famState.scale})`;
  }

  function fitFamTree() {
    const stage = document.getElementById('famStage');
    if (!stage || !famState.worldW) return;
    const sw = stage.clientWidth || 1100;
    const sh = stage.clientHeight || 650;
    const s = Math.min(0.95, Math.max(0.22, Math.min((sw - 60) / famState.worldW, (sh - 60) / famState.worldH)));
    famState.scale = s;
    famState.tx = Math.max(24, (sw - famState.worldW * s) / 2);
    famState.ty = 24;
    applyFamTransform();
  }

  function centerFamOn(personId) {
    const stage = document.getElementById('famStage');
    const pos = famState.posMap[personId];
    if (!stage || !pos) { fitFamTree(); return; }
    const sw = stage.clientWidth || 1100;
    const sh = stage.clientHeight || 650;
    famState.scale = 0.88;
    famState.tx = sw / 2 - (pos.x + 93) * famState.scale;
    famState.ty = sh / 2 - (pos.y + 38) * famState.scale;
    applyFamTransform();
  }

  function initFamControls() {
    if (famState.initialized) return;
    famState.initialized = true;
    const stage = document.getElementById('famStage');
    stage.addEventListener('mousedown', e => {
      if (e.target.closest('.fam-card') || e.target.closest('.zoom-controls')) return;
      famState.dragging = true;
      famState.sx = e.clientX - famState.tx;
      famState.sy = e.clientY - famState.ty;
      stage.classList.add('dragging');
    });
    window.addEventListener('mousemove', e => {
      if (!famState.dragging) return;
      famState.tx = e.clientX - famState.sx;
      famState.ty = e.clientY - famState.sy;
      applyFamTransform();
    });
    window.addEventListener('mouseup', () => {
      famState.dragging = false;
      stage.classList.remove('dragging');
    });
    stage.addEventListener('wheel', e => {
      e.preventDefault();
      const rect = stage.getBoundingClientRect();
      const mx = e.clientX - rect.left, my = e.clientY - rect.top;
      const oldS = famState.scale;
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      famState.scale = Math.max(0.18, Math.min(1.6, oldS * factor));
      famState.tx = mx - (mx - famState.tx) * (famState.scale / oldS);
      famState.ty = my - (my - famState.ty) * (famState.scale / oldS);
      applyFamTransform();
    }, { passive: false });

    document.getElementById('famZoomInBtn').addEventListener('click', () => { famState.scale = Math.min(1.6, famState.scale * 1.18); applyFamTransform(); });
    document.getElementById('famZoomOutBtn').addEventListener('click', () => { famState.scale = Math.max(0.18, famState.scale * 0.84); applyFamTransform(); });
    document.getElementById('famFitBtn').addEventListener('click', fitFamTree);
    document.getElementById('famCenterSergeyBtn').addEventListener('click', () => centerFamOn(state.centerId || BASE.rootId));

    document.querySelectorAll('#famScopeGroup .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        famState.scope = btn.dataset.scope;
        document.querySelectorAll('#famScopeGroup .chip-btn').forEach(b => b.classList.toggle('active', b === btn));
        renderClassicTree();
      });
    });
  }

  function renderClassicTree() {
    initFamControls();
    const allIds = Object.keys(PEOPLE);
    let scopeIds = new Set();

    if (famState.scope === 'all') {
      allIds.forEach(id => scopeIds.add(id));
    } else if (famState.scope === 'paternal') {
      allIds.forEach(id => {
        const b = PEOPLE[id].branch;
        if (b === 'root' || b === 'paternal-rokin' || b === 'paternal-yumo') scopeIds.add(id);
      });
    } else if (famState.scope === 'maternal') {
      allIds.forEach(id => {
        const b = PEOPLE[id].branch;
        if (b === 'root' || b === 'maternal-kochurov' || b === 'maternal-bykov' || b === 'maternal-shishkunov') scopeIds.add(id);
      });
    } else if (famState.scope === 'pulkovo') {
      // Descendants of Evsey [Pechenov] (@I_PECH_EV@) + spouses
      const q = ['@I_PECH_EV@'];
      while (q.length) {
        const cur = q.shift();
        if (!cur || !PEOPLE[cur] || scopeIds.has(cur)) continue;
        scopeIds.add(cur);
        (PEOPLE[cur].spouses || []).forEach(sp => { if (PEOPLE[sp]) scopeIds.add(sp); });
        (PEOPLE[cur].children || []).forEach(ch => q.push(ch));
      }
      // Also include Sergey & Elena if reachable
      ['@I51@', '@I53@', '@I54@', '@I597@', '@I598@'].forEach(id => { if (PEOPLE[id]) scopeIds.add(id); });
    }

    // 1. Compute exact generation level for every person in scope using BFS from root
    const genMap = {};
    const seed = scopeIds.has(BASE.rootId) ? BASE.rootId : Array.from(scopeIds)[0];
    const queue = [seed];
    genMap[seed] = 0;
    while (queue.length) {
      const id = queue.shift();
      const g = genMap[id];
      const p = PEOPLE[id];
      if (!p) continue;
      (p.parents || []).forEach(pid => { if (scopeIds.has(pid) && genMap[pid] === undefined) { genMap[pid] = g - 1; queue.push(pid); } });
      (p.spouses || []).forEach(sid => { if (scopeIds.has(sid) && genMap[sid] === undefined) { genMap[sid] = g; queue.push(sid); } });
      (p.children || []).forEach(cid => { if (scopeIds.has(cid) && genMap[cid] === undefined) { genMap[cid] = g + 1; queue.push(cid); } });
    }
    // Keep only connected people in scope
    const connIds = Array.from(scopeIds).filter(id => genMap[id] !== undefined);
    const minGen = Math.min(...connIds.map(id => genMap[id]));
    const maxGen = Math.max(...connIds.map(id => genMap[id]));
    connIds.forEach(id => { genMap[id] -= minGen; });
    const numGens = maxGen - minGen + 1;

    // 2. Group people at each generation into Family Units (couples side-by-side, or singles)
    const CARD_W = 186, CARD_H = 74, COUPLE_GAP = 22, UNIT_GAP = 32, ROW_H = 148, PAD_X = 130, PAD_Y = 48;
    const unitsByGen = Array.from({ length: numGens }, () => []);
    const assigned = new Set();

    // Helper: branch sort key so paternal & maternal stay cleanly separated
    const branchOrder = { 'maternal-kochurov': 0, 'maternal-bykov': 1, 'maternal-shishkunov': 2, 'root': 3, 'paternal-rokin': 4, 'paternal-yumo': 5, 'other': 6 };

    for (let g = 0; g < numGens; g++) {
      const members = connIds.filter(id => genMap[id] === g).sort((a, b) => {
        const ba = branchOrder[PEOPLE[a].branch] ?? 6, bb = branchOrder[PEOPLE[b].branch] ?? 6;
        if (ba !== bb) return ba - bb;
        return (PEOPLE[a].birthYear || '9999').localeCompare(PEOPLE[b].birthYear || '9999');
      });
      members.forEach(id => {
        if (assigned.has(id)) return;
        const p = PEOPLE[id];
        const sp = (p.spouses || []).find(s => genMap[s] === g && !assigned.has(s));
        if (sp) {
          const left = p.sex === 'F' && PEOPLE[sp].sex !== 'F' ? sp : id;
          const right = left === id ? sp : id;
          assigned.add(left); assigned.add(right);
          unitsByGen[g].push({ members: [left, right], w: CARD_W * 2 + COUPLE_GAP, x: 0 });
        } else {
          assigned.add(id);
          unitsByGen[g].push({ members: [id], w: CARD_W, x: 0 });
        }
      });
    }

    // 3. Initial X placement + 3 passes of parent/child barycenter alignment (zero overlaps!)
    const posMap = {};
    function placeRow(g) {
      let cx = PAD_X;
      unitsByGen[g].forEach(u => {
        u.x = cx;
        u.members.forEach((m, idx) => {
          posMap[m] = { x: u.x + idx * (CARD_W + COUPLE_GAP), y: PAD_Y + g * ROW_H };
        });
        cx += u.w + UNIT_GAP;
      });
    }
    for (let g = 0; g < numGens; g++) placeRow(g);

    for (let pass = 0; pass < 3; pass++) {
      // Top-down: sort each row by average parent X
      for (let g = 1; g < numGens; g++) {
        unitsByGen[g].forEach(u => {
          const pxs = [];
          u.members.forEach(m => (PEOPLE[m].parents || []).forEach(pid => { if (posMap[pid]) pxs.push(posMap[pid].x + CARD_W / 2); }));
          u.sortKey = pxs.length ? pxs.reduce((a, b) => a + b, 0) / pxs.length : (u.x + u.w / 2);
        });
        unitsByGen[g].sort((a, b) => a.sortKey - b.sortKey);
        // Push towards desired parent X without overlapping
        let cursor = PAD_X;
        unitsByGen[g].forEach(u => {
          const desired = u.sortKey - u.w / 2;
          u.x = Math.max(cursor, desired);
          u.members.forEach((m, idx) => { posMap[m] = { x: u.x + idx * (CARD_W + COUPLE_GAP), y: PAD_Y + g * ROW_H }; });
          cursor = u.x + u.w + UNIT_GAP;
        });
      }
      // Bottom-up: center parents over their children where possible
      for (let g = numGens - 2; g >= 0; g--) {
        unitsByGen[g].forEach(u => {
          const cxs = [];
          u.members.forEach(m => (PEOPLE[m].children || []).forEach(cid => { if (posMap[cid]) cxs.push(posMap[cid].x + CARD_W / 2); }));
          u.sortKey = cxs.length ? cxs.reduce((a, b) => a + b, 0) / cxs.length : (u.x + u.w / 2);
        });
        unitsByGen[g].sort((a, b) => a.sortKey - b.sortKey);
        let cursor = PAD_X;
        unitsByGen[g].forEach(u => {
          const desired = u.sortKey - u.w / 2;
          u.x = Math.max(cursor, desired);
          u.members.forEach((m, idx) => { posMap[m] = { x: u.x + idx * (CARD_W + COUPLE_GAP), y: PAD_Y + g * ROW_H }; });
          cursor = u.x + u.w + UNIT_GAP;
        });
      }
    }

    let maxX = 800;
    Object.values(posMap).forEach(pt => { if (pt.x + CARD_W + 100 > maxX) maxX = pt.x + CARD_W + 100; });
    const worldH = PAD_Y + numGens * ROW_H + 80;
    famState.posMap = posMap;
    famState.worldW = maxX;
    famState.worldH = worldH;

    // 4. Draw orthogonal SVG family connectors (marriages + parent-to-children buses)
    const svg = document.getElementById('famEdgesSvg');
    svg.setAttribute('width', maxX);
    svg.setAttribute('height', worldH);
    let pathsHtml = '';

    // Marriage lines
    for (let g = 0; g < numGens; g++) {
      unitsByGen[g].forEach(u => {
        if (u.members.length === 2) {
          const a = posMap[u.members[0]], b = posMap[u.members[1]];
          const y = a.y + CARD_H / 2;
          const x1 = a.x + CARD_W, x2 = b.x, mx = (x1 + x2) / 2;
          pathsHtml += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#C5A059" stroke-width="2.2" />`;
          pathsHtml += `<circle cx="${mx}" cy="${y}" r="5" fill="#FFFDF9" stroke="#C5A059" stroke-width="1.6" />`;
        }
      });
    }

    // Parent -> Children orthogonal buses grouped by family
    const famMap = new Map();
    connIds.forEach(cid => {
      const prs = (PEOPLE[cid].parents || []).filter(pid => posMap[pid]).sort();
      if (!prs.length) return;
      const key = prs.join('|');
      if (!famMap.has(key)) famMap.set(key, { parents: prs, children: [] });
      famMap.get(key).children.push(cid);
    });

    let busIdx = 0;
    famMap.forEach(({ parents, children }) => {
      const p1 = posMap[parents[0]];
      const p2 = parents[1] ? posMap[parents[1]] : null;
      const startX = p2 ? ((p1.x + CARD_W + p2.x) / 2) : (p1.x + CARD_W / 2);
      const startY = p2 ? (p1.y + CARD_H / 2 + 5) : (p1.y + CARD_H);
      const cPoints = children.map(cid => ({ x: posMap[cid].x + CARD_W / 2, y: posMap[cid].y }));
      const minChildY = Math.min(...cPoints.map(c => c.y));
      // Slight vertical stagger so parallel sibling buses never overlap!
      const stagger = ((busIdx++ % 5) - 2) * 5;
      const busY = Math.min(minChildY - 22, startY + 34) + stagger;
      const bm = BRANCH_META[PEOPLE[parents[0]].branch] || BRANCH_META.other;
      const col = bm.ink;

      // Vertical stem from parent/couple down to busY
      pathsHtml += `<path d="M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${startX.toFixed(1)} ${busY.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.8" opacity="0.62" />`;
      // Horizontal bus connecting startX and all children X
      const xs = [startX, ...cPoints.map(c => c.x)];
      const minBusX = Math.min(...xs), maxBusX = Math.max(...xs);
      pathsHtml += `<path d="M ${minBusX.toFixed(1)} ${busY.toFixed(1)} L ${maxBusX.toFixed(1)} ${busY.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.8" opacity="0.62" />`;
      // Vertical stems down to each child
      cPoints.forEach(cp => {
        pathsHtml += `<path d="M ${cp.x.toFixed(1)} ${busY.toFixed(1)} L ${cp.x.toFixed(1)} ${cp.y.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.8" opacity="0.62" />`;
      });
    });
    svg.innerHTML = pathsHtml;

    // 5. Render Generation Labels & Famytale-style Person Cards
    const layer = document.getElementById('famNodesLayer');
    layer.style.width = maxX + 'px';
    layer.style.height = worldH + 'px';
    let nodesHtml = '';

    const sergeyGen = genMap[BASE.rootId] ?? (numGens - 1);
    for (let g = 0; g < numGens; g++) {
      const diff = sergeyGen - g;
      const lbl = diff === 0 ? 'Поколение Сергея' : diff > 0 ? `Поколение +${diff}` : `Поколение ${diff}`;
      nodesHtml += `<div class="fam-gen-label" style="top:${PAD_Y + g * ROW_H + 24}px">${lbl}</div>`;
    }

    connIds.forEach(id => {
      const p = PEOPLE[id];
      const pt = posMap[id];
      const bm = BRANCH_META[p.branch] || BRANCH_META.other;
      const yrs = [p.birthYear, p.deathYear].filter(Boolean).join('–');
      const savedPhoto = localStorage.getItem('rokin_photo_' + id);
      const isFoc = id === (state.centerId || BASE.rootId);
      const isMyst = state.mysteryMode && isMystery(p);
      const avatarBg = p.sex === 'F' ? '#8C4A32' : bm.ink;
      const initials = (p.name || '?').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
      nodesHtml += `
        <div class="fam-card${isFoc ? ' is-focus' : ''}${isMyst ? ' is-mystery' : ''}" data-id="${id}" style="left:${pt.x.toFixed(1)}px; top:${pt.y.toFixed(1)}px; border-top-color:${bm.ink}">
          ${p.status === 'hypothesis' ? '<span class="fam-badge hyp">Гипотеза</span>' : ''}
          <div class="fam-card-top">
            <div class="fam-avatar" style="background:${avatarBg}">${savedPhoto ? `<img src="${savedPhoto}" alt="" />` : initials}</div>
            <div class="fam-name">${p.name}</div>
          </div>
          <div class="fam-meta">${yrs || 'Даты уточняются'}${p.birthPlace ? ' • ' + p.birthPlace : ''}</div>
        </div>
      `;
    });
    layer.innerHTML = nodesHtml;
    layer.querySelectorAll('.fam-card').forEach(card => {
      card.addEventListener('click', () => openPersonDrawer(card.dataset.id));
    });

    if (famState.scope === 'all') centerFamOn(state.centerId || BASE.rootId);
    else fitFamTree();
  }

  // --- Directory View ---
  document.getElementById('dirSearchInput').addEventListener('input', e => { state.dirQuery = e.target.value.trim().toLowerCase(); renderDirectory(); });
  document.querySelectorAll('#dirBranchChips .chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.dirBranch = btn.dataset.branch;
      document.querySelectorAll('#dirBranchChips .chip-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderDirectory();
    });
  });
  function renderDirectory() {
    const grid = document.getElementById('directoryGrid');
    const list = Object.values(PEOPLE).filter(p => {
      if (state.dirBranch !== 'all' && p.branch !== state.dirBranch) return false;
      if (state.dirQuery) {
        const hay = `${p.name} ${p.birthPlace} ${p.deathPlace} ${p.birthDate} ${p.story}`.toLowerCase();
        if (!hay.includes(state.dirQuery)) return false;
      }
      return true;
    }).sort((a, b) => ((b.story ? 2 : 0) + (b.hypotheses?.length ? 1 : 0)) - ((a.story ? 2 : 0) + (a.hypotheses?.length ? 1 : 0)) || a.name.localeCompare(b.name, 'ru'));

    grid.innerHTML = list.map(p => {
      const bm = BRANCH_META[p.branch] || BRANCH_META.other;
      const dates = [p.birthDate ? 'р. ' + p.birthDate : '', p.deathDate ? 'ум. ' + p.deathDate : ''].filter(Boolean).join(' • ');
      return `
        <div class="person-card" data-id="${p.id}">
          <div class="person-card-top"><h4>${p.name}</h4><span class="dot" style="background:${bm.ink}; margin-top:6px;"></span></div>
          <div class="meta">${dates || bm.label}</div>
          ${p.birthPlace ? `<div class="meta">📍 ${p.birthPlace}</div>` : ''}
          ${p.hypotheses?.length ? `<div class="hyp-dot">● Есть архивные гипотезы (${p.hypotheses.length})</div>` : ''}
        </div>
      `;
    }).join('');
    grid.querySelectorAll('.person-card').forEach(c => c.addEventListener('click', () => openPersonDrawer(c.dataset.id)));
  }

  // --- Person Slide-Over Drawer + Avatar Photo Upload ---
  const drawer = document.getElementById('personDrawer');
  const backdrop = document.getElementById('drawerBackdrop');

  function getInitials(name) {
    return (name || '?').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  }

  function openPersonDrawer(id) {
    const p = PEOPLE[id];
    if (!p) return;
    state.selectedPersonId = id;
    const bm = BRANCH_META[p.branch] || BRANCH_META.other;
    const badge = document.getElementById('drawerBranchBadge');
    badge.textContent = bm.label; badge.style.background = bm.fill; badge.style.color = bm.ink;

    const savedPhoto = localStorage.getItem('rokin_photo_' + id);
    const imgEl = document.getElementById('drawerAvatarImg');
    const initEl = document.getElementById('drawerAvatarInitials');
    if (savedPhoto) { imgEl.src = savedPhoto; imgEl.style.display = 'block'; initEl.style.display = 'none'; }
    else { imgEl.style.display = 'none'; initEl.style.display = 'block'; initEl.textContent = getInitials(p.name); }

    document.getElementById('drawerName').textContent = p.name;
    const lines = [];
    if (p.birthDate || p.birthPlace) lines.push(`Рождение: ${[p.birthDate, p.birthPlace].filter(Boolean).join(', ')}`);
    if (p.deathDate || p.deathPlace) lines.push(`Уход: ${[p.deathDate, p.deathPlace].filter(Boolean).join(', ')}`);
    if (p.occu) lines.push(`Деятельность: ${p.occu}`);
    document.getElementById('drawerDates').innerHTML = lines.join('<br>') || 'Даты уточняются в архивах';

    drawer.classList.add('open');
    backdrop.classList.add('open');
    renderDrawerTab();
  }

  document.getElementById('personPhotoInput').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file || !state.selectedPersonId) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const size = 220; canvas.width = size; canvas.height = size;
        const ctx = canvas.getContext('2d');
        const min = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - min)/2, (img.height - min)/2, min, min, 0, 0, size, size);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        localStorage.setItem('rokin_photo_' + state.selectedPersonId, dataUrl);
        openPersonDrawer(state.selectedPersonId);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  function closeDrawer() { drawer.classList.remove('open'); backdrop.classList.remove('open'); }
  document.getElementById('closeDrawerBtn').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  document.getElementById('drawerCenterBtn').addEventListener('click', () => {
    if (!state.selectedPersonId) return;
    state.centerId = state.selectedPersonId;
    document.getElementById('resetCenterBtn').style.display = state.centerId === BASE.rootId ? 'none' : 'inline-block';
    switchView('tree');
    renderFanChart();
    if (state.treeMode === 'classic') renderClassicTree();
    closeDrawer();
  });

  document.getElementById('drawerEditBtn').addEventListener('click', () => {
    if (state.selectedPersonId) openEditModal(state.selectedPersonId);
  });

  document.querySelectorAll('#drawerTabs .dtab').forEach(tab => {
    tab.addEventListener('click', () => {
      state.drawerTab = tab.dataset.tab;
      document.querySelectorAll('#drawerTabs .dtab').forEach(t => t.classList.toggle('active', t === tab));
      renderDrawerTab();
    });
  });

  function renderDrawerTab() {
    const p = PEOPLE[state.selectedPersonId];
    const body = document.getElementById('drawerBody');
    if (!p) return;

    if (state.drawerTab === 'story') {
      let html = p.story
        ? `<div style="margin-bottom:10px;"><span class="badge badge-confirmed">Подтверждённые сведения</span></div><p>${p.story}</p>`
        : `<p style="color:var(--ink-muted)">Биография ещё не заполнена. Нажмите «✎ Редактировать», чтобы добавить сведения.</p>`;
      (p.hypotheses || []).forEach(h => { html += `<div class="callout-hyp"><strong>Исследовательская гипотеза / зацепка</strong>${h}</div>`; });
      const relInq = INQUIRIES.filter(q => (q.people || []).includes(p.id));
      if (relInq.length) {
        html += `<h4 style="font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:var(--ink-muted);margin:16px 0 8px;">Активные архивные запросы</h4>`;
        html += relInq.map(q => `<div class="source-li">✉ <strong>${q.archive}</strong> (${q.date}) — ${q.topic}</div>`).join('');
      }
      body.innerHTML = html;
    } else if (state.drawerTab === 'family') {
      const renderGroup = (title, ids) => {
        if (!ids || !ids.length) return '';
        return `<div class="rel-group"><h4>${title}</h4>` + ids.map(rid => {
          const r = PEOPLE[rid]; if (!r) return '';
          return `<button class="rel-btn" data-id="${rid}"><span>${r.name}</span><span style="font-size:12px;color:var(--ink-muted)">${r.birthYear || ''} →</span></button>`;
        }).join('') + `</div>`;
      };
      const sibs = getSiblings(p.id);
      body.innerHTML = renderGroup('Родители', p.parents) + renderGroup('Супруг / Супруга', p.spouses) + renderGroup('Братья и сёстры', sibs) + renderGroup('Дети', p.children) || '<p style="color:var(--ink-muted)">Связи не указаны.</p>';
      body.querySelectorAll('.rel-btn').forEach(b => b.addEventListener('click', () => openPersonDrawer(b.dataset.id)));
    } else if (state.drawerTab === 'sources') {
      const linkedArts = ARTIFACTS.filter(a => a.people.includes(p.id));
      let html = (p.sources || []).map(s => `<div class="source-li">📄 ${s}</div>`).join('');
      if (linkedArts.length) {
        html += `<h4 style="font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:var(--ink-muted);margin:16px 0 8px;">Связанные артефакты</h4>`;
        html += linkedArts.map(a => `<button class="rel-btn art-jump" data-art="${a.id}"><span>${a.title}</span><span>Открыть →</span></button>`).join('');
      }
      body.innerHTML = html;
      body.querySelectorAll('.art-jump').forEach(b => b.addEventListener('click', () => {
        const art = ARTIFACTS.find(x => x.id === b.dataset.art);
        if (art) openLightbox(art);
      }));
    } else if (state.drawerTab === 'notes') {
      const key = 'rokin_note_' + p.id;
      const saved = localStorage.getItem(key) || '';
      body.innerHTML = `
        <p style="font-size:12.5px;color:var(--ink-muted);margin-bottom:10px;">Личные заметки сохраняются автоматически.</p>
        <textarea id="personNoteArea" class="note-area" placeholder="Запишите воспоминания родных...">${saved}</textarea>
        <div id="noteSavedMsg" style="font-size:12px;color:var(--accent);margin-top:8px;opacity:0;transition:.2s;">✓ Сохранено</div>
      `;
      const area = document.getElementById('personNoteArea');
      area.addEventListener('input', () => {
        localStorage.setItem(key, area.value);
        const msg = document.getElementById('noteSavedMsg');
        msg.style.opacity = '1'; setTimeout(() => { msg.style.opacity = '0'; }, 1200);
      });
    }
  }

  // --- Add / Edit Person Modal & GEDCOM Export ---
  const editModal = document.getElementById('editModal');
  function openEditModal(editId) {
    const sel = document.getElementById('epRelTarget');
    sel.innerHTML = '<option value="">— без привязки —</option>' + Object.values(PEOPLE).sort((a,b) => a.name.localeCompare(b.name, 'ru')).map(p => `<option value="${p.id}">${p.name}</option>`).join('');
    if (editId && PEOPLE[editId]) {
      const p = PEOPLE[editId];
      document.getElementById('editModalTitle').textContent = 'Редактировать персону';
      document.getElementById('epId').value = p.id;
      document.getElementById('epName').value = p.name;
      document.getElementById('epSex').value = p.sex === 'F' ? 'F' : 'M';
      document.getElementById('epBranch').value = p.branch in BRANCH_META && p.branch !== 'root' ? p.branch : 'maternal-kochurov';
      document.getElementById('epBirthDate').value = p.birthDate || '';
      document.getElementById('epBirthPlace').value = p.birthPlace || '';
      document.getElementById('epDeathDate').value = p.deathDate || '';
      document.getElementById('epDeathPlace').value = p.deathPlace || '';
      document.getElementById('epStory').value = p.story || '';
      document.getElementById('epRelationWrap').style.display = 'none';
    } else {
      document.getElementById('editModalTitle').textContent = 'Добавить родственника';
      document.getElementById('editPersonForm').reset();
      document.getElementById('epId').value = '';
      document.getElementById('epRelationWrap').style.display = 'grid';
      if (state.selectedPersonId) sel.value = state.selectedPersonId;
    }
    editModal.classList.add('open');
  }
  function closeEditModal() { editModal.classList.remove('open'); }
  document.getElementById('addPersonGlobalBtn').addEventListener('click', () => openEditModal(null));
  document.getElementById('closeEditModalBtn').addEventListener('click', closeEditModal);
  document.getElementById('cancelEditBtn').addEventListener('click', closeEditModal);

  document.getElementById('editPersonForm').addEventListener('submit', e => {
    e.preventDefault();
    const existingId = document.getElementById('epId').value;
    const id = existingId || ('@I_NEW_' + Date.now() + '@');
    const bDate = document.getElementById('epBirthDate').value.trim();
    const dDate = document.getElementById('epDeathDate').value.trim();
    const yr = s => (s.match(/\d{4}/) || [''])[0];

    const p = PEOPLE[id] || { id, parents: [], spouses: [], children: [], sources: ['Добавлено вручную в семейном архиве'], hypotheses: [] };
    p.name = document.getElementById('epName').value.trim();
    p.sex = document.getElementById('epSex').value;
    p.branch = document.getElementById('epBranch').value;
    p.birthDate = bDate; p.birthYear = yr(bDate);
    p.birthPlace = document.getElementById('epBirthPlace').value.trim();
    p.deathDate = dDate; p.deathYear = yr(dDate);
    p.deathPlace = document.getElementById('epDeathPlace').value.trim();
    p.story = document.getElementById('epStory').value.trim();
    PEOPLE[id] = p;

    if (!existingId) {
      const targetId = document.getElementById('epRelTarget').value;
      const relType = document.getElementById('epRelType').value;
      if (targetId && PEOPLE[targetId]) {
        const t = PEOPLE[targetId];
        if (relType === 'parent') {
          if (!t.parents.includes(id)) t.parents.push(id);
          if (!p.children.includes(targetId)) p.children.push(targetId);
        } else if (relType === 'child') {
          if (!t.children.includes(id)) t.children.push(id);
          if (!p.parents.includes(targetId)) p.parents.push(targetId);
        } else if (relType === 'spouse') {
          if (!t.spouses.includes(id)) t.spouses.push(id);
          if (!p.spouses.includes(targetId)) p.spouses.push(targetId);
        }
      }
    }
    saveCustomData();
    updatePeopleCount();
    closeEditModal();
    renderFanChart();
    if (state.treeMode === 'classic') renderClassicTree();
    if (state.treeMode === 'directory') renderDirectory();
    openPersonDrawer(id);
  });

  // Export GEDCOM (.ged)
  document.getElementById('exportGedcomBtn').addEventListener('click', () => {
    const lines = ['0 HEAD', '1 SOUR ROKINY_TREE', '1 GEDC', '2 VERS 5.5.1', '2 FORM LINEAGE-LINKED', '1 CHAR UTF-8'];
    Object.values(PEOPLE).forEach(p => {
      lines.push(`0 ${p.id} INDI`);
      const parts = p.name.split(' ');
      const gedName = parts.length > 1 ? `${parts.slice(0, -1).join(' ')} /${parts[parts.length - 1]}/` : p.name;
      lines.push(`1 NAME ${gedName}`);
      if (p.sex === 'M' || p.sex === 'F') lines.push(`1 SEX ${p.sex}`);
      if (p.birthDate || p.birthPlace) {
        lines.push('1 BIRT');
        if (p.birthDate) lines.push(`2 DATE ${p.birthDate}`);
        if (p.birthPlace) lines.push(`2 PLAC ${p.birthPlace}`);
      }
      if (p.deathDate || p.deathPlace) {
        lines.push('1 DEAT');
        if (p.deathDate) lines.push(`2 DATE ${p.deathDate}`);
        if (p.deathPlace) lines.push(`2 PLAC ${p.deathPlace}`);
      }
      if (p.story) lines.push(`1 NOTE ${p.story.replace(/\r?\n/g, ' ')}`);
    });
    Object.values(FAMILIES).forEach(f => {
      lines.push(`0 ${f.id} FAM`);
      if (f.husb) lines.push(`1 HUSB ${f.husb}`);
      if (f.wife) lines.push(`1 WIFE ${f.wife}`);
      (f.chil || []).forEach(c => lines.push(`1 CHIL ${c}`));
    });
    lines.push('0 TRLR');
    const blob = new Blob([lines.join('\r\n')], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'rokiny_tree_updated.ged';
    a.click();
  });

  // --- Artifacts View & Lightbox with Scan Upload + Zoom ---
  document.querySelectorAll('#artifactFilter .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.artifactFilter = btn.dataset.filter;
      document.querySelectorAll('#artifactFilter .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderArtifacts();
    });
  });

  function renderArtifacts() {
    const grid = document.getElementById('artifactsGrid');
    const items = ARTIFACTS.filter(a => state.artifactFilter === 'all' || a.status === state.artifactFilter);
    const allBtn = document.querySelector('#artifactFilter [data-filter="all"]');
    if (allBtn) allBtn.textContent = `Все (${ARTIFACTS.length})`;
    grid.innerHTML = items.map(a => {
      const scanImg = localStorage.getItem('rokin_scan_' + a.id) || a.image || null;
      const topBlock = scanImg
        ? `<img class="artifact-thumb" src="${scanImg}" alt="${a.title}" loading="lazy" />`
        : `<div class="artifact-preview"><div class="artifact-doc-header">${a.facsimile.header}</div><div>${a.facsimile.fields.slice(0, 3).map(f => `<div class="artifact-doc-row"><strong>${f[0]}:</strong> ${f[1]}</div>`).join('')}</div></div>`;
      return `
        <article class="artifact-card" data-id="${a.id}">
          ${topBlock}
          <div class="artifact-body">
            <span class="badge ${a.status === 'confirmed' ? 'badge-confirmed' : 'badge-hypothesis'}">${a.status === 'confirmed' ? 'Подтверждённый документ' : 'Рабочая гипотеза'}</span>
            <h3>${a.title}</h3>
            <p>${a.subtitle}</p>
          </div>
        </article>
      `;
    }).join('');
    grid.querySelectorAll('.artifact-card').forEach(c => c.addEventListener('click', () => { state.lightboxShowFacsimile = false; openLightbox(ARTIFACTS.find(x => x.id === c.dataset.id)); }));
  }

  const lightbox = document.getElementById('lightboxModal');
  function openLightbox(a) {
    if (!a) return;
    state.scanZoom = 1;
    const scanImg = localStorage.getItem('rokin_scan_' + a.id) || a.image || null;
    const left = document.getElementById('lightboxLeft');
    if (scanImg && !state.lightboxShowFacsimile) {
      left.innerHTML = `
        <div class="scan-viewer" id="scanViewer"><img id="scanImgEl" src="${scanImg}" alt="${a.title}" /></div>
        <div class="scan-toolbar">
          <button id="scanZoomOut">−</button>
          <button id="scanZoomReset">100%</button>
          <button id="scanZoomIn">+</button>
          <button id="toggleFacBtn">📄 Карточка</button>
          <label>↻ Заменить<input type="file" id="scanUploadInput" accept="image/*" style="display:none;" /></label>
        </div>
      `;
      const imgEl = document.getElementById('scanImgEl');
      const setZ = z => { state.scanZoom = Math.max(0.6, Math.min(3.5, z)); imgEl.style.transform = `scale(${state.scanZoom})`; };
      document.getElementById('scanZoomIn').onclick = () => setZ(state.scanZoom + 0.3);
      document.getElementById('scanZoomOut').onclick = () => setZ(state.scanZoom - 0.3);
      document.getElementById('scanZoomReset').onclick = () => setZ(1);
      document.getElementById('toggleFacBtn').onclick = () => { state.lightboxShowFacsimile = true; openLightbox(a); };
      document.getElementById('scanViewer').onwheel = e => { e.preventDefault(); setZ(state.scanZoom + (e.deltaY < 0 ? 0.2 : -0.2)); };
    } else {
      left.innerHTML = `
        <div class="facsimile-sheet">
          <h4>${a.facsimile.header}</h4>
          ${a.facsimile.fields.map(f => `<div class="fac-row"><span>${f[0]}</span>${f[1]}</div>`).join('')}
        </div>
        <div class="scan-toolbar">
          ${scanImg ? '<button id="toggleScanBtn">🖼 Оригинальный скан</button>' : ''}
          <label>+ Загрузить скан / фото<input type="file" id="scanUploadInput" accept="image/*" style="display:none;" /></label>
        </div>
      `;
      if (scanImg && document.getElementById('toggleScanBtn')) {
        document.getElementById('toggleScanBtn').onclick = () => { state.lightboxShowFacsimile = false; openLightbox(a); };
      }
    }
    document.getElementById('scanUploadInput').addEventListener('change', e => {
      const file = e.target.files[0]; if (!file) return;
      const r = new FileReader();
      r.onload = ev => {
        localStorage.setItem('rokin_scan_' + a.id, ev.target.result);
        renderArtifacts();
        openLightbox(a);
      };
      r.readAsDataURL(file);
    });

    const pLinks = a.people.map(pid => PEOPLE[pid] ? `<button class="person-pill" data-pid="${pid}">${PEOPLE[pid].name}</button>` : '').join('');
    document.getElementById('lightboxRight').innerHTML = `
      <span class="badge ${a.status === 'confirmed' ? 'badge-confirmed' : 'badge-hypothesis'}">${a.category}</span>
      <h3>${a.title}</h3>
      <div class="sub">${a.archive}</div>
      <p>${a.transcription}</p>
      <div style="margin-top:18px;">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:#8E9490;margin-bottom:8px;">Связанные персоны</div>
        <div class="tl-links">${pLinks}</div>
      </div>
    `;
    document.getElementById('lightboxRight').querySelectorAll('.person-pill').forEach(b => {
      b.addEventListener('click', () => { closeLightbox(); openPersonDrawer(b.dataset.pid); });
    });
    lightbox.classList.add('open');
  }
  function closeLightbox() { lightbox.classList.remove('open'); }
  document.getElementById('closeLightboxBtn').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  // --- Timeline View ---
  document.querySelectorAll('#timelineFilter .chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.timelineBranch = btn.dataset.branch;
      document.querySelectorAll('#timelineFilter .chip-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderTimeline();
    });
  });
  function renderTimeline() {
    const list = document.getElementById('timelineList');
    const items = TIMELINE.filter(t => state.timelineBranch === 'all' || t.branch === state.timelineBranch);
    list.innerHTML = items.map(t => `
      <div class="tl-item">
        <div class="tl-dot ${t.status === 'hypothesis' ? 'hyp' : ''}"></div>
        ${t.epoch ? `<div class="tl-epoch">${t.epoch}</div>` : ''}
        <div class="tl-meta">
          <span class="tl-date">${t.date}</span>
          <span class="tl-place">• ${t.place}</span>
          <span class="badge ${t.status === 'confirmed' ? 'badge-confirmed' : 'badge-hypothesis'}">${t.status === 'confirmed' ? 'Факт' : 'Гипотеза'}</span>
        </div>
        <h3>${t.title}</h3>
        <p>${t.desc}</p>
        ${t.lifeNote ? `<div class="tl-life">${t.lifeNote}</div>` : ''}
        <div class="tl-links">
          ${t.people.map(pid => PEOPLE[pid] ? `<button class="person-pill" data-pid="${pid}">${PEOPLE[pid].name}</button>` : '').join('')}
          ${t.artifactId ? `<button class="tl-scan-btn" data-art="${t.artifactId}">🖼 Оригинальный скан</button>` : ''}
        </div>
      </div>
    `).join('');
    list.querySelectorAll('.person-pill').forEach(b => b.addEventListener('click', () => openPersonDrawer(b.dataset.pid)));
    list.querySelectorAll('.tl-scan-btn').forEach(b => b.addEventListener('click', () => {
      state.lightboxShowFacsimile = false;
      openLightbox(ARTIFACTS.find(x => x.id === b.dataset.art));
    }));
  }

  // --- Places & Migration Routes Map (OpenStreetMap - NO API KEY + Offline SVG Map!) ---
  document.querySelectorAll('#mapEngineToggle .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.mapEngine = btn.dataset.engine;
      document.querySelectorAll('#mapEngineToggle .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.getElementById('placesMap').style.display = state.mapEngine === 'osm' ? 'block' : 'none';
      document.getElementById('svgMapContainer').style.display = state.mapEngine === 'svg' ? 'flex' : 'none';
      if (state.mapEngine === 'svg') renderSvgMigrationMap();
      else if (state.mapInstance) setTimeout(() => state.mapInstance.invalidateSize(), 100);
    });
  });
  document.getElementById('showRoutesCheck').addEventListener('change', e => {
    state.showRoutes = e.target.checked;
    drawLeafletRoutes();
    if (state.mapEngine === 'svg') renderSvgMigrationMap();
  });

  function drawLeafletRoutes() {
    if (!state.mapInstance) return;
    if (state.routeLayer) { state.mapInstance.removeLayer(state.routeLayer); state.routeLayer = null; }
    if (!state.showRoutes) return;
    const group = L.layerGroup();
    ROUTES.forEach(rt => {
      const p1 = PLACES.find(x => x.id === rt.from);
      const p2 = PLACES.find(x => x.id === rt.to);
      if (!p1 || !p2) return;
      const bm = BRANCH_META[rt.branch] || BRANCH_META.other;
      // Compute smooth arc intermediate point
      const midLat = (p1.lat + p2.lat) / 2 + Math.abs(p1.lng - p2.lng) * 0.08;
      const midLng = (p1.lng + p2.lng) / 2;
      const line = L.polyline([[p1.lat, p1.lng], [midLat, midLng], [p2.lat, p2.lng]], {
        color: bm.ink, weight: 2.5, opacity: 0.78, dashArray: '6, 6'
      });
      line.bindTooltip(`<strong>${rt.years}</strong>: ${rt.label}`, { sticky: true });
      group.addLayer(line);
    });
    group.addTo(state.mapInstance);
    state.routeLayer = group;
  }

  function renderSvgMigrationMap() {
    const box = document.getElementById('svgMapContainer');
    // Equirectangular projection tuned for Finland -> Amur (lng 20..132, lat 47..65)
    const proj = (lat, lng) => ({
      x: 40 + ((lng - 20) / 112) * 760,
      y: 440 - ((lat - 47) / 18) * 380
    });
    let paths = '';
    if (state.showRoutes) {
      ROUTES.forEach(rt => {
        const p1 = PLACES.find(x => x.id === rt.from), p2 = PLACES.find(x => x.id === rt.to);
        if (!p1 || !p2) return;
        const a = proj(p1.lat, p1.lng), b = proj(p2.lat, p2.lng);
        const cx = (a.x + b.x) / 2, cy = Math.min(a.y, b.y) - 38;
        const bm = BRANCH_META[rt.branch] || BRANCH_META.other;
        paths += `<path d="M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}" fill="none" stroke="${bm.ink}" stroke-width="2" stroke-dasharray="5 5" opacity="0.82"><title>${rt.years}: ${rt.label}</title></path>`;
      });
    }
    const dots = PLACES.map(pl => {
      const pt = proj(pl.lat, pl.lng);
      const bm = BRANCH_META[pl.branch] || BRANCH_META.other;
      return `
        <g class="svg-pin" data-id="${pl.id}" style="cursor:pointer;">
          <circle cx="${pt.x}" cy="${pt.y}" r="7.5" fill="${bm.ink}" stroke="#FFF" stroke-width="2.2" />
          <text x="${pt.x}" y="${pt.y - 12}" text-anchor="middle" font-size="11" font-weight="600" fill="#1F2421">${pl.name}</text>
        </g>
      `;
    }).join('');
    box.innerHTML = `
      <svg viewBox="0 0 840 480" style="width:100%;max-height:100%;background:#F7F4EC;border:1px solid #DDD5C4;border-radius:16px;">
        <text x="24" y="34" font-family="Cormorant Garamond, Georgia, serif" font-size="22" font-weight="700" fill="#2D4A3E">Схема миграций поколений (Финляндия — Карелия — Поволжье — Урал — Амур)</text>
        <line x1="40" y1="60" x2="800" y2="60" stroke="#E5DFD3" />
        ${paths}
        ${dots}
      </svg>
    `;
    box.querySelectorAll('.svg-pin').forEach(g => g.addEventListener('click', () => selectPlace(g.dataset.id)));
  }

  function initMap() {
    renderPlacesList();
    if (state.mapInitialized) {
      if (state.mapInstance) setTimeout(() => state.mapInstance.invalidateSize(), 150);
      return;
    }
    state.mapInitialized = true;
    if (typeof L === 'undefined') {
      // Auto-switch to offline SVG map cleanly — ZERO API key required!
      document.querySelector('#mapEngineToggle [data-engine="svg"]').click();
      return;
    }
    const map = L.map('placesMap', { zoomControl: false }).setView([58.5, 42.0], 4);
    L.control.zoom({ position: 'topright' }).addTo(map);
    // Esri World Topo Map — free, zero API key, works cleanly even from file:///!
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: '&copy; Esri, HERE, Garmin, OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(map);
    state.mapInstance = map;

    PLACES.forEach(pl => {
      const bm = BRANCH_META[pl.branch] || BRANCH_META.other;
      const marker = L.circleMarker([pl.lat, pl.lng], {
        radius: 9, fillColor: bm.ink, color: '#FFFFFF', weight: 2.5, fillOpacity: 0.92
      }).addTo(map);
      marker.bindTooltip(pl.name, { direction: 'top', offset: [0, -8] });
      marker.on('click', () => selectPlace(pl.id));
      state.markers[pl.id] = marker;
    });
    drawLeafletRoutes();
    selectPlace(PLACES[0].id);
  }

  function renderPlacesList() {
    document.getElementById('routesMiniList').innerHTML =
      `<div style="font-size:10.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Пути поколений</div>` +
      ROUTES.map(r => `<div class="route-chip"><strong>${r.years}:</strong> ${r.label}</div>`).join('');

    const el = document.getElementById('placesList');
    el.innerHTML = PLACES.map(pl => `<div class="place-item" data-id="${pl.id}"><h4>${pl.name}</h4><span>${pl.region} • ${pl.people.length} перс.</span></div>`).join('');
    el.querySelectorAll('.place-item').forEach(item => item.addEventListener('click', () => selectPlace(item.dataset.id)));
  }

  function selectPlace(id) {
    const pl = PLACES.find(x => x.id === id);
    if (!pl) return;
    document.querySelectorAll('.place-item').forEach(el => el.classList.toggle('active', el.dataset.id === id));
    if (state.mapInstance && state.mapEngine === 'osm') state.mapInstance.flyTo([pl.lat, pl.lng], 6, { duration: 0.7 });
    const detail = document.getElementById('placeDetail');
    detail.style.display = 'block';
    detail.innerHTML = `
      <span class="kicker">${pl.region}</span>
      <h4>${pl.name}</h4>
      <p>${pl.desc}</p>
      <div class="tl-links">${pl.people.map(pid => PEOPLE[pid] ? `<button class="person-pill" data-pid="${pid}">${PEOPLE[pid].name}</button>` : '').join('')}</div>
    `;
    detail.querySelectorAll('.person-pill').forEach(b => b.addEventListener('click', () => openPersonDrawer(b.dataset.pid)));
  }

  // --- Archive Inquiry Tracker (6th Tab!) ---
  document.querySelectorAll('#inquiryFilter .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.inquiryFilter = btn.dataset.status;
      document.querySelectorAll('#inquiryFilter .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderInquiries();
    });
  });

  document.getElementById('addInquiryBtn').addEventListener('click', () => {
    const archive = prompt('Название архива (например: УФСБ по РК):');
    if (!archive) return;
    const topic = prompt('Тема запроса:') || '';
    const email = prompt('Адрес / сайт (необязательно):') || '';
    INQUIRIES.unshift({
      id: 'inq-' + Date.now(), archive: archive.trim(), email: email.trim(),
      date: new Date().toLocaleDateString('ru-RU'), status: 'sent', topic: topic.trim(), people: [], note: ''
    });
    saveInquiries();
    renderInquiries();
  });

  function renderInquiries() {
    const grid = document.getElementById('inquiriesGrid');
    const list = INQUIRIES.filter(q => state.inquiryFilter === 'all' || q.status === state.inquiryFilter);
    const badgeClass = s => s === 'done' ? 'badge-confirmed' : s === 'planned' ? 'badge-planned' : 'badge-hypothesis';
    grid.innerHTML = list.map(q => `
      <div class="inq-card">
        <div class="inq-top">
          <span class="badge ${badgeClass(q.status)}">${q.date}</span>
          <select class="inq-select" data-id="${q.id}">
            <option value="sent" ${q.status === 'sent' ? 'selected' : ''}>Отправлено</option>
            <option value="done" ${q.status === 'done' ? 'selected' : ''}>Получено</option>
            <option value="planned" ${q.status === 'planned' ? 'selected' : ''}>В планах</option>
          </select>
        </div>
        <h3>${q.archive}</h3>
        ${q.email ? `<div class="inq-email">${q.email}</div>` : ''}
        <div class="inq-topic">${q.topic}</div>
        ${q.note ? `<div class="inq-note">${q.note}</div>` : ''}
        <div class="tl-links">${(q.people || []).map(pid => PEOPLE[pid] ? `<button class="person-pill" data-pid="${pid}">${PEOPLE[pid].name}</button>` : '').join('')}</div>
      </div>
    `).join('');

    grid.querySelectorAll('.inq-select').forEach(sel => {
      sel.addEventListener('change', () => {
        const item = INQUIRIES.find(x => x.id === sel.dataset.id);
        if (item) { item.status = sel.value; saveInquiries(); renderInquiries(); }
      });
    });
    grid.querySelectorAll('.person-pill').forEach(b => b.addEventListener('click', () => openPersonDrawer(b.dataset.pid)));
  }

  // --- Summary Book View (Literary Chronicle with Inline Scans & Historical Reconstructions) ---
  function renderSummary() {
    document.getElementById('summaryTocList').innerHTML = CHAPTERS.map(c => `<a href="#${c.id}" class="toc-link">${c.num}. ${c.title}</a>`).join('');
    document.getElementById('summaryBook').innerHTML = CHAPTERS.map(c => {
      const epHtml = c.epigraph ? `<blockquote class="chapter-epigraph">${c.epigraph}</blockquote>` : '';
      const recHtml = c.reconstruction ? `
        <div class="chapter-reconstruct">
          <div class="chapter-reconstruct-title">${c.reconstruction.title}</div>
          ${c.reconstruction.paragraphs.map(p => `<p>${p}</p>`).join('')}
        </div>
      ` : '';
      const scansHtml = (c.scans && c.scans.length) ? `
        <div class="chapter-scans">
          ${c.scans.map(sc => `
            <div class="chapter-scan-card" data-art="${sc.artifactId}">
              <img src="${sc.image}" alt="${sc.title}" loading="lazy" />
              <div class="chapter-scan-cap"><strong>${sc.title}</strong>${sc.caption}</div>
            </div>
          `).join('')}
        </div>
      ` : '';
      return `
        <section class="chapter" id="${c.id}">
          <span class="chapter-num">ГЛАВА ${c.num}</span>
          <h2>${c.title}</h2>
          <div class="chapter-sub">${c.subtitle}</div>
          ${epHtml}
          ${c.body.map(p => `<p>${p}</p>`).join('')}
          ${recHtml}
          ${scansHtml}
        </section>
      `;
    }).join('');
    document.getElementById('summaryBook').querySelectorAll('.chapter-scan-card').forEach(card => {
      card.addEventListener('click', () => {
        state.lightboxShowFacsimile = false;
        openLightbox(ARTIFACTS.find(x => x.id === card.dataset.art));
      });
    });
  }

  // --- Global Quick Search (Ctrl+K) ---
  const searchModal = document.getElementById('searchModal');
  const globalInput = document.getElementById('globalSearchInput');
  const globalRes = document.getElementById('globalSearchResults');
  function openSearch() { searchModal.classList.add('open'); globalInput.value = ''; renderGlobalSearch(''); setTimeout(() => globalInput.focus(), 40); }
  function closeSearch() { searchModal.classList.remove('open'); }
  document.getElementById('openSearchBtn').addEventListener('click', openSearch);
  searchModal.addEventListener('click', e => { if (e.target === searchModal) closeSearch(); });
  window.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') { closeSearch(); closeLightbox(); closeDrawer(); closeEditModal(); }
  });
  globalInput.addEventListener('input', e => renderGlobalSearch(e.target.value.trim().toLowerCase()));
  function renderGlobalSearch(q) {
    const pMatches = Object.values(PEOPLE).filter(p => !q || `${p.name} ${p.birthPlace} ${p.birthYear}`.toLowerCase().includes(q)).slice(0, 8);
    const plMatches = PLACES.filter(pl => q && `${pl.name} ${pl.region}`.toLowerCase().includes(q)).slice(0, 3);
    let html = pMatches.map(p => `<div class="sr-item" data-type="person" data-id="${p.id}"><div><strong>${p.name}</strong><span>${p.birthDate || (BRANCH_META[p.branch] || BRANCH_META.other).label}</span></div><span class="badge badge-confirmed">Персона</span></div>`).join('');
    html += plMatches.map(pl => `<div class="sr-item" data-type="place" data-id="${pl.id}"><div><strong>${pl.name}</strong><span>${pl.region}</span></div><span class="badge badge-hypothesis">Место</span></div>`).join('');
    globalRes.innerHTML = html || '<div style="padding:18px;text-align:center;color:var(--ink-muted)">Ничего не найдено</div>';
    globalRes.querySelectorAll('.sr-item').forEach(el => {
      el.addEventListener('click', () => {
        closeSearch();
        if (el.dataset.type === 'person') openPersonDrawer(el.dataset.id);
        else { switchView('places'); selectPlace(el.dataset.id); }
      });
    });
  }

  // Initial Render
  renderFanChart();
  renderArtifacts();
  renderTimeline();
  renderInquiries();
  renderSummary();
})();
