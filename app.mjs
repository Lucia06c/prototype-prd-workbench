import {versions,pages,spaces,getPage,transitionBooking} from './data.mjs';
const $=s=>document.querySelector(s);let version='1.1',end='member',page='spaces',width='mobile',bookings={};
function render(){const data=getPage(version,page);$('#version-summary').textContent=versions[version].summary;$('#page-title').textContent=data.title;$('#doc-version').textContent=`v${version}`;
 $('#pages').innerHTML=pages.filter(p=>p.end===end).map(p=>`<button data-page="${p.id}" aria-current="${p.id===page?'page':'false'}">${p.title}<span>↗</span></button>`).join('');
 document.querySelectorAll('[data-end]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.end===end)));
 document.querySelectorAll('[data-width]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.width===width)));
 $('#document').innerHTML=`<h2>${data.title}</h2><p class="doc-id">${data.requirementId} · v${version}</p><h3>页面目标</h3><p>${data.purpose}</p><h3>交互与规则</h3><ul>${data.rules.map(r=>`<li>${r}</li>`).join('')}</ul><h3>验收场景</h3><ul>${data.acceptance.map(r=>`<li>${r}</li>`).join('')}</ul><div class="source-path">项目总览 → ${end==='member'?'成员端':'运营端'} → ${data.title}</div>`;
 const prototype=$('#prototype');prototype.className=`prototype ${width}`;
 let content='';
 if(page==='spaces')content=`<p class="app-eyebrow">2026 年 12 月 10 日 · 示例日期</p><h2>留一点专注的时间。</h2><p>选择空间，安排你的下午。</p>${spaces.map(s=>`<article class="space-card"><div class="space-art ${s.id}" aria-hidden="true"><i></i><i></i><i></i></div><h3>${s.name}</h3><p>${s.time} · ${s.remaining?'余 '+s.remaining+' 个名额':'当前已满'}</p><button data-book="${s.id}" ${bookings[s.id]||(!s.remaining&&!data.waitlist)?'disabled':''}>${bookings[s.id]||(s.remaining?'确认预约':data.waitlist?'加入候补':'已满额')}</button></article>`).join('')}`;
 else if(page==='bookings')content=`<h2>我的预约</h2><p>12 月 10 日 · 今日安排</p>${Object.keys(bookings).length?spaces.filter(s=>bookings[s.id]).map(s=>`<article class="booking-row"><strong>${s.name}</strong><span>${bookings[s.id]}</span><small>${s.time}</small></article>`).join(''):'<div class="empty">还没有预约记录。<br>去空间预约页选择一个时段。</div>'}`;
 else if(page==='overview')content=`<h2>预约总览</h2><p>空间运营 · 示例数据</p><div class="mini-metrics"><article><b>2</b><small>开放空间</small></article><article><b>12 / 14</b><small>已预约 / 容量</small></article></div>${spaces.map(s=>`<article class="booking-row"><strong>${s.name}</strong><small>已预约 ${s.capacity-s.remaining} / 容量 ${s.capacity}</small><span>${s.remaining?'可预约':data.waitlist?'候补开放':'已满额'}</span></article>`).join('')}${data.waitlist?'<div class="notice">候补队列独立于已预约名单，不提前占用可用名额。</div>':''}`;
 else content=`<h2>时段规则</h2><p>以下为当前版本的只读规则预览。</p><dl class="rules"><dt>开放时段</dt><dd>14:00—16:00</dd><dt>空间容量</dt><dd>静音室 6 人 · 讨论室 8 人</dd><dt>满额处理</dt><dd>${data.waitlist?'允许候补，单独展示候补队列':'关闭预约并显示已满额'}</dd></dl>`;
 prototype.innerHTML=`<div class="app-brand">小憩 <span>${end==='member'?'SPACE CLUB':'CONSOLE'}</span></div><div class="app-content">${content}</div><div class="app-footer">可交互原型 · v${version} · 虚构项目</div>`;
}
$('#version').onchange=e=>{version=e.target.value;bookings={};$('#feedback').textContent='版本已切换，临时预约已清空；原型和 PRD 已同步。';render();};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.end){end=b.dataset.end;page=pages.find(p=>p.end===end).id;render();}
 if(b.dataset.page){page=b.dataset.page;render();}
 if(b.dataset.width){width=b.dataset.width;render();}
 if(b.dataset.book){bookings=transitionBooking(bookings,b.dataset.book,version);$('#feedback').textContent=`${spaces.find(s=>s.id===b.dataset.book).name}：${bookings[b.dataset.book]}。仅在本次演示内有效。`;render();}
});
$('#changes').onclick=()=>$('#diff').showModal();$('#close-diff').onclick=()=>$('#diff').close();render();
