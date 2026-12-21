'use strict'
const $=s=>document.getElementById(s),f=(x,d=4)=>x.toLocaleString('vi-VN',{minimumFractionDigits:d,maximumFractionDigits:d}),delta=x=>(x>0?'+':'')+f(x),diff=x=>'<b class="'+(x<0?'down':'up')+'">'+delta(x)+'</b>'
const gl='Gia Lai',bd='Bình Định',names=[gl,bd],metrics=packs[0].metrics,years=packs.slice(0,3),at=(i,n=gl)=>packs[i].data.find(r=>r.name===n),score=(i,n,j)=>at(i,n).scores[j],label=p=>p.year+' · '+p.data.length+' tỉnh, thành'
const menu=['Tổng quan','So sánh','Xếp hạng','Dự báo','Kế hoạch']
let page=0,metric=0,index=3,start=1,end=2,place=gl,focus=0,scenario={base:.6129,shift:0,rate:100,target:20,margin:0},plan=[],cutoff='2026-12-31'
const hero=(title,desc)=>'<div class="hero"><small>DTI PUBLIC　 /　 '+menu[page].toUpperCase()+'</small><h1>'+title+'</h1><p>'+desc+'</p></div>'
const stats=a=>'<div class="stats">'+a.map(([t,v,s])=>'<div class="kpi"><small>'+t+'</small><strong>'+v+'</strong><small>'+s+'</small></div>').join('')+'</div>'
const table=(h,r)=>'<div class="scroll"><table><thead><tr>'+h.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+r.map(a=>'<tr class="'+(a.includes(gl)||a.includes(bd)?'marked':'')+'">'+a.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
const sel=(title,opts,i,fn)=>'<label>'+title+'<select onchange="'+fn+'">'+opts.map((x,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+x+'</option>').join('')+'</select></label>'
const ms=()=>sel('Chỉ số',metrics,metric,'metric=+this.value;draw()')
const bar=(v,color='#2064c5')=>'<div class="meter"><i style="width:'+100*v+'%;background:'+color+'"></i></div>'
function chart(j){
const points=names.map(n=>years.map((p,i)=>[76+i*190,222-score(i,n,j)*175]))
return '<div class="legend"><span>Gia Lai</span><span>Bình Định</span></div><svg viewBox="0 0 530 263" role="img" aria-label="So sánh '+metrics[j]+' năm 2022 đến 2024">'+[0,.25,.5,.75,1].map(t=>'<path d="M45 '+(222-t*175)+'h465" stroke="#d7e3ef"/><text x="3" y="'+(227-t*175)+'" fill="#54708a" font-size="13">'+f(t,2)+'</text>').join('')+points.map((ps,k)=>{
let c=k?'#00877b':'#2064c5'
return '<polyline points="'+ps.join(' ')+'" stroke="'+c+'" stroke-width="3.5" fill="none"/>'+ps.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="'+c+'"/><text text-anchor="middle" x="'+x+'" y="'+(y+(y<points[1-k][i][1]||y===points[1-k][i][1]&&k===0?-12:21))+'" font-size="15" font-weight="600" fill="'+c+'">'+f(score(i,names[k],j))+'</text>').join('')
}).join('')+years.map((p,i)=>'<text x="'+(76+i*190)+'" y="260" text-anchor="middle" fill="#465e76">'+p.year+'</text>').join('')+'</svg>'
}
const base25={"1.1":[10,1],"1.2":[10,4],"1.3":[10,1],"1.4":[10,1],"1.5":[10,1],"2.1":[10,1],"2.2":[10,2],"2.3":[10,1],"2.4":[20,6],"3.1":[29.99,1],"3.2":[29.82,1],"3.3":[30,1],"3.4":[30,1],"3.5":[30,6],"3.6":[30,8],"3.7":[20,7],"4.1":[10,2],"4.2":[30,3],"4.3":[20,3],"4.4":[20,2],"4.5":[0,1],"4.6":[8,2],"5.1":[20,1],"5.2":[2.63,1],"5.3":[10,1],"5.4":[10,1],"5.5":[10,1],"5.6":[10,1],"5.7":[10,1],"5.8":[10,0],"6.1":[20,2],"6.2":[20,3],"6.3":[16.25,1],"6.4":[20,1],"6.5":[20,1],"6.6":[14.5,1],"6.8":[10,1],"6.9":[29.4,7],"7.1":[3.69,1],"7.2":[30,1],"7.3":[20,3],"7.4":[20,0],"7.5":[0,1],"8.1":[44.41,1],"8.2":[50,1],"8.3":[50,1]}
let show25=false,group25=0
const gap25=i=>base25[i.id]?Math.round((i.max-base25[i.id][0])*100):0
const fmt25=n=>typeof n==='number'?f(n,2):'—'
const evidence25=Object.values(base25).reduce((s,x)=>s+x[1],0)
function summary25(){
 const r=compute()
 const valid=plan.filter(i=>base25[i.id])
 const total=(a,fn)=>a.reduce((s,i)=>s+fn(i),0)
 const ceiling=total(valid,i=>i.max*100),gap=total(valid,i=>i.room),base=ceiling-gap
 const pct=n=>f(n*100/ceiling,2)+'%'
 const points=n=>f(n/100,2)
 const top=valid.filter(i=>i.room).sort((a,b)=>b.room-a.room).slice(0,5)
 const titles={'7.1':'Tỷ trọng kinh tế số trong GRDP','6.6':'Hồ sơ trực tuyến toàn trình','7.5':'Số lượng tên miền .vn','5.2':'Bảo đảm an toàn thông tin theo cấp độ','4.5':'Thành viên tổ công nghệ số cộng đồng'}
 const breakdown=groups.map(g=>{
  const a=valid.filter(i=>i.group===g.id),max=total(a,i=>i.max*100)
  const now=max-total(a,i=>i.room),gain=total(a,i=>i.gain)
  return {g,max,now,gain}
 })
 return `<div class="dash-pair">
 <section class="d25"><h2>Gia Lai · Tự chấm 2025</h2>
 <small>${valid.length} chỉ số có điểm. Chưa có dữ liệu cho mã 6.7.</small>
 <div class="ring-body">
 <div class="ring" style="--fill:${base*100/ceiling}%" role="img" aria-label="Đạt ${pct(base)} tổng điểm tối đa có dữ liệu"><div><strong>${pct(base)}</strong><small>điểm tối đa</small></div></div>
 <div class="ring-key"><div><span>Đã tự chấm</span><b>${points(base)}</b></div><div><span>Còn có thể tăng</span><b>${points(gap)}</b></div><small>Tối đa ${ceiling/100} điểm</small></div></div>
 <div class="row"><small>Chưa phải điểm công bố</small><button class="go" onclick="show25=true;group25=0;go(1)">Xem từng chỉ số →</button></div></section>
 <section class="d25"><h2>5 chỉ số còn nhiều dư địa nhất</h2>
 <small>Chiếm ${f(100*total(top,i=>i.room)/gap,1)}% tổng số điểm còn có thể tăng năm 2025.</small>
 <div class="gap-list">${top.map(i=>`<button class="gap-item" title="${i.name}" onclick="show25=true;group25=${Number(i.group)};go(1);document.getElementById('compare25').scrollIntoView()">
 <span><b>${i.id}</b> ${titles[i.id]||i.name}</span><strong>${points(i.room)} đ</strong>
 <span class="track" aria-hidden="true"><i style="width:${100*i.room/top[0].room}%"></i></span></button>`).join('')}</div>
 <small>Chọn một chỉ số để xem chi tiết nhóm.</small></section></div>
 <section class="d25 scenario"><div class="row"><div><h2>Gia Lai · Tự chấm 2025 và kịch bản 2026</h2><small>Tỷ lệ trên điểm tối đa từng nhóm. Nhóm Chính quyền số tính trên 190 điểm.</small></div>
 <button onclick="go(3)">Điều chỉnh mục tiêu Top ${scenario.target} →</button></div>
 <div class="projection"><span>Tổng dự kiến <b>${points(base+r.used)} / ${ceiling/100}</b></span><span>Phân bổ tăng <b>+${points(r.used)} điểm</b></span><span>Hạng mô phỏng <b>${r.rank} / 34</b></span></div>
 ${r.projected<r.goal?'<p class="notice">Dư địa hiện có chưa đủ để đạt ngưỡng mục tiêu.</p>':''}
 <div class="key25"><span>Tự chấm 2025</span><span>Tăng dự kiến</span><span>Phần còn lại</span></div>
 <div class="stacklist">${breakdown.map(({g,max,now,gain})=>`<div class="stackline">
 <span>${g.name}</span><div class="track" aria-hidden="true"><i style="width:${100*now/max}%"></i><i style="width:${100*gain/max}%"></i></div>
 <span class="value25">${f(now*100/max,2)}% → <b>${f((now+gain)*100/max,2)}%</b></span>
 <strong class="up">+${points(gain)} đ</strong></div>`).join('')}</div>
 <details><summary>Xem bảng điểm và số minh chứng</summary>${groupTable25()}</details>
 <small>Kịch bản theo giả định tại mục Dự báo. Điểm tăng được phân bổ theo dư địa từng chỉ số.</small></section>`
}

function tabs25(){
return '<div class="quick"><button aria-pressed="'+!show25+'" onclick="show25=false;draw()">Lịch sử 2022–2024</button><button aria-pressed="'+show25+'" onclick="show25=true;draw()">Gia Lai 2025–2026</button></div>'
}
function groupTable25(){
const parts=groups.map(g=>{
 const all=plan.filter(i=>i.group===g.id&&base25[i.id])
 const sum=fn=>all.reduce((a,i)=>a+fn(i),0)
 const base=sum(i=>Math.round(100*base25[i.id][0])),gain=sum(i=>i.gain)
 return [g.name,f(base/100,2),sum(i=>i.max),sum(i=>base25[i.id][1]),f(gain/100,2),f((base+gain)/100,2)]
})
return table(['Nhóm','Tự chấm 2025','Tối đa có dữ liệu','Minh chứng','Cần tăng','Kịch bản 2026'],parts)
}
function compare25(){
const r=compute()
return hero('Gia Lai 2025–2026','So sánh điểm tự chấm năm 2025 với phương án cải thiện cho năm 2026.')+tabs25()+stats([['Tự chấm 2025','838,69','46 chỉ số trên 990 điểm'],['Kịch bản 2026',f((83869+r.used)/100,2),'Mục tiêu Top '+scenario.target],['Phân bổ tăng',f(r.used/100,2),'Tối đa có thể tăng 151,31'],['Minh chứng',evidence25,'Lượt tham chiếu theo chỉ số']])+
'<section><div class="row"><h2>Tổng hợp theo nhóm</h2><button onclick="go(3)">Điều chỉnh dự báo →</button></div><p>Riêng nhóm Chính quyền số chỉ tính trên 190 điểm do thiếu chỉ số 6.7. Điểm tự chấm và dự báo không phải kết quả xếp hạng công bố.</p>'+groupTable25()+'</section>'+breakdown25()
}
function projection25(){
const r=compute()
return '<section><h2>Ước tính DTI Gia Lai sau hợp nhất</h2>'+table(['Địa phương','DTI 2024 · 34 tỉnh','Ước tính 2025','Kịch bản 2026'],[[gl,f(at(3).scores[0]),f(scenario.base),f(r.projected/10000)]])+'<small>Chưa có điểm DTI công bố 2025 trong bộ dữ liệu này. Ước tính 2025 mặc định giữ mốc quy đổi 2024 và có thể chỉnh tại ô DTI nền giả định. Mô hình chỉ quy đổi phần điểm tăng so với tự chấm 2025. Không dùng tỷ lệ 838,69/990 làm DTI công bố.</small></section>'
}
function breakdown25(){
let r=compute()
return '<section><div class="row filters"><h2>Gia Lai · Tự chấm 2025 và kịch bản 2026</h2>'+sel('Nhóm chỉ số',['Tất cả 8 nhóm',...groups.map(g=>g.name)],group25,'group25=+this.value;let pos=this.getBoundingClientRect().top;draw();scrollBy(0,document.getElementById(\'compare25\').parentNode.querySelector(\'select\').getBoundingClientRect().top-pos)')+'</div><p>Trên toàn bộ 46 chỉ số, điểm tự chấm từ <b>838,69</b> lên <b>'+f((83869+r.used)/100,2)+'</b> trên 990 điểm nếu thực hiện được mức tăng đề xuất.</p><small>Minh chứng được tính theo số tệp và liên kết khác nhau ghi nhận ở mỗi chỉ số. Không tính mô tả bằng chữ. Dấu — là thiếu dữ liệu, khác với 0 điểm.</small><div id="compare25">'+table(['Mã','Chỉ số','Tự chấm 2025','Tối đa','Minh chứng','Dư địa','Cần tăng','Kịch bản 2026'],plan.filter(i=>!group25||i.group===String(group25)).map(i=>{
 const v=base25[i.id]
 return [i.id,i.name,v?f(v[0],2):'—',i.max,v?v[1]:'—',v?f(i.room/100,2):'—',v?f(i.gain/100,2):'—',v?f(v[0]+i.gain/100,2):'—']
}))+'</div><small>Chỉ số 6.7 chưa có dữ liệu. Tỷ lệ quy đổi điểm sang DTI là giả định mô phỏng, không dùng để xác nhận hạng thực tế.</small></section>'
}


let radarIndex=3,radarPeer=''
function peerOptions(){
 const data=packs[radarIndex].data
 const cities=data.map(x=>x.name).filter(n=>n!==gl).sort((a,b)=>a.replace(/^TP\. /,'').localeCompare(b.replace(/^TP\. /,''),'vi'))
 return '<option value="">Đứng đầu · '+data.find(x=>x.rank[0]===1).name+'</option>'+cities.map(n=>'<option'+(n===radarPeer?' selected':'')+'>'+n+'</option>').join('')
}
function changeRadarYear(id){
 radarIndex=id
 const unavailable=radarPeer&&!packs[id].data.some(x=>x.name===radarPeer)
 const previous=radarPeer
 if(unavailable)radarPeer=''
 $('radarPeer').innerHTML=peerOptions()
 $('radarBody').innerHTML=radarBody()
 $('radarNote').textContent=unavailable?previous+' không có trong bảng này. Đã chuyển sang địa phương đứng đầu.':''
}
function radarBlock(){
 return `<section id="radar"><div class="row"><div><h2>So sánh 8 nhóm chỉ số DTI của Gia Lai</h2><small>Điểm từng nhóm trên thang 0–1. Càng xa tâm, điểm càng cao.</small></div>
 <div class="radarFilters">${sel('Năm và phạm vi biểu đồ',packs.map(label),radarIndex,"changeRadarYear(+this.value)")}
 <label>Tỉnh, thành phố so sánh<select id="radarPeer" onchange="radarPeer=this.value;$('radarNote').textContent='';$('radarBody').innerHTML=radarBody()">${peerOptions()}</select></label></div></div>
 <div role="status" id="radarNote"></div>
 <div id="radarBody" aria-live="polite">${radarBody()}</div></section>`
}
function radarBody(){
 const pack=packs[radarIndex],data=pack.data,peer=data.find(x=>radarPeer?x.name===radarPeer:x.rank[0]===1)
 const labels=['Nhận thức số','Thể chế số','Hạ tầng số','Nhân lực số','An toàn thông tin mạng','Chính quyền số','Kinh tế số','Xã hội số']
 const peerName=peer.name.replace(/^TP\. /,'')
 const values=[at(radarIndex).scores.slice(1),labels.map((_,j)=>data.reduce((s,r)=>s+r.scores[j+1],0)/data.length),peer.scores.slice(1)]
 const series=[gl,'Trung bình cả nước',peer.name+' (hạng '+peer.rank[0]+')'],colors=['#1858c0','#00786c','#ba590b']
 const differences=labels.map((_,i)=>values[0][i]-values[1][i])
 const lowest=differences.indexOf(Math.min(...differences))
 const gaps=labels.map((_,i)=>values[0][i]-values[2][i])
 const point=(j,v)=>[280+177*v*Math.sin(j*Math.PI/4),224-177*v*Math.cos(j*Math.PI/4)].map(n=>+n.toFixed(2))
 const poly=s=>s.map((v,j)=>point(j,v).join(',')).join(' ')
 const coords=[[280,22],[439,73],[511,218],[440,387],[280,434],[115,387],[49,218],[121,73]]
 const title=(j)=>labels[j]+' — '+series.map((n,i)=>n+' '+f(values[i][j])).join(', ')
 const rings=[1,.8,.6,.4,.2].map((v,i)=>`<polygon points="${poly(labels.map(()=>v))}" stroke="#bfcede" fill="${i%2?'#fff':'#f2f7fb'}"/>`).join('')
 const axes=labels.map((s,j)=>{
  const [x,y]=point(j,1),[tx,ty]=coords[j],lines=j===2?['Hạ tầng','số']:j===6?['Kinh tế','số']:[s]
  return `<path d="M280 224L${x} ${y}" stroke="#c6d4e2"/><text x="${tx}" y="${ty}" text-anchor="middle" font-size="17" font-weight="600" fill="#203c59">${lines.map((l,i)=>`<tspan x="${tx}" dy="${i?20:0}">${l}</tspan>`).join('')}</text>`
 }).join('')
 const shapes=[2,1,0].map(k=>`<polygon data-line="${k}" points="${poly(values[k])}" stroke="${colors[k]}" stroke-width="${k?3:4}" stroke-linejoin="round" stroke-dasharray="${['none','9 5','3 5'][k]}" fill="${colors[k]}" fill-opacity="${k?0:.105}"/>`).join('')
 const markers=[2,1,0].map(k=>values[k].map((v,j)=>{
  const [x,y]=point(j,v)
  return `<g transform="translate(${x} ${y})" fill="${colors[k]}" stroke="white" stroke-width="1.3"><title>${title(j)}</title>${['<circle r="5"/>','<rect x="-5" y="-5" width="10" height="10"/>','<path d="M0 -9L9 0L0 9L-9 0Z"/>'][k]}</g>`
 }).join('')).join('')
 const ticks=[0,.2,.4,.6,.8,1].map(v=>`<text x="${280+v*68}" y="${228-v*164}" text-anchor="middle" font-size="13" fill="#405b78" stroke="#fff" stroke-width="4" paint-order="stroke">${v===0?'0':f(v,1)}</text>`).join('')
 const rows=labels.map((s,j)=>[s,...values.map(a=>f(a[j])),diff(gaps[j]),diff(differences[j])])
 return `<div class="radarLegend">${series.map((n,k)=>`<span style="color:${colors[k]}"><i style="border-top-style:${['solid','dashed','dotted'][k]}"></i>${n}</span>`).join('')}</div>
 <div class="radarGrid"><svg role="img" viewBox="0 0 560 450" aria-label="Biểu đồ radar DTI ${label(pack)} của Gia Lai, trung bình cả nước và ${peer.name}. Xem bảng số liệu kèm theo.">${rings+axes+shapes+ticks+markers}</svg>
 <div class="radarNumbers">${table(['Nhóm chỉ số',gl,'TB cả nước',peerName,'So với '+peerName,'So với TB'],rows)}
 <p>So với <b>${peer.name}</b>, Gia Lai cao hơn ở <b>${gaps.filter(x=>x>0).length}</b> nhóm, bằng điểm ở <b>${gaps.filter(x=>x===0).length}</b> nhóm và thấp hơn ở <b>${gaps.filter(x=>x<0).length}</b> nhóm. Gia Lai vượt trung bình cả nước ở ${differences.filter(x=>x>0).length}/8 nhóm. ${differences[lowest]<0?'Nhóm '+labels[lowest]+' thấp hơn trung bình nhiều nhất ('+f(-differences[lowest])+' điểm).':''}</p></div></div>
 <small>DTI tổng thể năm ${pack.year} · Gia Lai ${f(at(radarIndex).scores[0])} (hạng ${at(radarIndex).rank[0]}/${data.length}) · ${peer.name} ${f(peer.scores[0])} (hạng ${peer.rank[0]}/${data.length}). Hai cột chênh lệch lấy điểm Gia Lai trừ điểm của ${peer.name} và trung bình cộng ${data.length} tỉnh, thành.</small>`
}


function overview(){
let a=at(3),b=at(2),c=at(2,bd),avg=packs[3].data.reduce((s,x)=>s+x.scores[0],0)/34
return hero('Chỉ số chuyển đổi số Gia Lai','Tra cứu DTI 2022–2024, điểm tự chấm Gia Lai 2025 và kịch bản năm 2026.')+stats([['Gia Lai · 34 tỉnh',f(a.scores[0]),'2024 • Hạng '+a.rank[0]+'/34'],['Trung bình 34 tỉnh',f(avg),'Năm 2024'],['Gia Lai · 63 tỉnh',f(b.scores[0]),'2024 • Hạng '+b.rank[0]+'/63'],['Bình Định · 63 tỉnh',f(c.scores[0]),'2024 • Hạng '+c.rank[0]+'/63']])+radarBlock()+summary25()+
'<div class="dual"><section><h2>Diễn biến DTI tổng thể</h2><small>Cùng phạm vi 63 tỉnh, thành trước hợp nhất</small>'+chart(0)+'<button onclick="show25=false;go(1)">So sánh từng chỉ số →</button></section><section><div class="row"><h2>Gia Lai theo 8 nhóm</h2><small>2024 · 34 tỉnh</small></div>'+groups.map((g,i)=>'<div class="row"><span>'+g.name+'</span><b>'+f(a.scores[i+1])+'</b></div>'+bar(a.scores[i+1],i>4?'#00877b':'#2064c5')).join('')+'</section></div><section><h2>Phạm vi dữ liệu</h2>Hai bảng năm 2024 phản ánh địa giới khác nhau. Bảng 34 tỉnh sử dụng kết quả quy đổi sau hợp nhất. Không coi chênh lệch giữa hai bảng là mức tăng trưởng theo thời gian.<div class="quick"><button onclick="go(2)">Xếp hạng toàn quốc</button><button class="go" onclick="go(3)">Thử mục tiêu 2026 →</button></div></section>'
}
function compare(){
if(show25)return compare25()
let a=at(start,place),b=at(end,place),moves=groups.map((g,i)=>({g,d:b.scores[i+1]-a.scores[i+1]})).sort((x,y)=>y.d-x.d)
return hero('Gia Lai và Bình Định','Đối chiếu cùng phạm vi 63 tỉnh, thành. Chọn chỉ số để cập nhật biểu đồ.')+tabs25()+
'<section><div class="row filters">'+ms()+sel('Địa phương phân tích',names,names.indexOf(place),'place=names[this.value];draw()')+sel('Cặp năm',['2022 → 2023','2023 → 2024','2022 → 2024'],start===0&&end===2?2:start,'[start,end]=[[0,1],[1,2],[0,2]][this.value];draw()')+'</div></section><div class="dual"><section><h2>'+metrics[metric]+'</h2>'+chart(metric)+'</section><section><h2>'+place+' · '+years[start].year+' → '+years[end].year+'</h2>'+metrics[metric]+' thay đổi '+diff(b.scores[metric]-a.scores[metric])+'. Hạng '+a.rank[metric]+' → '+b.rank[metric]+'.<p>Những nhóm biến động mạnh nhất theo giá trị tuyệt đối</p>'+moves.sort((x,y)=>Math.abs(y.d)-Math.abs(x.d)).slice(0,3).map(x=>'<div class="row">'+x.g.name+diff(x.d)+'</div>'+bar(Math.abs(x.d),x.d<0?'#be562e':'#00877b')).join('')+'<small>Biến động điểm chỉ giúp khoanh vùng cần rà soát. Cần đối chiếu dữ liệu đầu vào, cách chấm và minh chứng để kết luận nguyên nhân.</small></section></div><section><h2>Chi tiết biến động của '+place+'</h2>'+table(['Chỉ số',years[start].year,years[end].year,'Chênh lệch','Hạng đầu','Hạng cuối'],metrics.map((m,j)=>[m,f(a.scores[j]),f(b.scores[j]),diff(b.scores[j]-a.scores[j]),a.rank[j],b.rank[j]]))+'</section>'
}
function rank(){
let p=packs[index]
return hero('Xếp hạng toàn quốc','Giữ nguyên thứ hạng công bố khi tìm kiếm hoặc lọc địa phương.')+'<section><div class="row filters">'+sel('Năm và phạm vi',packs.map(label),index,'index=+this.value;draw()')+ms()+'<label>Tìm địa phương<input type="search" oninput="ranks(this.value)" placeholder="Ví dụ: Gia Lai"></label><button onclick="window.print()">In / PDF</button></div><div id="list"></div></section>'
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d')
function ranks(q=''){
let p=packs[index],r=p.data.filter(x=>norm(x.name).includes(norm(q.trim()))).sort((x,y)=>x.rank[metric]-y.rank[metric])
$('list').innerHTML=r.length?table(['Hạng','Địa phương',metrics[metric],'Chi tiết'],r.map(x=>[x.rank[metric],x.name,f(x.scores[metric])+bar(x.scores[metric],x.name===gl?'#c65317':x.name===bd?'#00877b':'#2064c5'),'<button onclick="detailAt('+p.data.indexOf(x)+')">Xem 8 nhóm</button>'])):'Không tìm thấy địa phương.'
}
function detailAt(i){
let p=packs[index],x=p.data[i]
$('detail').innerHTML='<div class="row"><h2>'+x.name+' · '+label(p)+'</h2><button onclick="$(\'detail\').close()">Đóng</button></div>'+table(['Chỉ số','Điểm','Hạng'],metrics.map((m,j)=>[m,f(x.scores[j]),x.rank[j]]))
$('detail').showModal()
}
function forecast(){
const fields=[['target','Hạng mục tiêu',1,34,1],['base','DTI nền giả định',0,1,.0001],['shift','Đối thủ tăng (DTI)',-.1,.1,.0001],['rate','Ghi nhận (%)',1,100,1],['margin','Dự phòng (DTI)',0,.1,.0001]]
return hero('Dự báo thứ hạng 2026','Gia Lai sau hợp nhất · Dư địa tăng điểm theo hồ sơ tự chấm năm 2025. Mốc xếp hạng tham khảo là bảng 34 tỉnh, thành năm 2024.')+
'<section><h2>Thiết lập giả định cho Gia Lai</h2><div class="quick">'+[5,10,15,20].map(t=>'<button aria-pressed="'+(scenario.target===t)+'" onclick="scenario.target='+t+';draw()">Top '+t+'</button>').join('')+'</div><form class="row filters" onsubmit="event.preventDefault();calculate(this)">'+fields.map(([n,l,a,b,s])=>'<label>'+l+'<input name="'+n+'" type="number" required min="'+a+'" max="'+b+'" step="'+s+'" value="'+scenario[n]+'"></label>').join('')+'<button class="go">Phân tích mục tiêu</button></form><small>Mỗi điểm cải thiện giả định tương ứng 0,001 DTI khi được ghi nhận 100%. Các tỉnh khác cùng thay đổi theo tham số đã nhập. Để vượt hạng đồng điểm, mô hình cộng 0,0001 vào ngưỡng đối thủ.</small></section>'+result()+
projection25()+breakdown25()
}
function calculate(form){scenario=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,+v]));draw()}
function compute(){
const {base,rate,margin,shift,target}=scenario
let other=packs[3].data.filter(x=>x.name!==gl).map(x=>Math.round(10000*Math.max(0,Math.min(1,x.scores[0]+shift)))).sort((a,b)=>b-a)
let goal=(target===34?0:other[target-1]+1)+Math.round(margin*10000),origin=Math.round(base*10000)
let need=Math.max(0,Math.ceil((goal-origin)*1000/rate-1e-8))
plan=items.map(i=>({...i,room:gap25(i),gain:0}))
let total=plan.reduce((a,b)=>a+b.room,0),used=Math.min(need,total),left=used
for(let x of plan){x.gain=Math.floor(x.room*used/total);left-=x.gain}
for(let x of [...plan].sort((a,b)=>b.room-a.room))if(left&&x.gain<x.room){x.gain++;left--}
let projected=Math.min(10000,origin+Math.floor(used*rate/1000+1e-8))
return {need,goal,projected,used,rank:1+other.filter(x=>x>=projected).length}
}
function result(){
let {need,goal,projected,rank,used}=compute()
return stats([['Ngưỡng mục tiêu',f(goal/10000),'Top '+scenario.target],['Cần tăng',f(need/100,2),'Điểm quy đổi giả định'],['DTI dự kiến',f(projected/10000),'Sau khi phân bổ'],['Hạng dự kiến',rank+' / 34','Giả định bất lợi khi hòa điểm']])+
'<section><div class="row"><h2>Phân bổ theo nhóm</h2><button class="go" onclick="go(4)">Xem 47 giải pháp →</button></div>'+(projected<goal?'<div class="notice">Chưa đạt ngưỡng dự kiến. Khả năng phân bổ tối đa theo giả định này là '+f(used/100,2)+' điểm.</div>':'')+
'<p>Phần tăng được chia theo chênh lệch giữa điểm tối đa và điểm tự chấm 2025 của mỗi chỉ số. Mã 6.7 thiếu số liệu nên không phân bổ. Điểm tăng là mục tiêu tham khảo, cần kiểm tra điều kiện chấm của từng chỉ số.</p>'+groupTable25()+'</section>'
}
const columns=['Mã','Chỉ số','Điểm tăng','Giải pháp','Chủ trì dự kiến','Phối hợp','Sản phẩm','Hạn dự kiến','Tự chấm 2025','Số minh chứng','Mục tiêu 2026','Điểm tối đa']
function rows(){return plan.map(i=>[i.id,i.name,base25[i.id]?i.gain/100:'—',i.action,i.lead,i.partners,i.product,new Date(Date.UTC(2026,0,1)+Math.floor((Date.parse(cutoff)-Date.UTC(2026,0,1))*[0,.4,.7,1][i.phase])).toISOString().slice(0,10),base25[i.id]?.[0]??'—',base25[i.id]?.[1]??'—',base25[i.id]?+(base25[i.id][0]+i.gain/100).toFixed(2):'—',i.max])}
function tasks(){
let r=compute()
return hero('Kế hoạch cải thiện DTI','Dự thảo mô phỏng cho Gia Lai, mục tiêu Top '+scenario.target+' năm 2026. Các cơ quan và thời hạn chỉ là gợi ý.')+
'<section><div class="row filters"><button onclick="go(3)">← Sửa mục tiêu</button>'+sel('Nhóm chỉ số',['Cả 8 nhóm',...groups.map(g=>g.name)],focus,'focus=+this.value;draw()')+'<label>Hạn cuối năm 2026<input type="date" required min="2026-01-01" max="2026-12-31" value="'+cutoff+'" onchange="if(this.checkValidity()){cutoff=this.value;draw()}else this.reportValidity()"></label><button class="go" onclick="excel()">Xuất Excel 47 chỉ số</button></div><p>Điểm phân bổ '+f(r.used/100,2)+' trên '+f(r.need/100,2)+' điểm cần tăng. Các mốc đề xuất tính từ 01/01/2026 đến hạn cuối theo tỷ lệ 40%, 70% và 100%. Dòng 0 điểm tăng là nhiệm vụ duy trì. Dấu gạch ngang biểu thị thiếu dữ liệu.</p><div id="plan">'+table(['Mã','Chỉ số','Tự chấm 2025','Minh chứng','Điểm tăng','Mục tiêu 2026','Giải pháp','Chủ trì dự kiến','Thời hạn'],rows().filter(x=>!focus||x[0].startsWith(focus+'.')).map(x=>[x[0],x[1],fmt25(x[8]),x[9],fmt25(x[2]),fmt25(x[10]),x[3],x[4],x[7]]))+'</div></section>'
}
async function excel(){
let r=compute(),z=new JSZip(),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const ns='http://schemas.openxmlformats.org/',doc=ns+'officeDocument/2006/relationships',ss=ns+'spreadsheetml/2006/main'
const sheets=[['Kịch bản',[['Gia Lai 2026','Dự thảo mô phỏng'],['Hạng mục tiêu',scenario.target],['DTI nền',scenario.base],['Tăng của đối thủ',scenario.shift],['Ghi nhận (%)',scenario.rate],['Biên dự phòng',scenario.margin],['Điểm cần tăng',r.need/100],['Điểm đã phân bổ',r.used/100],['Hạng dự kiến',r.rank],['Tự chấm Gia Lai 2025',838.69],['Tối đa có dữ liệu',990],['Điểm dự kiến 2026',+(838.69+r.used/100).toFixed(2)],['Dữ liệu','46 chỉ số tự chấm 2025, thiếu 6.7. Thứ hạng tham chiếu bảng 34 tỉnh năm 2024.'],['Phương pháp','Mỗi điểm tăng tương ứng 0,001 DTI khi ghi nhận 100%.'],['Phân bổ','Theo chênh lệch giữa mức tối đa và tự chấm 2025 của từng chỉ số.'],['Lưu ý','Chỉ là đề xuất. Cần rà soát trước khi giao nhiệm vụ.']]],['Phân công',[columns,...rows()]]]
const rel=(t,id,p)=>'<Relationship Id="rId'+id+'" Type="'+doc+'/'+t+'" Target="'+p+'"/>',rels=x=>'<Relationships xmlns="'+ns+'package/2006/relationships">'+x+'</Relationships>'
z.file('[Content_Types].xml','<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'+sheets.map((_,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>')
z.file('_rels/.rels',rels(rel('officeDocument',1,'xl/workbook.xml')))
z.file('xl/workbook.xml','<workbook xmlns="'+ss+'" xmlns:r="'+doc+'"><sheets>'+sheets.map(([n],i)=>'<sheet name="'+n+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>')
z.file('xl/_rels/workbook.xml.rels',rels(sheets.map((_,i)=>rel('worksheet',i+1,'worksheets/sheet'+(i+1)+'.xml')).join('')))
sheets.forEach(([,lines],i)=>z.file('xl/worksheets/sheet'+(i+1)+'.xml','<worksheet xmlns="'+ss+'"><cols>'+(i?[10,65,16,85,38,58,60,19,19,19,20,18]:[28,82]).map((v,j)=>'<col min="'+(j+1)+'" max="'+(j+1)+'" width="'+v+'" customWidth="1"/>').join('')+'</cols><sheetData>'+lines.map((a,k)=>'<row r="'+(k+1)+'">'+a.map((v,j)=>'<c r="'+String.fromCharCode(65+j)+(k+1)+'" '+(typeof v==='number'?'t="n"><v>'+v+'</v>':'t="inlineStr"><is><t>'+esc(v)+'</t></is>')+'</c>').join('')+'</row>').join('')+'</sheetData></worksheet>'))
let a=document.createElement('a');a.href=URL.createObjectURL(await z.generateAsync({type:'blob',compression:'DEFLATE'}));a.download='DTI-Gia-Lai-2026-Top-'+scenario.target+'.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function go(i){page=i;draw();scrollTo(0,0)}
function draw(){
document.querySelector('nav').innerHTML=menu.map((n,i)=>'<button '+(i===page?'class="active" aria-current="page"':'')+' onclick="go('+i+')">'+n+'</button>').join('')
$('view').innerHTML=[overview,compare,rank,forecast,tasks][page]()
if(page===2)ranks()
}
draw()

