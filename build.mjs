import {readFileSync as read, writeFileSync as write, existsSync as exists} from 'node:fs';
import {resolve,relative,dirname} from 'node:path';
import {marked} from 'marked';
const root=import.meta.dirname, file=resolve(root,'shipmas.html');
const master=read(resolve(root,'README.md'),'utf8');
const notesPath=resolve(root,'bookmarks.md');
const notes=exists(notesPath)?read(notesPath,'utf8'):'';
const days=[...master.matchAll(/^\| (\d+) \| (.+?) \| \[(.+?)\]\(([^)]+)\) \| (.+?) \|$/gm)].map(([,n,date,name,url,product])=>({n:+n,date,name,url,product}));
if(days.length!==12) throw Error("Day count");
const intros=[
 'Use the dedicated Day 1 Codex session. Freeze benchmark splits and audit trace provenance before training. Compare stock, looped, distilled and combined Qwen4 at matched budgets. Agree on a spending cap with Ryan before renting GPUs.',
 'Compare A, A A and B A. Lock false alarm thresholds on calibration data and reserve new passages and frozen probes for Day 3.',
 'Verify hook parity, select heads on random tokens and save their IDs for Day 6. If Day 2 found a repeat benefit, test it against matched random ablations.',
 'Test unseen names and both name orders. Keep four heads as the primary comparison.',
 'Compare two ways of corrupting a country name. Use the same color scale for both maps.',
 'Use the Day 3 heads as a control. Only test transfers across layers after the primary comparison.',
 'Run the prompt-only control alongside steering. Reserve distinct unused questions for Days 8 and 9.',
 'Blind the role assessment and check fluency before measuring trust. Keep the Day 7 prompt baseline.',
 'Check Day 8 steering and task competence first. Test a truthful dissenter and a mistaken majority. Separate advice uptake, public agreement and executed actions. Prepare the essay alongside the experiment.',
 'Record the local generation first. Follow one rendered letter all the way to its pixels.',
 'Freeze opposing predictions and test them against pre-training error rates in the design. Write the essay before any training.',
 'Ask Ryan for his position on who can edit the quote before drafting the argument. Test the rule against the cheap flight example.'
];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const num=n=>String(n).padStart(2,'0');
const entry=d=>resolve(root,d.url.split('#')[0]);
const isRep=d=>d.n>=3&&d.n<=8;
let items='',options='',articles='';
for(const d of days){
 const {n,date,name,url,product}=d;
 if(new Date(Date.UTC(2026,11,Number(date.slice(-2)))).toUTCString().slice(0,3)!==date.slice(0,3)||Number(date.slice(-2))!==(n<=2?14+n:18+n))throw Error(date);
 const path=entry(d);
 const sources=notes.split('## Day '+n+'. ')[1]?.split('## Day ')[0].trim() ?? '';
 const reading=sources.slice(sources.indexOf('\n')+1).trim();
 let md=read(path,'utf8').trim();
 const [title,rest]=[md.split('\n')[0].slice(2),md.slice(md.indexOf('\n')).trim()];
 const section=isRep(d)?md.split('## Day '+n+'. ')[1].split('## Day ')[0].trim():'';
 const common=md.split('## Day 3.')[0].split('## One harness for six days')[1];
 const body=isRep(d)?section.slice(section.indexOf('\n')).trim():rest.split('\n').slice(1).join('\n').trim();
 const format=(src)=>marked.parse(src).replace(/href="([^"]+)"/g,(_,v)=>{
 if(v.startsWith('https://'))return 'target="_blank" rel="noopener noreferrer" href="'+v+'"';
 const [base,anchor]=v.split('#');const absolute=resolve(dirname(path),base);
 if(!exists(absolute))throw Error(absolute);
 const target=days.find(day=>entry(day)===absolute&&(!anchor||day.url.endsWith('#'+anchor)));
 if(target)return 'href="#day-'+target.n+'"';
 return 'target="_blank" rel="noopener" href="'+encodeURI(relative(root,absolute))+(anchor?'#'+anchor:'')+'"';
 });
 const prompt=[
  'Run Day '+n+' of Shipmas, '+name+'.',
  'Read '+root+'/COORDINATION.md first. Check for overlapping work and claim your task before starting.',
  'Read '+root+'/README.md and '+path+(isRep(d)?' (shared setup and Day '+n+')':'')+'.',
  reading?'Check prior work and the Day '+n+' sources in '+notesPath+'.':'Check prior work and the sources in the brief.',
  intros[n-1], 'Aim to deliver '+product[0].toLowerCase()+product.slice(1)+'.',
  'Work in '+dirname(path)+'. Keep the scope to this day.',
  'Record findings and failed checks in the release log. Update COORDINATION.md with the handoff.',
  'Prepare a local release for Ryan to review. Ask before spending money or publishing.'
 ].join(' ');
 const sourcePanel=reading?'<details class="sources"><summary>Saved posts and primary sources</summary>'+format(reading)+'<a href="bookmarks.md" target="_blank" rel="noopener">Full reading list</a></details>':'';
 items+=(n===3?'<div class="break"><span>Dec 17–20</span>Break</div>':'')+'<a href="#day-'+n+'" data-n="'+n+'"><span>'+date.slice(0,3)+' '+date.slice(-2)+'</span>'+esc(name)+'</a>';
 options+='<option value="'+n+'">'+date+' · '+esc(name)+'</option>';
 articles+='<article id="brief-'+n+'" '+(n===1?'':'hidden')+'><header><span class="tag">Day '+num(n)+' / 12</span> &nbsp; '+date+', 2026</header><h1>'+esc(isRep(d)?name:title)+'</h1><div class="release">'+esc(product)+'</div><div class="actions"><button class="copy">Copy kickoff prompt</button><button class="show" aria-expanded="false">View prompt</button><a href="'+url+'" target="_blank">Markdown</a></div><div hidden class="prompt">'+esc(prompt)+'</div>'+sourcePanel+'<div class="prose">'+format(body)+(isRep(d)?'<details><summary>Shared setup and checks</summary>'+format(common)+'</details>':'')+'</div><footer>'+(n>1?'<a href="#day-'+(n-1)+'">Previous day</a>':'<span></span>')+(n<12?'<a href="#day-'+(n+1)+'">Next &nbsp; · &nbsp; '+esc(days[n].name)+' &rarr;</a>':'<a href="README.md">Release log &rarr;</a>')+'</footer></article>';
}
const markup=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>12 days of Shipmas | Ryan Hartman</title>
<style>
*{box-sizing:border-box} :root{color-scheme:light;--paper:#f9f8f3;--ink:#202924;--dull:#56635a;--accent:#105847;--rule:#d4d9cf;--tint:#e4eee5;--warm:#9c452e;--mono:ui-monospace,SFMono-Regular,Menlo,monospace}
body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.58 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
a{color:var(--accent);text-underline-offset:3px;text-decoration-thickness:1px}
main{display:grid;grid-template-columns:281px minmax(0,1fr);gap:clamp(36px,6vw,100px);max-width:1250px;padding:42px 4% 80px;margin:auto}
aside{align-self:start;position:sticky;top:24px}
.brand{font:normal 34px/1.14 Georgia,serif;letter-spacing:-1.6px}
.period,header,.break,nav a span,.by{font:12px/1.5 var(--mono);letter-spacing:.02em;color:var(--dull)}
.period{margin:10px 0 24px}
nav a,.break{display:flex;gap:9px;align-items:center;border-top:1px solid var(--rule);padding:10px 8px;font-weight:500;font-size:14px;line-height:1.4;text-decoration:none;color:var(--ink)}
nav span{width:73px;flex:none}
nav a:hover{background:var(--tint)}nav a[aria-current]{background:var(--accent);color:var(--paper);border-color:var(--accent)}
nav a[aria-current] span{color:inherit}.break{font-size:12px;color:var(--warm);padding:14px 8px}
.by{padding-top:16px;border-top:1px solid var(--rule);margin-top:3px}
select{display:none}
article{max-width:758px}header{display:flex;gap:12px;align-items:center;font-size:13px}.tag{font-weight:600;color:var(--accent);text-transform:uppercase;letter-spacing:.08em}
h1,h2{font-family:Georgia,serif;font-weight:normal;text-wrap:balance}
h1{margin:20px 0 14px;letter-spacing:-.047em;font-size:clamp(38px,4.3vw,58px);line-height:1.05}
h2{font-size:27px;line-height:1.19;letter-spacing:-.03em;margin:30px 0 12px}
.release{color:var(--dull);font-size:17px;text-wrap:pretty}
.actions,footer{display:flex;align-items:center;flex-wrap:wrap;gap:10px 20px;font-size:14px}
.actions{padding:22px 0 16px}
.sources{margin:0 0 24px;padding:12px 0;border-bottom:1px solid var(--rule);font-size:15px;overflow-wrap:anywhere}
.sources ul{padding-left:20px}
button,select{font:inherit;color:var(--accent);padding:0;background:none;cursor:pointer;border:0}
button.copy{padding:10px 16px;background:var(--accent);color:var(--paper);border-radius:6px;font-weight:600}
button.show{text-decoration:underline;text-underline-offset:3px}
.prompt{font:14px/1.65 var(--mono);padding:19px;margin-bottom:16px;background:var(--tint);overflow-wrap:anywhere}
p,li{margin:0 0 14px}li{padding-left:5px}ol{padding-left:23px}
.prose{overflow-wrap:anywhere}.prose>p:first-child{font-size:18px;line-height:1.5}
table{border-collapse:collapse;width:100%;margin:18px 0;font-size:15px}th,td{text-align:left;vertical-align:top;border-bottom:1px solid var(--rule);padding:9px 9px 9px 0}
th{color:var(--dull);font-size:13px}code{font: .9em var(--mono)}
details,footer{border-top:1px solid var(--rule);padding:20px 0;margin-top:24px}
summary{cursor:pointer;color:var(--accent);font-weight:600}details[open] summary{margin-bottom:15px}
footer{justify-content:space-between}
[hidden]{display:none!important}
@media (min-width:901px) and (max-height:770px){aside{position:static}}
@media(max-width:900px){main{display:block;padding:24px clamp(16px,5vw,44px) 60px}aside{position:static}nav,.by{display:none}select{display:block;width:100%;max-width:100%;border:1px solid var(--rule);border-radius:5px;padding:12px 8px;margin:12px 0 28px;background:var(--paper)}.period{margin-bottom:12px}.brand{font-size:29px}article{margin:auto}h1{font-size:34px}th,td{font-size:14px}#brief-10 td:first-child{min-width:60px}#brief-10 th:first-child{white-space:nowrap}header{gap:6px}.actions{gap:16px}}
@media(prefers-color-scheme:dark){:root{color-scheme:dark;--paper:#16231f;--ink:#f1f2ea;--dull:#bcc9c1;--accent:#a4dec5;--rule:#384940;--tint:#273c34;--warm:#f2af90}}
</style></head><body>
<main><aside><div class="brand">12 days of Shipmas</div><div class="period">Dec 15–30, 2026 · Pacific time</div>
<nav aria-label="Project schedule">${items}</nav><select aria-label="Choose a release">${options}</select>
<div class="by"><a href="README.md">Plan and release log</a> · <a href="COORDINATION.md">Work board</a></div></aside>
<section>${articles}</section></main>
<script>
const select=document.querySelector('select');
function navigate(){
 const match=location.hash.match(/^#day-([1-9]|1[0-2])$/);
 const n=match?match[1]:'1';
 document.querySelectorAll('article').forEach(a=>a.hidden=a.id!=='brief-'+n);
 document.querySelectorAll('nav a').forEach(a=>{if(a.dataset.n===n)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 select.value=n;document.title=select.selectedOptions[0].textContent+' | Shipmas';
 window.scrollTo(0,0);
}
select.onchange=()=>location.hash='day-'+select.value;
window.addEventListener('hashchange',navigate);navigate();
document.querySelectorAll('article').forEach(a=>{
 const copy=a.querySelector('.copy'),show=a.querySelector('.show'),p=a.querySelector('.prompt');
 function reveal(visible){p.hidden=!visible;show.textContent=visible?'Hide prompt':'View prompt';show.setAttribute('aria-expanded',String(visible))}
 show.onclick=()=>reveal(p.hidden);
 copy.setAttribute('aria-live','polite');
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(p.textContent);copy.textContent='Copied'}catch{reveal(true);const range=document.createRange();range.selectNodeContents(p);const s=window.getSelection();s.removeAllRanges();s.addRange(range);copy.textContent='Selected for copying'}setTimeout(()=>copy.textContent='Copy kickoff prompt',2400)};
});
</script></body></html>`;
write(file,markup);
console.log(days.length,markup.length,file);
