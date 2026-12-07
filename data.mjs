// Every project detail below is fictional and authored for this public demo.
export const versions = {
 '1.0': {label:'v1.0 · 基础预约',summary:'查看空间、提交预约、管理时段。',date:'2026-12-01'},
 '1.1': {label:'v1.1 · 加入候补',summary:'保留基础预约，增加满额候补与队列处理。',date:'2026-12-07'}
};
export const pages = [
 {id:'spaces',end:'member',title:'空间预约',purpose:'成员选择空间和时段，确认预约。'},
 {id:'bookings',end:'member',title:'我的预约',purpose:'成员查看自己的预约与处理状态。'},
 {id:'overview',end:'admin',title:'预约总览',purpose:'运营查看各空间预约与容量。'},
 {id:'rules',end:'admin',title:'时段规则',purpose:'运营维护预约规则与候补范围。'}
];
export const spaces=[{id:'quiet',name:'静音专注室',time:'14:00—16:00',capacity:6,remaining:2},{id:'studio',name:'共创讨论室',time:'14:00—16:00',capacity:8,remaining:0}];
export function getPage(version,id){
 if(!versions[version])throw Error('Unknown version');const page=pages.find(p=>p.id===id);if(!page)throw Error('Unknown page');
 const waitlist=version==='1.1';return {...page,version,waitlist,requirementId:`${page.end==='member'?'M':'O'}-${id}`,rules:[
  '预约前展示空间、日期、时段与剩余名额。',
  '提交后生成预约状态；重复点击同一操作不重复创建。',
  waitlist?'满额空间允许加入候补；候补不等于预约成功。':'满额空间不可预约，明确展示“已满额”。',
  '成员只管理自己的记录；运营端处理空间与时段。'
 ],acceptance:[
  '有名额 → 确认后显示已预约。',
  waitlist?'无名额 → 显示加入候补，确认后显示候补中。':'无名额 → 禁用预约按钮，说明无可用名额。',
  '切换版本时，页面与 PRD 同时更新，不沿用上一版本的临时操作。'
 ]};
}
export function transitionBooking(state,spaceId,version){
 if(state[spaceId])return state;const space=spaces.find(s=>s.id===spaceId);if(!space||!versions[version])throw Error('Invalid selection');
 if(!space.remaining&&version==='1.0')return state;
 return {...state,[spaceId]:space.remaining?'已预约':'候补中'};
}
