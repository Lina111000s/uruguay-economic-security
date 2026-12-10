const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const menu=$('.menu-button'),nav=$('.nav');
if(menu&&nav)menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
$$('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());

const years=['2015','2016','2017','2018','2019','2020','2021','2022','2023','2024'];
const growth=[1.7,1.7,1.7,.2,.4,-6.9,5.2,4.5,.8,3.1], inflation=[8.7,9.6,6.2,7.6,7.9,9.8,7.7,9.1,5.9,4.8], unemployment=[7.5,7.8,7.9,8.6,8.8,10.4,9.3,7.9,8.4,8.5];
const debt=[47.27656,46.45847,45.07439,47.34148,50.13144,60.40142,58.11307,53.74502,61.40881,65.30683], reserves=['13,5','13,1','15,7','15,6','16,2','15,8','18,6','16,7','16,4','17,8'];
$('#macroTable').innerHTML=years.map((y,i)=>`<tr><th>${y}</th><td>${growth[i].toString().replace('.',',')}</td><td>${inflation[i].toString().replace('.',',')}</td><td>${unemployment[i].toString().replace('.',',')}</td><td>${debt[i].toFixed(2).replace('.',',')}</td><td>${reserves[i]}</td></tr>`).join('');

const extra=[['Урожайність зернових, ц/га',['41,429','47,667','50,566','39,411','53,294','49,636','54,968','52,983','45,936','50,577']],['Тривалість життя жінок, роки',['81,046','81,013','81,204','81,501','81,293','82,015','79,444','80,505','81,920','81,198']],['Тривалість життя чоловіків, роки',['73,381','73,537','73,856','73,449','73,558','74,511','71,501','72,434','74,192','74,384']],['Дитяча смертність, на 1000',['6,6','6,2','5,9','5,7','5,5','5,4','5,3','5,4','5,4','5,4']],['Смертність новонароджених, на 1000',['8,4','8,0','7,6','7,2','7,0','6,8','6,8','6,8','6,8','6,9']],['Покриття імпорту експортом, рази',['1,250377','1,268226','1,236402','1,277749','1,215594','1,298542','1,20431','1,149313','1,215799','1,195432']],['Витрати на НДДКР, % ВВП',['0,31707','0,35109','0,37391','0,44052','0,50484','0,56805','0,61467','0,62206','0,70196','—']],['Доходи нижче 10 % населення, %',['14,2','14,19048','13,45455','12,86957','12,91304','12,91304','13,59091','14,130','14,667','13,610']]];
$('#extraTable').innerHTML=extra.map(([name,values])=>`<tr><th>${name}</th>${values.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('');

const defaults={responsive:true,maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{position:'bottom',labels:{boxWidth:10,usePointStyle:true}}}};
if(typeof Chart!=='undefined'){
 new Chart($('#gdpChart'),{type:'line',data:{labels:years,datasets:[{label:'Зростання ВВП, %',data:growth,borderColor:'#36a7d8',backgroundColor:'rgba(54,167,216,.12)',fill:true,tension:.35,pointRadius:4,pointBackgroundColor:'#fff',pointBorderWidth:2}]},options:{...defaults,scales:{y:{grid:{color:'#edf2f5'},ticks:{callback:v=>v+' %'}}}}});
 new Chart($('#macroChart'),{type:'bar',data:{labels:years,datasets:[{label:'Інфляція',data:inflation,backgroundColor:'#36a7d8',borderRadius:3},{label:'Безробіття',data:unemployment,backgroundColor:'#c94a45',borderRadius:3}]},options:{...defaults,scales:{y:{beginAtZero:true,grid:{color:'#edf2f5'},ticks:{callback:v=>v+' %'}}}}});
}

const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>entry.isIntersecting&&entry.target.classList.add('visible')),{threshold:.12});$$('.reveal').forEach(el=>revealObserver.observe(el));
const progress=$('.reading-progress span'),back=$('.back-top');
addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%';back.classList.toggle('visible',scrollY>600);});
back.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
$('.print-button')?.addEventListener('click',()=>print());

$('#tableFilter')?.addEventListener('input',e=>{$$('#extraTable tr').forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(e.target.value.toLowerCase()));});
$$('.nav a').forEach(link=>link.addEventListener('click',()=>{$('.nav')?.classList.remove('open');$$('.nav a').forEach(a=>a.classList.remove('active'));link.classList.add('active');}));

$('.csv-button')?.addEventListener('click',()=>{const table=$('#macroData'),rows=[...table.querySelectorAll('tr')].map(tr=>[...tr.cells].map(td=>`"${td.textContent.trim()}"`).join(','));const blob=new Blob(['\ufeff'+rows.join('\n')],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='uruguay-economic-security.csv';a.click();URL.revokeObjectURL(url);});
