/* 두근 — 동네 동물 돌봄. 별도의 기기 보관함, 외부 전송 없음. */
(function(){
"use strict";
var KEY="doogoon.neighborhood.v1";
var kinds={cat:"길냥이",dog:"강아지"};
var zones={none:"남기지 않음",homes:"주택가",street:"큰길 주변",green:"녹지 주변",shops:"상가 주변"};
var statuses={seen:"멀리서 관찰",help:"도움 확인 필요",reported:"공식 기관에 문의",closed:"관찰 종료"};
var state={filter:"all",selected:null,form:false,remove:false};
function own(obj,key){return Object.prototype.hasOwnProperty.call(obj,key);}
function pick(obj,key,fallback){return own(obj,key)?key:fallback;}
function esc(str){return String(str==null?"":str).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function nowDay(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function validDate(value){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  var d=new Date(value+"T00:00:00Z");
  return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===value&&value<=nowDay();
}
function nameOK(name){return name.length>=1&&name.length<=24&&/^[가-힣ㄱ-ㅎㅏ-ㅣA-Za-z0-9 -]+$/.test(name);}
function read(){
  try{
    var raw=JSON.parse(localStorage.getItem(KEY)||"[]");
    if(!Array.isArray(raw))return [];
    return raw.slice(0,150).filter(function(a){return a&&typeof a.name==="string"&&nameOK(a.name)&&/^[a-zA-Z0-9_-]{5,90}$/.test(a.id)&&own(kinds,a.kind)&&Array.isArray(a.logs);}).map(function(a){
      return {id:a.id,name:a.name,kind:a.kind,zone:pick(zones,a.zone,"none"),follow:a.follow===true,logs:a.logs.filter(function(e){return e&&validDate(e.date)&&own(statuses,e.status);}).slice(0,60)};
    }).filter(function(a){return a.logs.length;});
  }catch(_){return [];}
}
function write(items){
  try{localStorage.setItem(KEY,JSON.stringify(items));return true;}catch(_){return false;}
}
function id(){return (window.crypto&&window.crypto.randomUUID)?window.crypto.randomUUID():"animal-"+Date.now()+"-"+Math.random().toString(36).slice(2);}
function opts(o,selected){return Object.keys(o).map(function(k){return '<option value="'+k+'"'+(k===selected?' selected':'')+'>'+o[k]+'</option>';}).join("");}
function action(act,label,cls,extra){return '<button type="button" data-nb="'+act+'" class="nb-button '+(cls||'')+'" '+(extra||'')+'>'+label+'</button>';}
function notices(kind){
  var body=kind==="dog"?'목줄·인식표가 있거나 혼자 다니는 강아지는 가족이 찾고 있을 수 있어요. 직접 잡거나 데려가기보다 지자체·동물보호센터에 문의하세요.':'발견을 위해 찾아다니거나 가까이 쫓지 마세요. 위급해 보이면 직접 옮기지 말고 지자체·동물보호센터에 문의하세요.';
  return '<div class="nb-note"><strong>안전한 거리에서만</strong><p>'+body+'</p><a href="https://www.animal.go.kr/" target="_blank" rel="noopener noreferrer">국가동물보호정보시스템 ↗</a><small>이 앱의 기록은 신고·구조 요청으로 접수되지 않아요.</small></div>';
}
function firstForm(){
  return '<form class="nb-card nb-form" data-nb-form="add"><h2 id="nb-form-title">새 관찰 기록</h2>'+
    '<label>내가 부를 별명 <input name="name" placeholder="예: 구름이" required maxlength="24" autocomplete="off"></label>'+
    '<p class="nb-hint">사람 이름·연락처 대신 동물의 별명만 적어 주세요. 이 이름은 소유권과 관계없어요.</p>'+
    '<div class="nb-grid"><label>동물<select name="kind">'+opts(kinds,"cat")+'</select></label>'+
    '<label>주변 유형<select name="zone">'+opts(zones,"none")+'</select></label></div>'+
    '<div class="nb-grid"><label>관찰 날짜<input name="date" type="date" value="'+nowDay()+'" max="'+nowDay()+'" required></label>'+
    '<label>상태<select name="status">'+opts(statuses,"seen")+'</select></label></div>'+
    '<div class="nb-safety-dog" hidden>'+notices("dog")+'</div><div class="nb-safety-help" hidden>'+notices("cat")+'</div>'+
    '<label class="nb-check"><input type="checkbox" name="follow"> 내 돌봄 목록에 담기 <small>(알림 없음)</small></label>'+
    '<div class="nb-controls">'+action("cancel","취소")+'<button class="nb-button nb-accent" type="submit">이 기기에 저장</button></div></form>';
}
function newest(a){
  return a.logs.reduce(function(best,e){return !best||e.date>best.date?e:best;},null);
}
function recordsView(items){
  var chips=[["all","전체"],["cat","길냥이"],["dog","강아지"],["follow","내 돌봄"]];
  var filtered=items.filter(function(a){return state.filter==="all"||state.filter===a.kind||(state.filter==="follow"&&a.follow);});
  return '<div class="nb-card nb-list"><h2>나의 동네 관찰 목록</h2><div class="nb-chips" role="group" aria-label="목록 필터">'+chips.map(function(c){
    return action("filter",c[1],state.filter===c[0]?"nb-active":"",'data-value="'+c[0]+'" aria-pressed="'+(state.filter===c[0])+'"');
  }).join("")+'</div>'+
    (filtered.length?'<ul class="nb-listitems">'+filtered.map(function(a){
      var e=newest(a);
      return '<li><button type="button" class="nb-animal" data-nb="open" data-id="'+esc(a.id)+'"><span class="nb-face" aria-hidden="true">'+(a.kind==="cat"?"🐱":"🐶")+'</span><span><strong>'+esc(a.name)+'</strong><small>'+kinds[a.kind]+' · '+e.date+' · '+statuses[e.status]+'</small></span><span class="nb-arrow">안부 남기기 <span aria-hidden="true">›</span></span></button></li>';
    }).join("")+'</ul>':'<p class="nb-empty">'+(state.filter==="follow"?'내 돌봄 목록이 비어 있어요. 이미 만난 동물을 기록하고 목록에 담아보세요.':items.length?'이 분류에는 아직 기록이 없어요.':'아직 남긴 기록이 없어요. 산책길에 우연히 만난 동물을 안전한 거리에서 기록해 보세요.')+'</p>')+
    '</div>';
}
function detail(a){
  var latest=newest(a);
  var heading='<div class="nb-card"><span class="nb-kicker">'+kinds[a.kind]+' · 나만 보는 기록</span><h2 id="nb-detail-name">'+esc(a.name)+'</h2><p>'+latest.date+' · '+statuses[latest.status]+(a.zone==="none"?"":" · "+zones[a.zone])+'</p>'+
    '<div class="nb-controls">'+action("follow",a.follow?"내 돌봄에서 빼기":"내 돌봄에 담기","",'aria-pressed="'+a.follow+'"')+action("list","목록으로")+'</div></div>';
  var history='<div class="nb-card"><h2>돌봄 기록</h2><ul class="nb-history">'+a.logs.slice().sort(function(x,y){return y.date.localeCompare(x.date);}).map(function(e){return '<li><time datetime="'+e.date+'">'+e.date+'</time><span>'+statuses[e.status]+'</span></li>';}).join("")+'</ul>'+
    '<form class="nb-form" data-nb-form="log"><div class="nb-grid"><label>날짜<input name="date" type="date" value="'+nowDay()+'" max="'+nowDay()+'" required></label><label>새 기록<select name="status">'+opts(statuses,"seen")+'</select></label></div>'+
    '<div class="nb-safety-help"'+(a.kind==='dog'?'':' hidden')+'>'+notices(a.kind)+'</div><button class="nb-button nb-accent" type="submit">관찰 기록 추가</button></form></div>';
  var removal=state.remove?'<div class="nb-note nb-confirm"><strong>이 별명과 관찰 기록을 지울까요?</strong><p>현재 기기에서만 삭제되며 되돌릴 수 없어요.</p><div class="nb-controls">'+action("unremove","취소")+action("doRemove","이 기록 삭제","nb-danger")+'</div></div>':action("askRemove","이 기록 삭제","nb-danger");
  return heading+(latest.status==="help"&&a.kind==="cat"?notices(a.kind):"")+history+removal;
}
function render(root,notify,focus){
  var list=read(), chosen=list.find(function(a){return a.id===state.selected;});
  root.innerHTML='<div class="wrap nb-wrap"><div class="nb-hero"><div class="nb-top"><span class="nb-kicker">동네 동물 돌봄</span><span class="nb-local">기기 보관 · 비공개</span></div>'+
    '<h1>길냥이·강아지를 찾아라</h1><p>우연히 만난 아이에게 별명을 지어주고, 다음에 보이면 살핀 기록을 남겨요.</p>'+
    (chosen||state.form?'':action("new","＋ 만난 동물 기록","nb-accent"))+'</div>'+
    (chosen?detail(chosen):state.form?firstForm():notices("cat")+recordsView(list))+
    '<p class="nb-storage">계정 동기화·공유·지도 없이 이 브라우저에만 저장합니다. 사진·주소·GPS는 입력하지 않으며, 별도의 백업은 제공하지 않습니다.</p>'+
    '<button class="nb-link" type="button" data-act="go" data-tab="more">‹ 두근 더보기</button></div>';
  if(focus){var target=root.querySelector(focus);if(target){if(!/^(INPUT|BUTTON|SELECT)$/.test(target.tagName)) target.setAttribute("tabindex","-1");target.focus();}}
  if(root.dataset.neighborhoodBound)return;
  root.dataset.neighborhoodBound="1";
  root.addEventListener("change",function(e){
    if(e.target.name!=="kind"&&e.target.name!=="status")return;
    var form=e.target.closest("form");if(!form)return;
    var dog=form.querySelector(".nb-safety-dog"), help=form.querySelector(".nb-safety-help");
    var dogMode=!!(form.elements.kind&&form.elements.kind.value==="dog");
    var dogDetail=!!(form.dataset.nbForm==="log"&&read().some(function(a){return a.id===state.selected&&a.kind==="dog";}));
    if(dog)dog.hidden=!dogMode;
    if(help)help.hidden=!dogDetail&&(dogMode||form.elements.status.value!=="help");
  });
  root.addEventListener("click",function(e){
    var el=e.target.closest("[data-nb]");if(!el||!root.contains(el))return;
    var next=read(), active=next.find(function(a){return a.id===state.selected;}), act=el.dataset.nb;
    if(act==="new"){state.form=true;render(root,notify,'[name="name"]');return;}
    if(act==="cancel"){state.form=false;render(root,notify,'[data-nb="new"]');return;}
    if(act==="filter"){state.filter=el.dataset.value;render(root,notify,'[data-nb="filter"][aria-pressed="true"]');return;}
    if(act==="open"){state.selected=el.dataset.id;state.remove=false;render(root,notify,"#nb-detail-name");return;}
    if(act==="list"){var previous=state.selected;state.selected=null;state.remove=false;render(root,notify,'[data-id="'+previous+'"]');return;}
    if(!active)return;
    if(act==="follow"){active.follow=!active.follow;if(!write(next)){notify("기기에 저장할 수 없어요.");return;}notify(active.follow?"내 돌봄 목록에 담았어요.":"내 돌봄 목록에서 뺐어요.");render(root,notify,'[data-nb="follow"]');}
    if(act==="askRemove"||act==="unremove"){state.remove=act==="askRemove";render(root,notify,state.remove?'[data-nb="unremove"]':'[data-nb="askRemove"]');}
    if(act==="doRemove"){if(!write(next.filter(function(a){return a.id!==active.id;}))){notify("기록을 삭제하지 못했어요.");return;}state.selected=null;state.remove=false;notify("이 기록을 지웠어요.");render(root,notify,'[data-nb="new"]');}
  });
  root.addEventListener("submit",function(e){
    var form=e.target;if(!form.matches("[data-nb-form]"))return;
    e.preventDefault();var fields=new FormData(form);
    var date=String(fields.get("date")||""); if(!validDate(date)){notify("관찰한 날짜를 확인해 주세요.");return;}
    var entry={date:date,status:pick(statuses,fields.get("status"),"seen")};
    var next=read(), active=next.find(function(a){return a.id===state.selected;});
    if(form.dataset.nbForm==="add"){
      var name=String(fields.get("name")||"").trim();
      if(!nameOK(name)){notify("별명은 한글·영문·숫자로 24자 이내로 적어 주세요.");form.elements.name.focus();return;}
      if(next.length>=150){notify("기록은 최대 150마리까지 저장할 수 있어요.");return;}
      active={id:id(),name:name,kind:pick(kinds,fields.get("kind"),"cat"),zone:pick(zones,fields.get("zone"),"none"),follow:fields.has("follow"),logs:[entry]};
      next.unshift(active);
    }else if(active&&active.logs.length<60){ active.logs.unshift(entry); }
    else{notify(active?"한 동물의 기록은 최대 60개까지 저장할 수 있어요.":"기록을 찾지 못했어요.");return;}
    if(!write(next)){notify("기기에 저장할 수 없어요.");return;}
    state.selected=active.id;state.form=false;state.remove=false;notify("이 기기에 기록했어요.");render(root,notify,"#nb-detail-name");
  });
}
window.DGNeighborhood={render:render};
})();