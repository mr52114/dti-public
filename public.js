'use strict'
const $=s=>document.getElementById(s),f=(x,d=4)=>x.toLocaleString('vi-VN',{minimumFractionDigits:d,maximumFractionDigits:d}),delta=x=>(x>0?'+':'')+f(x),diff=x=>'<b class="'+(x<0?'down':'up')+'">'+delta(x)+'</b>'
const gl='Gia Lai',bd='Bình Định',names=[gl,bd],metrics=packs[0].metrics,years=packs.slice(0,3),at=(i,n=gl)=>packs[i].data.find(r=>r.name===n),score=(i,n,j)=>at(i,n).scores[j],label=p=>p.year+' · '+p.data.length+' tỉnh, thành'
const menu=['Tổng quan','So sánh','Xếp hạng','Dự báo','Kế hoạch','Báo cáo']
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
const referencePack=()=>packs.filter(p=>p.year<=2025&&p.data.length===34).at(-1)
const currentTotal=()=>Object.values(base25).reduce((n,x)=>n+Math.round(x[0]*100),0)
const currentMax=()=>items.reduce((n,i)=>n+(base25[i.id]?i.max:0),0)
let evidence25=Object.values(base25).reduce((s,x)=>s+x[1],0)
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
 <small>${valid.length} chỉ số có điểm. </small>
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
 <button onclick="openStudio(0)">Điều chỉnh mục tiêu Top ${scenario.target} →</button></div>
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
return hero('Gia Lai 2025–2026','So sánh điểm tự chấm năm 2025 với phương án cải thiện cho năm 2026.')+tabs25()+stats([['Tự chấm 2025',f(currentTotal()/100,2),Object.keys(base25).length+' chỉ số trên '+currentMax()+' điểm'],['Kịch bản 2026',f((currentTotal()+r.used)/100,2),'Mục tiêu Top '+scenario.target],['Phân bổ tăng',f(r.used/100,2),'Tối đa có thể tăng 151,31'],['Minh chứng',evidence25,'Lượt tham chiếu theo chỉ số']])+
'<section><div class="row"><h2>Tổng hợp theo nhóm</h2><button onclick="openStudio(0)">Điều chỉnh dự báo →</button></div><p>Riêng nhóm Chính quyền số chỉ tính trên chỉ số có dữ liệu. Điểm tự chấm và dự báo không phải kết quả xếp hạng công bố.</p>'+groupTable25()+'</section>'+breakdown25()
}
function projection25(){
const r=compute()
return '<section><h2>Ước tính DTI Gia Lai sau hợp nhất</h2>'+table(['Địa phương','DTI 2024 · 34 tỉnh','Ước tính 2025','Kịch bản 2026'],[[gl,f(at(3).scores[0]),f(scenario.base),f(r.projected/10000)]])+'<small>Chưa có điểm DTI công bố 2025 trong bộ dữ liệu này. Ước tính 2025 mặc định giữ mốc quy đổi 2024 và có thể chỉnh tại ô DTI nền giả định. Mô hình chỉ quy đổi phần điểm tăng so với tự chấm 2025. Không dùng tỷ lệ tự chấm làm DTI công bố.</small></section>'
}
function breakdown25(){
let r=compute()
return '<section><div class="row filters"><h2>Gia Lai · Tự chấm 2025 và kịch bản 2026</h2>'+sel('Nhóm chỉ số',['Tất cả 8 nhóm',...groups.map(g=>g.name)],group25,'group25=+this.value;let pos=this.getBoundingClientRect().top;draw();scrollBy(0,document.getElementById(\'compare25\').parentNode.querySelector(\'select\').getBoundingClientRect().top-pos)')+'</div><p>Trên toàn bộ các chỉ số có dữ liệu, điểm tự chấm từ <b>'+f(currentTotal()/100,2)+'</b> lên <b>'+f((currentTotal()+r.used)/100,2)+'</b> trên '+currentMax()+' điểm nếu thực hiện được mức tăng đề xuất.</p><small>Minh chứng được tính theo số tệp và liên kết khác nhau ghi nhận ở mỗi chỉ số. Không tính mô tả bằng chữ. Dấu — là thiếu dữ liệu, khác với 0 điểm.</small><div id="compare25">'+table(['Mã','Chỉ số','Tự chấm 2025','Tối đa','Minh chứng','Dư địa','Cần tăng','Kịch bản 2026'],plan.filter(i=>!group25||i.group===String(group25)).map(i=>{
 const v=base25[i.id]
 return [i.id,i.name,v?f(v[0],2):'—',i.max,v?v[1]:'—',v?f(i.room/100,2):'—',v?f(i.gain/100,2):'—',v?f(v[0]+i.gain/100,2):'—']
}))+'</div><small> Tỷ lệ quy đổi điểm sang DTI là giả định mô phỏng, không dùng để xác nhận hạng thực tế.</small></section>'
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
let ref=referencePack(),a=ref.data.find(x=>x.name===gl),b=at(2),c=at(2,bd),avg=ref.data.reduce((s,x)=>s+x.scores[0],0)/34
return (location.origin==='https://mr52114.github.io'?'<section><h2>Địa chỉ mới của DTI Gia Lai</h2><p>Nếu đã lưu kế hoạch riêng, hãy xuất bản lưu trên trang này rồi nhập ở mục Quản trị và báo cáo tại địa chỉ mới.</p><div class="row"><button onclick="archiveBrowser()">Xuất bản lưu trình duyệt</button><a href="https://dtigialai.github.io/" target="_blank" rel="noopener noreferrer">Mở dtigialai.github.io</a></div></section>':'')+hero('Chỉ số chuyển đổi số Gia Lai','Tra cứu DTI 2022–2024, điểm tự chấm Gia Lai 2025 và kịch bản năm 2026.')+stats([['Gia Lai · 34 tỉnh',f(a.scores[0]),ref.year+' • Hạng '+a.rank[0]+'/34'],['Trung bình 34 tỉnh',f(avg),'Năm '+ref.year],['Gia Lai · 63 tỉnh',f(b.scores[0]),'2024 • Hạng '+b.rank[0]+'/63'],['Bình Định · 63 tỉnh',f(c.scores[0]),'2024 • Hạng '+c.rank[0]+'/63']])+introStudio()+radarBlock()+summary25()+
'<div class="dual"><section><h2>Diễn biến DTI tổng thể</h2><small>Cùng phạm vi 63 tỉnh, thành trước hợp nhất</small>'+chart(0)+'<button onclick="show25=false;go(1)">So sánh từng chỉ số →</button></section><section><div class="row"><h2>Gia Lai theo 8 nhóm</h2><small>2024 · 34 tỉnh</small></div>'+groups.map((g,i)=>'<div class="row"><span>'+g.name+'</span><b>'+f(a.scores[i+1])+'</b></div>'+bar(a.scores[i+1],i>4?'#00877b':'#2064c5')).join('')+'</section></div><section><h2>Phạm vi dữ liệu</h2>Hai bảng năm 2024 phản ánh địa giới khác nhau. Bảng 34 tỉnh sử dụng kết quả quy đổi sau hợp nhất. Không coi chênh lệch giữa hai bảng là mức tăng trưởng theo thời gian.<div class="quick"><button onclick="go(2)">Xếp hạng toàn quốc</button><button class="go" onclick="openStudio(0)">Thử mục tiêu 2026 →</button></div></section>'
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
const initial={base:.6129,shift:0,rate:100,target:20,margin:0}
let fixed={},studioTab=0,scoreFilter=0,scoreGroup=0,planFilter=0,agency='',since='2026-01-01',edits={},scoreSearch='',taskSearch=''
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const pts=n=>f(n/100,2), dayVN=s=>s.split('-').reverse().join('/'),totalOf=(a,fn)=>a.reduce((s,t)=>s+fn(t),0)
const hasPin=id=>Object.hasOwn(fixed,id)
function simulate(s,locks){
 const {base,rate,margin,shift,target}=s
 const rivals=referencePack().data.filter(x=>x.name!==gl).map(x=>({name:x.name,score:Math.round(10000*Math.max(0,Math.min(1,x.scores[0]+shift)))})).sort((a,b)=>b.score-a.score)
 const rival=rivals[target-1],floor=rival?rival.score+1:0,goal=floor+Math.round(margin*10000),origin=Math.round(base*10000)
 const need=Math.max(0,Math.ceil((goal-origin)*1000/rate-1e-8))
 const list=items.map(i=>({...i,room:gap25(i),gain:Math.min(locks[i.id]??0,gap25(i))}))
 const free=list.filter(i=>i.room&&!Object.hasOwn(locks,i.id))
 const pinned=totalOf(list,i=>i.gain),available=totalOf(free,i=>i.room),usable=available+pinned
 const extra=Math.min(available,Math.max(0,need-pinned))
 let left=extra
 for(const i of free){i.gain=Math.floor(i.room*extra/available);left-=i.gain}
 for(const i of free.sort((a,b)=>b.room-a.room))if(left&&i.gain<i.room){i.gain++;left--}
 const used=extra+pinned
 const project=c=>Math.min(10000,origin+Math.floor(c*rate/1000+1e-8))
 const projected=project(used),rankAt=v=>1+rivals.filter(x=>x.score>=v).length
 return {list,need,used,rank:rankAt(projected),baseRank:rankAt(origin),best:rankAt(project(usable)),goal,floor,projected,rival,usable,pinned,ok:projected>=goal,short:Math.max(0,need-used)}
}
function compute(){const r=simulate(scenario,fixed);plan=r.list;return r}
const actions=['Dự báo thứ hạng','Kiểm soát điểm','So sánh kịch bản']
function openStudio(t){if(!applyPending())return;studioTab=t;go(3)}
function applyPending(){
 const form=document.querySelector('.assumptions')
 if(!form)return true
 if(!form.reportValidity())return false
 scenario=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,+v]))
 return true
}
function launchPlan(){tracking=false;if(!applyPending())return;focus=0;planFilter=0;taskSearch='';agency='';go(4)}
function introStudio(){
 const r=compute()
 return `<section class="shortcut"><div><small>GIA LAI　/　KỊCH BẢN 2026</small><h2>Top ${scenario.target} · Cần tăng ${pts(r.need)} điểm</h2><span>${r.ok?'Đủ dư địa theo giả định':'Chưa đủ dư địa'} · Hạng mô phỏng ${r.rank}/34</span></div><div class="tools"><button class="go" onclick="openStudio(0)">Dự báo thứ hạng</button><button onclick="openStudio(1)">Kiểm soát điểm</button><button onclick="openStudio(2)">So sánh kịch bản</button><button onclick="launchPlan()">Lập kế hoạch →</button><button onclick="switchWork(true)">Tiến độ</button><button onclick="openCloud()">Đăng nhập đơn vị</button></div></section>`
}
function heading(r,planning=false){
 return `<div class="studioHead"><div><small>GIA LAI　/　DTI 2026　/　MÔ PHỎNG</small><h1>${planning?(tracking?'Tiến độ thực hiện DTI':'Kế hoạch cải thiện DTI'):'Dự báo và kiểm soát điểm'}</h1><span>Hồ sơ 2025 · ${f(currentTotal()/100,2)}/${currentMax()} điểm tự chấm · ${Object.keys(base25).length} chỉ số có dữ liệu</span></div><div class="tools">${planning?'<button onclick="openStudio(1)">← Điều chỉnh điểm</button><button class="go" onclick="excel()">Xuất Excel 47 chỉ số</button>':'<button onclick="saveCase()">Lưu kịch bản</button><button class="go" onclick="launchPlan()">Lập kế hoạch →</button>'}</div></div>`
}
function status(r){
 const msg=r.ok?'Đủ điểm theo giả định':r.projected>=r.floor?'Đạt hạng, thiếu dự phòng':'Chưa đạt mục tiêu'
 return `<div class="statusGrid" aria-live="polite"><div class="mainMetric"><span>Hạng dự kiến · Top ${scenario.target}</span><strong>${r.rank} <small>/ 34</small></strong><span>${msg}</span></div>
 <div><span>DTI dự kiến</span><strong>${f(r.projected/10000)}</strong><small>Ngưỡng cần đạt ${f(r.goal/10000)}</small></div>
 <div><span>Điểm cần tăng</span><strong>${pts(r.need)}</strong><small>Đã phân bổ ${pts(r.used)} điểm</small></div>
 <div><span>Tự chấm dự kiến 2026</span><strong>${pts(currentTotal()+r.used)} <small>/ ${currentMax()}</small></strong><small>${plan.filter(i=>i.gain).length} chỉ số cần tăng điểm</small></div></div>
 ${!r.ok?`<div role="status" class="notice">${r.goal>10000?'Ngưỡng vượt thang DTI 1,0000. Hãy giảm dự phòng hoặc đổi mục tiêu.':'Còn thiếu '+pts(r.short)+' điểm tự chấm. Hạng tốt nhất theo các giới hạn hiện tại là '+r.best+'/34.'} ${r.pinned||Object.keys(fixed).length?'Có thể điều chỉnh những chỉ số đã đặt mức tăng riêng.':''}</div>`:''}`
}
function forecast(){
 const r=compute()
 return heading(r)+`<div class="studioTabs">${actions.map((a,i)=>`<button aria-pressed="${i===studioTab}" onclick="openStudio(${i})">${a}</button>`).join('')}</div>`+status(r)+[goalPane,controlPane,casesPane][studioTab](r)+method()
}
function method(){
 return `<section class="method"><details><summary>Nguồn dữ liệu và cách tính dự báo</summary><p>Thứ hạng tham chiếu bảng quy đổi 34 địa phương năm ${referencePack().year}. Điểm nền có thể điều chỉnh, các phương án đã lưu giữ nguyên giả định. Các đối thủ cùng thay đổi theo mức đã nhập. Khi bằng điểm, mô hình xếp Gia Lai sau đối thủ. Ngưỡng mục tiêu cao hơn đối thủ tại vị trí cần vượt 0,0001 DTI, cộng biên dự phòng.</p><p>Với mức ghi nhận 100%, một điểm tự chấm tăng thêm tương ứng 0,001 DTI trong mô phỏng. Điểm tăng là mục tiêu phân bổ theo dư địa, cần đối chiếu điều kiện chấm thực tế, nhất là tiêu chí có ngưỡng hoặc chỉ đạt trọn điểm. Chỉ tính mã có dữ liệu. Kết quả là giả định nghiên cứu.</p></details></section>`
}
function setTarget(t){const form=document.querySelector(".assumptions");form.elements.target.value=t;if(form.reportValidity())changeFields(form)}
function changeFields(form){
 if(!form.checkValidity())return
 scenario=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,+v]))
 draw()
}
function goalPane(r){
 const fields=[['target','Hạng mục tiêu (1–34)',1,34,1],['base','DTI nền Gia Lai',0,1,.0001],['shift','Thay đổi DTI đối thủ',-.1,.1,.0001],['rate','Tỷ lệ ghi nhận (%)',1,100,1],['margin','Biên dự phòng DTI',0,.1,.0001]]
 return `<div class="workGrid"><section><h2>Mục tiêu và giả định</h2><div class="presets">${[5,10,15,20].map(t=>`<button aria-pressed="${scenario.target===t}" onclick="setTarget(${t})">Top ${t}</button>`).join('')}</div>
 <form class="assumptions" onsubmit="event.preventDefault();changeFields(this)">${fields.map(([k,l,min,max,step])=>`<label>${l}<input required type="number" name="${k}" min="${min}" max="${max}" step="${step}" value="${scenario[k]}"></label>`).join('')}<button class="go">Tính lại dự báo</button></form>
 <p class="muted">Chọn Top để tính nhanh. Khi nhập số, bấm Tính lại dự báo để áp dụng.</p><button onclick="resetModel()">Khôi phục giả định gốc</button></section>
 <section><div class="row"><h2>Khoảng cách đến Top ${scenario.target}</h2><button onclick="openStudio(2)">Thử kịch bản khác</button></div>
 <p>${r.rival?'Cần vượt <b>'+r.rival.name+'</b> ở mức '+f(r.rival.score/10000)+' DTI theo giả định.':'Hạng 34 không yêu cầu vượt đối thủ.'} Hạng nền mô phỏng <b>${r.baseRank}/34</b>.</p>
 ${[['Mức cần tăng',r.need,'#215fc0'],['Dư địa có thể huy động',r.usable,'#008171'],['Đã phân bổ',r.used,'#5474a2']].map(([t,v,c])=>`<div class="row"><span>${t}</span><b>${pts(v)} đ</b></div>`+bar(v/Math.max(1,r.need,r.usable),c)).join('')}
 <div class="outlook">${r.ok?'Còn '+pts(r.usable-r.used)+' điểm dư địa sau phân bổ.':'Cần xem lại mục tiêu hoặc các giả định.'} ${Object.keys(fixed).length} chỉ số đặt riêng. Mức tăng tự động chia theo dư địa còn lại.</div>
 <button class="go" onclick="openStudio(1)">Điều chỉnh từng chỉ số →</button></section></div>${gapsPanel()}${projection25()}`
}
function resetModel(){
 if(confirm('Khôi phục Top 20 và xóa các mức tăng đặt riêng của phương án đang xem?')){fixed={};scenario={...initial};draw()}
}
function gapsPanel(){
 const a=groups.map(g=>{const l=plan.filter(i=>i.group===g.id);return {...g,room:totalOf(l,i=>i.room),gain:totalOf(l,i=>i.gain)}}).sort((x,y)=>y.room-x.room)
 return `<section><h2>Dư địa cải thiện theo nhóm</h2><p class="muted">Thanh xanh đậm thể hiện điểm đã phân bổ, phần nhạt là dư địa còn lại. Chọn một nhóm để xem chi tiết.</p>
 <div class="gapGrid">${a.map(g=>`<button onclick="scoreGroup=${+g.id};scoreFilter=0;scoreSearch='';openStudio(1)"><span>${g.name}</span><span>+${pts(g.gain)} / ${pts(g.room)} đ</span><span class="gapScale"><i style="width:${100*g.room/a[0].room}%"><b style="width:${g.room?100*g.gain/g.room:0}%"></b></i></span></button>`).join('')}</div></section>`
}
function controlPane(){
 return `<section><div class="row"><h2>Kiểm soát mức tăng theo chỉ số</h2><button onclick="if(confirm('Bỏ tất cả mức tăng đặt riêng?')){fixed={};draw()}">Phân bổ lại tự động</button></div>
 <p>Đặt mức tăng riêng để giữ cố định một chỉ số. Chọn 0 nếu không thể cải thiện. Hệ thống phân bổ lại phần còn thiếu cho các chỉ số còn dư địa.</p>
 <div class="row filters">${sel('Trạng thái',['Tất cả chỉ số','Còn dư địa','Đặt riêng','Đã tối đa','Thiếu điểm','Không có minh chứng'],scoreFilter,'scoreFilter=+this.value;refreshScores()')}${sel('Nhóm',['Cả 8 nhóm',...groups.map(g=>g.name)],scoreGroup,'scoreGroup=+this.value;refreshScores()')}<label>Tìm mã hoặc tên<input type="search" value="${safe(scoreSearch)}" oninput="scoreSearch=this.value;refreshScores()"></label></div><div id="scoreRows">${scoreRows()}</div></section>`
}
function refreshScores(){$('scoreRows').innerHTML=scoreRows()}
function scoreRows(){
 const visible=plan.filter(i=>(!scoreGroup||+i.group===scoreGroup)&&[true,i.room>0,hasPin(i.id),!i.room&&base25[i.id],!base25[i.id],base25[i.id]?.[1]===0][scoreFilter]&&norm(i.id+' '+i.name).includes(norm(scoreSearch.trim()))).sort((a,b)=>b.room-a.room)
 return `<div class="row"><small>${visible.length}/47 chỉ số · Sắp theo dư địa giảm dần</small><small>Đang đặt riêng ${Object.keys(fixed).length} chỉ số</small></div>`+visible.map(i=>{
 const v=base25[i.id],pin=hasPin(i.id)
 return `<div class="scoreRow"><div><b>${i.id} · ${i.name}</b><div class="muted">${v?'2025 đạt '+f(v[0],2)+' / '+i.max+' điểm · '+v[1]+' minh chứng · Dư địa '+pts(i.room):'Chưa có dữ liệu 2025 · Cần bổ sung'}</div></div>
 <div>${v?'<strong class="up">+'+pts(i.gain)+'</strong> → '+f(v[0]+i.gain/100,2):'—'}<br><small>${!v?'Chưa phân bổ':pin?'Đặt riêng':i.room?'Tự động':'Đạt tối đa'}</small></div>
 ${i.room?`<button onclick="editGain('${i.id}')">${pin?'Sửa mức tăng':'Đặt mức tăng'}</button>`:'<span></span>'}</div>`
 }).join('')+(visible.length?'':'<p>Không có chỉ số phù hợp.</p>')
}
function showModal(content){
 const d=$('detail');d.innerHTML=content;d.showModal()
}
function editGain(id){
 const i=plan.find(x=>x.id===id)
 showModal(`<div class="row"><b>Kiểm soát điểm · ${id}</b><button onclick="$('detail').close()">Đóng</button></div><h2>${i.name}</h2><p>${i.action}</p>
 <form onsubmit="event.preventDefault();pinGain('${id}',Math.round(this.elements.extra.valueAsNumber*100))"><label>Điểm tăng từ 0 đến ${pts(i.room)}<input autofocus required type="number" name="extra" min="0" max="${i.room/100}" step="0.01" value="${i.gain/100}"></label><div class="quick"><button class="go">Áp dụng</button><button type="button" onclick="pinGain('${id}',0)">Giữ điểm 2025</button><button type="button" onclick="pinGain('${id}',null)">Tự động</button></div></form>`)
}
function pinGain(id,n){
 if(n===null)delete fixed[id]
 else if(Number.isSafeInteger(n)&&n>=0&&n<=plan.find(i=>i.id===id).room)fixed[id]=n
 else return
 $('detail').close();draw();scrollTo(0,0)
}
let saved=[]
const storeKey='dti.public.scenarios.v1'
function validCase(c){
 const s=c?.s
 return typeof c?.name==='string'&&s&&Number.isInteger(s.target)&&s.target>=1&&s.target<=34&&Number.isInteger(s.rate)&&s.rate>=1&&s.rate<=100&&[s.base,s.shift,s.margin].every(Number.isFinite)&&s.base>=0&&s.base<=1&&Math.abs(s.shift)<=.1&&s.margin>=0&&s.margin<=.1&&c.locks&&Object.entries(c.locks).every(([id,v])=>Number.isInteger(v)&&v>=0&&items.some(x=>x.id===id&&gap25(x)>=v))
}
try{saved=JSON.parse(localStorage.getItem(storeKey)||'[]').filter(validCase)}catch{}
function saveCase(){
 if(!applyPending())return
 const title=prompt('Đặt tên kịch bản. Chỉ lưu giả định và mức tăng trên trình duyệt này.','Top '+scenario.target+' · Ghi nhận '+scenario.rate+'%')
 if(!title?.trim())return
 const next=[{name:title.trim().slice(0,80),s:{...scenario},locks:{...fixed}},...saved]
 try{localStorage.setItem(storeKey,JSON.stringify(next));saved=next;openStudio(2)}catch{alert('Trình duyệt không cho phép lưu. Có thể xuất kế hoạch Excel để giữ số liệu.')}
}
function removeCase(j){
 if(!confirm('Xóa kịch bản này khỏi trình duyệt?'))return
 const next=saved.filter((_,i)=>i!==j)
 try{localStorage.setItem(storeKey,JSON.stringify(next));saved=next;draw()}catch{alert('Không thể cập nhật bộ nhớ trình duyệt.')}
}
function choices(){
 return [{name:'Đang xem',s:scenario,locks:fixed},{name:'Giảm tỷ lệ ghi nhận',s:{...scenario,rate:Math.max(1,scenario.rate-20)},locks:fixed},{name:'Đối thủ cải thiện',s:{...scenario,shift:Math.min(.1,+(scenario.shift+.01).toFixed(4))},locks:fixed},{name:'Ghi nhận đầy đủ',s:{...scenario,rate:100},locks:fixed},...saved]
}
function useCase(j){const c=choices()[j];scenario={...c.s};fixed={...c.locks};openStudio(0)}
function sensitivity(options){
 const current=simulate(scenario,fixed),kept=Object.fromEntries(current.list.map(i=>[i.id,i.gain]))
 const variants=[...options.slice(0,3),{name:'Hai biến động cùng lúc',s:{...options[1].s,shift:options[2].s.shift}}]
 return `<section><h2>Giữ nguyên mức tăng ${pts(current.used)} điểm</h2><p class="muted">Vị trí càng gần bên trái, thứ hạng càng cao. Vạch xanh đánh dấu mục tiêu Top ${scenario.target}.</p>
 <div class="stress">${variants.map(({name,s})=>{
 const v=simulate(s,kept),index=100*(v.rank-1)/33
 return `<div class="stressRow"><div><b>${safe(name)}</b><br><small>Ghi nhận ${s.rate}% · Đối thủ ${delta(s.shift)}</small></div>
 <div class="race" aria-hidden="true"><i style="left:${100*(s.target-1)/33}%"></i><b style="left:${index}%;background:${v.ok?'#00776e':'#b34920'}"></b></div><div><b class="${v.ok?'up':'down'}">Hạng ${v.rank}</b><br><small>DTI ${f(v.projected/10000)}</small></div>
 <strong class="${v.ok?'up':'down'}">${v.ok?'Đủ điểm':'Thiếu '+pts(v.short)+' đ'}</strong></div>`
 }).join('')}</div></section>`
}
function casesPane(){
 const options=choices()
 return sensitivity(options)+`<section><h2>Tính lại mức tăng để đạt mục tiêu</h2><p>So sánh phương án đang xem với các thay đổi về ghi nhận điểm và biến động của đối thủ. Mức tăng đặt riêng được giữ nguyên trong các phép thử.</p>
 ${table(['Phương án','Top','DTI nền','Đối thủ','Ghi nhận','Dự phòng','Cần tăng','Phân bổ','DTI dự kiến','Hạng','Kết quả',''],options.map(({name,s,locks},j)=>{
 const v=simulate(s,locks)
 return [safe(name),s.target,f(s.base),delta(s.shift),s.rate+'%',f(s.margin),pts(v.need),pts(v.used),f(v.projected/10000),v.rank+'/34',v.ok?'<b class="up">Đạt</b>':'<b class="down">Thiếu '+pts(v.short)+'</b>',(j?'<button onclick="useCase('+j+')">Áp dụng</button>':'')+(j>=4?' <button onclick="removeCase('+(j-4)+')">Xóa</button>':'')]
 }))}<small>${saved.length} kịch bản đã lưu trên trình duyệt này. Khi áp dụng, giả định và mức tăng sẽ thay đổi. Phân công và tiến độ trong kế hoạch hiện tại được giữ nguyên.</small></section>`
}
const columns=['Mã','Chỉ số','Điểm tăng','Giải pháp','Chủ trì dự kiến','Phối hợp','Sản phẩm','Hạn dự kiến','Tự chấm 2025','Số minh chứng','Mục tiêu 2026','Điểm tối đa','Nhiệm vụ','Phân bổ']
const kind=i=>!base25[i.id]?'Bổ sung dữ liệu':i.gain?'Tăng điểm':!base25[i.id][1]?'Rà soát minh chứng':'Duy trì'
function assignment(i){
 const due=new Date(Date.parse(since)+Math.floor((Date.parse(cutoff)-Date.parse(since))/86400000*[0,.4,.7,1][i.phase])*86400000).toISOString().slice(0,10)
 const def={due,lead:i.lead,partners:i.partners,action:!base25[i.id]?'Bổ sung dữ liệu và minh chứng trước khi chấm. '+i.action:i.action,product:i.product}
 return {...def,...edits[i.id]}
}
function rows(){return plan.map(i=>{
 const a=assignment(i),b=base25[i.id]
 return [i.id,i.name,b?i.gain/100:'—',a.action,a.lead,a.partners,a.product,a.due,b?.[0]??'—',b?.[1]??'—',b?+(b[0]+i.gain/100).toFixed(2):'—',i.max,kind(i),!b?'—':hasPin(i.id)?'Đặt riêng':'Tự động']
})}
function setDates(form){
 const data=new FormData(form),start=data.get('since'),end=data.get('cutoff')
 if(start>end)return alert('Ngày bắt đầu phải trước hoặc bằng hạn cuối.')
 if(Object.values(edits).some(e=>e.due&&(e.due<start||e.due>end)))return alert('Có nhiệm vụ đặt hạn riêng ngoài khoảng này. Hãy chỉnh hạn nhiệm vụ trước.')
 since=start;cutoff=end;draw();return true
}
const agencies=()=>[...new Set(plan.map(i=>assignment(i).lead))].sort((a,b)=>a.localeCompare(b,'vi'))
function tasks(){
 const r=compute(),leads=agencies()
 if(!leads.includes(agency))agency=''
 if(tracking)return progressBoard(r)
 return heading(r,true)+workTabs()+status(r)+
 `<section class="timeline"><div class="row"><h2>Các mốc thực hiện</h2><small>${dayVN(since)} – ${dayVN(cutoff)}</small></div><div class="milestones">${[1,2,3].map(k=>{
 const limit=Date.parse(since)+Math.floor((Date.parse(cutoff)-Date.parse(since))/86400000*[0,.4,.7,1][k])*86400000
 const until=new Date(limit).toISOString().slice(0,10)
 const a=plan.filter(i=>assignment(i).due<=until)
 return `<div><small>Mốc ${k} · Đến ${dayVN(until)}</small><div><b>${a.length}/47 nhiệm vụ</b> · +${pts(totalOf(a,i=>i.gain))} đ</div>${bar(a.length/47)}</div>`
 }).join('')}</div><small>Số nhiệm vụ và mức tăng lũy kế theo hạn dự kiến, chưa phản ánh tiến độ thực tế.</small></section>`+`<section><h2>Phân công theo thời gian thực hiện</h2><p class="muted">Hệ thống gợi ý cơ quan, sản phẩm và hạn ở các mốc 40%, 70% và 100% thời gian kế hoạch. Phân công là dự thảo. Mọi thay đổi đã áp dụng được lưu tự động trên trình duyệt này.</p>
 <form id="dates" class="row filters" onsubmit="event.preventDefault();setDates(this)"><label>Ngày bắt đầu<input name="since" type="date" required min="2026-01-01" max="2026-12-31" value="${since}"></label><label>Hạn cuối<input name="cutoff" type="date" required min="2026-01-01" max="2026-12-31" value="${cutoff}"></label><button>Tính lại thời hạn</button></form>
 <details><summary>Khối lượng theo ${leads.length} cơ quan chủ trì</summary>${table(['Cơ quan','Nhiệm vụ','Cần tăng','Điểm tăng'],leads.map(n=>{let a=plan.filter(i=>assignment(i).lead===n);return [safe(n),a.length,a.filter(i=>i.gain).length,pts(totalOf(a,i=>i.gain))]}))}</details></section>
 <section><h2>Danh sách nhiệm vụ</h2><div class="row filters">${sel('Nhiệm vụ',['Tất cả','Tăng điểm','Bổ sung dữ liệu','Rà soát minh chứng','Duy trì'],planFilter,'planFilter=+this.value;refreshTasks()')}${sel('Nhóm',['Cả 8 nhóm',...groups.map(g=>g.name)],focus,'focus=+this.value;refreshTasks()')}${sel('Chủ trì',['Tất cả cơ quan',...leads.map(safe)],leads.indexOf(agency)+1,"agency=agencies()[this.value-1]||'';refreshTasks()")}<label>Tìm kiếm<input type="search" value="${safe(taskSearch)}" oninput="taskSearch=this.value;refreshTasks()"></label></div>
 <div id="taskRows">${taskRows()}</div></section>`
}
function refreshTasks(){$('taskRows').innerHTML=taskRows()}
function taskRows(){
 const a=plan.filter(i=>(!focus||+i.group===focus)&&(!agency||assignment(i).lead===agency)&&(!planFilter||kind(i)===['','Tăng điểm','Bổ sung dữ liệu','Rà soát minh chứng','Duy trì'][planFilter])&&norm(i.id+' '+i.name+' '+assignment(i).action).includes(norm(taskSearch.trim()))).sort((a,b)=>b.gain-a.gain||Number(!base25[b.id])-Number(!base25[a.id]))
 return '<small>Hiển thị '+a.length+'/47 nhiệm vụ · Tệp Excel luôn gồm đủ 47 dòng.</small>'+a.map(i=>{
 const t=assignment(i),b=base25[i.id]
 return `<details class="task"><summary><span><small>${kind(i)} · ${i.id}${edits[i.id]?' · Đã chỉnh':''}</small><br>${i.name}</span><span>${safe(t.lead)}<br><small>${dayVN(t.due)}</small></span><b class="up">${b?'+'+pts(i.gain)+' đ':'—'}</b></summary>
 <div class="taskInfo"><p><b>Giải pháp</b>　${safe(t.action)}</p><p><b>Phối hợp</b>　${safe(t.partners)}</p><p><b>Sản phẩm</b>　${safe(t.product)}</p><div class="row"><span>${b?'Tự chấm '+f(b[0],2)+' → mục tiêu '+f(b[0]+i.gain/100,2)+' / '+i.max+' điểm · '+b[1]+' minh chứng':'Cần bổ sung điểm năm 2025'}</span><button onclick="editWork('${i.id}')">Chỉnh phân công</button><button onclick="updateTask('${i.id}')">Cập nhật tiến độ · ${progress[i.id]?.percent??0}%</button></div></div></details>`
 }).join('')+(a.length?'':'<p>Không có nhiệm vụ phù hợp.</p>')
}
function editWork(id){
 const t=assignment(plan.find(i=>i.id===id))
 showModal(`<div class="row"><h2>Phân công · ${id}</h2><button onclick="$('detail').close()">Đóng</button></div>
 <form class="editWork" data-track="${id}" onsubmit="event.preventDefault();saveWork('${id}',this)">
 ${[['lead','Chủ trì'],['partners','Phối hợp'],['action','Giải pháp'],['product','Sản phẩm']].map(([k,l])=>`<label>${l}<textarea maxlength="800" rows="${k==='action'?4:2}" required name="${k}">${safe(t[k])}</textarea></label>`).join('')}
 <label>Hạn thực hiện<input type="date" name="due" required value="${t.due}" min="${since}" max="${cutoff}"></label><div class="quick"><button class="go">Áp dụng</button><button type="button" onclick="saveWork('${id}',null)">Dùng đề xuất ban đầu</button></div><small class="draftHint" role="status"></small></form>`)
}
function saveWork(id,form){
 if(form){
 const data=Object.fromEntries(new FormData(form))
 if(Object.values(data).some(x=>!x.trim()))return alert('Vui lòng nhập đủ thông tin.')
 if(data.due===assignment(plan.find(i=>i.id===id)).due&&!edits[id]?.due)delete data.due
 edits[id]=data
 }else delete edits[id]
 $('detail').close();agency='';draw()
}


async function excel(){
 const dates=$('dates')
 if(dates&&(!dates.reportValidity()||!setDates(dates)))return
let r=compute();
const sheets=[['Kịch bản',[['Gia Lai 2026','Dự thảo mô phỏng'],['Hạng mục tiêu',scenario.target],['DTI nền',scenario.base],['Tăng của đối thủ',scenario.shift],['Ghi nhận (%)',scenario.rate],['Biên dự phòng',scenario.margin],['Điểm cần tăng',r.need/100],['Điểm đã phân bổ',r.used/100],['Hạng dự kiến',r.rank],['DTI dự kiến',r.projected/10000],['Ngưỡng mục tiêu',r.goal/10000],['Còn thiếu',r.short/100],['Ngày bắt đầu',since],['Hạn cuối',cutoff],['Tự chấm Gia Lai 2025',currentTotal()/100],['Tối đa có dữ liệu',currentMax()],['Điểm dự kiến 2026',+(currentTotal()/100+r.used/100).toFixed(2)],['Dữ liệu','Điểm tự chấm 2025. Thứ hạng tham chiếu bảng 34 tỉnh năm '+referencePack().year+'.'],['Phương pháp','Mỗi điểm tăng tương ứng 0,001 DTI khi ghi nhận 100%.'],['Phân bổ','Ưu tiên mức tăng đặt riêng, sau đó chia phần còn lại theo dư địa từng chỉ số.'],['Lưu ý','Chỉ là đề xuất. Cần rà soát trước khi giao nhiệm vụ.']]],['Phân công',[columns,...rows()]],['Khoảng cách',[['Mã','Chỉ số','Dư địa 2025','Mức tăng','Dư địa còn lại','Cách phân bổ'],...plan.map(x=>[x.id,x.name,...(base25[x.id]?[x.room/100,x.gain/100,(x.room-x.gain)/100,hasPin(x.id)?'Đặt riêng':'Tự động']:['—','—','—','Thiếu dữ liệu'])])]]]
sheets.push(...boardSheets())
return writeSheets(sheets,'DTI-Gia-Lai-2026-Top-'+scenario.target+'.xlsx')
}
async function writeSheets(sheets,filename){
const z=new JSZip(),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const ns='http://schemas.openxmlformats.org/',doc=ns+'officeDocument/2006/relationships',ss=ns+'spreadsheetml/2006/main'
const rel=(t,id,p)=>'<Relationship Id="rId'+id+'" Type="'+doc+'/'+t+'" Target="'+p+'"/>',rels=x=>'<Relationships xmlns="'+ns+'package/2006/relationships">'+x+'</Relationships>'
z.file('[Content_Types].xml','<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'+sheets.map((_,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>')
z.file('_rels/.rels',rels(rel('officeDocument',1,'xl/workbook.xml')))
z.file('xl/workbook.xml','<workbook xmlns="'+ss+'" xmlns:r="'+doc+'"><sheets>'+sheets.map(([n],i)=>'<sheet name="'+n+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>')
z.file('xl/_rels/workbook.xml.rels',rels(sheets.map((_,i)=>rel('worksheet',i+1,'worksheets/sheet'+(i+1)+'.xml')).join('')))
sheets.forEach(([,lines],i)=>z.file('xl/worksheets/sheet'+(i+1)+'.xml','<worksheet xmlns="'+ss+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen"/></sheetView></sheetViews><cols>'+(sheets.length===1?[12,65,38,44,22,20,20,60,55,28]:i===4?[50,16,16,16,16,16,18]:i===3?[12,65,38,60,18,18,22,65,50,28]:i===2?[12,68,18,18,20,20]:i?[10,65,16,85,38,58,60,19,19,19,20,18,30,17]:[28,82]).map((v,j)=>'<col min="'+(j+1)+'" max="'+(j+1)+'" width="'+v+'" customWidth="1"/>').join('')+'</cols><sheetData>'+lines.map((a,k)=>'<row r="'+(k+1)+'">'+a.map((v,j)=>'<c r="'+String.fromCharCode(65+j)+(k+1)+'" '+(typeof v==='number'?'t="n"><v>'+v+'</v>':'t="inlineStr"><is><t>'+esc(v)+'</t></is>')+'</c>').join('')+'</row>').join('')+'</sheetData><autoFilter ref="A1:'+String.fromCharCode(64+lines[0].length)+lines.length+'"/></worksheet>'))
let a=document.createElement('a');a.href=URL.createObjectURL(await z.generateAsync({type:'blob',compression:'DEFLATE'}));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function go(i){if(location.hash&&i!==4)history.replaceState(null,"",location.pathname+location.search);if(shareMode())history.replaceState(null,"",location.pathname);if(page===3&&i===4&&!applyPending())return;if(i===4||['#tien-do','#ke-hoach'].includes(location.hash)){const hash=i===4?(tracking?'#tien-do':'#ke-hoach'):'';if(location.hash!==hash)history.replaceState(null,'',location.pathname+location.search+hash)}page=i;draw();scrollTo(0,0)}
function draw(){
 persist()
 navV2()
$('view').innerHTML=toolsV2()+[overview,compare,rank,forecast,tasks,reportCenter][page]()
if(page===2)ranks()
}
function loadSection(){
 if(shareMode()&&location.pathname.startsWith("/workspace/")){openCloud();return}
 if(shareMode()){renderCloud();if(identity)refreshCloud();return}
 const routes={'#bao-cao':[5,0],'#du-bao':[3,0],'#kiem-soat-diem':[3,1],'#kich-ban':[3,2],'#ke-hoach':[4,0],'#tien-do':[4,0]}
 tracking=location.hash==='#tien-do';const route=Object.hasOwn(routes,location.hash)?routes[location.hash]:null
 if(route){studioTab=route[1];go(route[0])}else{page=0;draw();if(location.hash==='#radar')$('radar').scrollIntoView()}
}
// Local working plan. Only validated values are accepted on restore.
const planKey='dti.public.workplan.2026.v1'
let tracking=false,progress={},unitFilter='',groupFilter=0,stateFilter=0,findTask='',revision=null,lastData='',saveError='',saveTime=''
const record=x=>x&&Object.getPrototypeOf(x)===Object.prototype
const validDay=s=>typeof s==='string'&&/^2026-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s
const textOK=(s,n=800)=>typeof s==='string'&&s.length<=n
const exists=id=>items.some(x=>x.id===id)
function validatePlan(v){
 if(!record(v)||v.version!==1||!record(v.scenario)||!record(v.fixed)||!validCase({name:'',s:v.scenario,locks:v.fixed})||!validDay(v.since)||!validDay(v.cutoff)||v.since>v.cutoff||!record(v.edits)||!record(v.progress))return false
 if(Object.keys(v.scenario).some(k=>!Object.hasOwn(initial,k)))return false
 for(const [id,x] of Object.entries(v.edits)){
 if(!exists(id)||!record(x)||!['lead','partners','action','product'].every(k=>textOK(x[k])&&x[k].trim())||Object.keys(x).some(k=>!['lead','partners','action','product','due'].includes(k)))return false
 if('due' in x&&(!validDay(x.due)||x.due<v.since||x.due>v.cutoff))return false
 }
 for(const [id,x] of Object.entries(v.progress)){
 if(!exists(id)||!record(x)||!Number.isInteger(x.percent)||x.percent<0||x.percent>100||!textOK(x.result)||!textOK(x.issue)||!Number.isFinite(x.time)||x.time<0||x.time>8640000000000000||x.percent===100&&!x.result.trim())return false
 }
 return true
}
function snapshot(){return {version:1,scenario,fixed,since,cutoff,edits,progress}}
function applyPlan(v){
 scenario=v.scenario;fixed=v.fixed;since=v.since;cutoff=v.cutoff;edits=v.edits;progress=v.progress
}
const timeVN=t=>new Date(t).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})
function restoreWorking(){
 try{
 const raw=localStorage.getItem(planKey)
 if(raw){
 const v=JSON.parse(raw)
 if(!validatePlan(v)||!Number.isFinite(v.updated))throw Error()
 applyPlan(v);revision=raw;saveTime=timeVN(v.updated)
 }
 }catch{saveError='Không đọc được bộ nhớ trình duyệt. Hãy sao lưu trước khi đóng trang.'}
 lastData=JSON.stringify(snapshot())
}
function persist(){
 const v=snapshot(),data=JSON.stringify(v)
 if(data===lastData)return
 try{
 if(localStorage.getItem(planKey)!==revision){saveError='Bản lưu đã thay đổi ở thẻ khác. Sao lưu thay đổi tại đây rồi tải lại để tránh ghi đè.';return}
 if(!validatePlan(v))throw Error()
 const updated=Date.now(),raw=JSON.stringify({...v,updated})
 localStorage.setItem(planKey,raw)
 revision=raw;lastData=data;saveTime=timeVN(updated);saveError=''
 }catch{saveError='Chưa lưu được thay đổi. Hãy tải bản sao JSON để tránh mất dữ liệu.'}
}
window.addEventListener('storage',e=>{
 if(e.key===planKey||e.key===null){
 saveError='Bản lưu đã thay đổi ở thẻ khác. Hãy sao lưu thay đổi tại đây rồi tải lại trang.'
 if($('localState'))$('localState').innerHTML=stateMessage()
 }
})
function stateMessage(){
 return saveError?'<b class="down">'+saveError+'</b>':saveTime?'✓ Đã lưu trên trình duyệt này · '+saveTime:'Tự động lưu trên trình duyệt này sau khi áp dụng'
}
function backupPlan(){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify({...snapshot(),updated:Date.now()},null,2)],{type:'application/json'}))
 a.download='DTI-Gia-Lai-2026-'+todayVN()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function importPlan(file){
 if(!file)return
 try{
 if(file.size>2000000)throw Error()
 const v=JSON.parse(await file.text())
 if(!validatePlan(v))throw Error()
 if(!confirm('Thay kế hoạch đang xem bằng bản Top '+v.scenario.target+' có '+Object.keys(v.progress).length+' chỉ số được cập nhật? Các thay đổi của kế hoạch hiện tại sẽ bị thay thế.'))return
 discardDraft();applyPlan(v);unitFilter=agency=taskSearch=findTask='';groupFilter=focus=stateFilter=planFilter=0
 lastData='';draw()
 }catch{alert('Tệp không hợp lệ. Hãy chọn bản sao JSON của kế hoạch DTI 2026.')}
}
function storageTools(){
 return `<div class="storageBox"><div><b id="localState" role="status">${stateMessage()}</b><small>Dữ liệu riêng của trình duyệt, không đồng bộ giữa các máy. Sao lưu JSON để chuyển máy hoặc trước khi xóa dữ liệu web.</small></div>
 <div class="toolsLocal"><button onclick="importDialog(\'${tracking?'progress':'plan'}\')">Nhập ${tracking?'tiến độ':'phân công'} Excel / CSV</button><button onclick="backupPlan()">Sao lưu JSON</button><button onclick="$('planFile').click()">Khôi phục</button><input hidden id="planFile" type="file" accept=".json,application/json" onchange="importPlan(this.files[0]);this.value=''"></div></div>`
}
function switchWork(t){
 if($('dates')&&(!$('dates').reportValidity()||!setDates($('dates'))))return
 tracking=t
 history.replaceState(null,'',location.pathname+location.search+(tracking?'#tien-do':'#ke-hoach'))
 go(4)
}
function workTabs(){
 return '<div class="studioTabs workTabs"><button aria-pressed="'+!tracking+'" onclick="switchWork(false)">Phân công</button><button aria-pressed="'+tracking+'" onclick="switchWork(true)">Tiến độ theo cơ quan</button><button onclick="openCloud()">Đồng bộ và đăng nhập</button></div>'+storageTools()
}
function todayVN(){return new Date(Date.now()+7*3600000).toISOString().slice(0,10)}
const phaseNames=['Tất cả trạng thái','Chưa bắt đầu','Đang thực hiện','Sắp đến hạn','Quá hạn','Hoàn thành']
function tracked(i,today=todayVN()){
 const a=assignment(i),p=progress[i.id]||{percent:0,result:'',issue:'',time:0},days=(Date.parse(a.due)-Date.parse(today))/86400000
 const state=p.percent===100?5:days<0?4:days<=7?3:p.percent>0?2:1
 return {...i,...a,...p,state,days}
}
function progressTotals(a){
 const count=n=>a.filter(x=>x.state===n).length
 return {done:count(5),late:count(4),soon:count(3),avg:a.length?totalOf(a,x=>x.percent)/a.length:0,updated:a.filter(i=>i.time).length}
}
function progressBoard(r){
 const leads=agencies()
 if(!leads.includes(unitFilter))unitFilter=''
 return heading(r,true)+workTabs()+`<section class="progressFilter"><div class="row"><h2>Theo dõi 47 chỉ số · ${dayVN(todayVN())}</h2><button onclick="clearFilters()">Xóa bộ lọc</button></div>
 <div class="row filters">${sel('Cơ quan chủ trì',['Tất cả cơ quan',...leads.map(safe)],leads.indexOf(unitFilter)+1,"unitFilter=agencies()[this.value-1]||'';updateBoard()")}${sel('Nhóm chỉ số',['Cả 8 nhóm',...groups.map(g=>g.name)],groupFilter,'groupFilter=+this.value;updateBoard()')}${sel('Trạng thái',phaseNames,stateFilter,'stateFilter=+this.value;updateBoard()')}
 <label>Tìm mã, tên, đơn vị phối hợp<input id="findTask" type="search" value="${safe(findTask)}" oninput="findTask=this.value;updateBoard()"></label></div>
 <small>Tỷ lệ chung là trung bình cộng tiến độ của các dòng đang lọc. Chỉ số chưa báo cáo tạm tính 0%. Mốc sắp đến hạn gồm hôm nay và 6 ngày tiếp theo. Tệp Excel luôn gồm cả 47 chỉ số.</small></section><div id="boardBody">${boardBody()}</div>`
}
function updateBoard(){$('boardBody').innerHTML=boardBody()}
function clearFilters(){unitFilter=findTask='';groupFilter=stateFilter=0;draw()}
function boardBody(){
 const a=plan.map(i=>tracked(i)).filter(i=>(!unitFilter||i.lead===unitFilter)&&(!groupFilter||+i.group===groupFilter)&&(!stateFilter||i.state===stateFilter)&&norm(i.id+' '+i.name+' '+i.partners+' '+i.lead).includes(norm(findTask.trim())))
 const z=progressTotals(a)
 if(!a.length)return '<section>Không có chỉ số phù hợp. <button onclick="clearFilters()">Hiển thị toàn bộ</button></section>'
 const leads=agencies(),subset=leads.filter(n=>a.some(t=>t.lead===n)).map(n=>{const l=a.filter(t=>t.lead===n);return {n,l,...progressTotals(l)}}).sort((x,y)=>y.late-x.late||x.avg-y.avg)
 const statsBox=`<div class="statusGrid boardStats" aria-live="polite"><div class="mainMetric"><span>Tiến độ bình quân</span><strong>${f(z.avg,1)}%</strong><span>${z.updated}/${a.length} chỉ số đã báo cáo</span></div><div><span>Hoàn thành</span><strong>${z.done} / ${a.length}</strong><small>${subset.length} cơ quan chủ trì</small></div><div><span>Sắp đến hạn</span><strong>${z.soon}</strong><small>Trong 7 ngày</small></div><div><span>Quá hạn</span><strong>${z.late}</strong><small>Chưa hoàn thành</small></div></div>`
 return statsBox+`<section><div class="row"><h2>Tiến độ theo cơ quan chủ trì</h2><small>Chọn một dòng để lọc chỉ số</small></div><div class="orgBars">${subset.map(x=>`<button onclick="filterLead(${leads.indexOf(x.n)})"><span>${safe(x.n)}</span><span>${bar(x.avg/100,'#008176')}</span><b>${f(x.avg,1)}%</b><span>${x.done}/${x.l.length} xong</span><span class="${x.late?'down':'muted'}">${x.late} quá hạn</span></button>`).join('')}</div></section>
 <section id="progressList"><div class="row"><h2>Tiến độ từng chỉ số</h2><small>${a.length} chỉ số · Ưu tiên việc quá hạn</small></div>${a.sort((x,y)=>[0,3,2,1,0,4][x.state]-[0,3,2,1,0,4][y.state]||x.due.localeCompare(y.due)).map(progressRow).join('')}</section>`
}
function filterLead(j){unitFilter=agencies()[j];draw();$('progressList').scrollIntoView()}
function progressRow(i){
 return `<article class="progressRow" id="track-${i.id}"><div><b>${i.id} · ${i.name}</b><div class="muted">${safe(i.lead)} · Hạn ${dayVN(i.due)}</div>
 <details><summary>Kết quả và phân công</summary><p><b>Phối hợp</b>　${safe(i.partners)}</p><p><b>Giải pháp</b>　${safe(i.action)}</p><p><b>Sản phẩm</b>　${safe(i.product)}</p><p><b>Kết quả</b>　${safe(i.result)||'Chưa báo cáo'}</p><p><b>Vướng mắc</b>　${safe(i.issue)||'—'}</p><button onclick="editWork('${i.id}')">Chỉnh phân công</button></details></div>
 <div><span class="stateTag st${i.state}">${phaseNames[i.state]}</span><b> ${i.percent}%</b>${bar(i.percent/100,i.state===4?'#b94028':'#008176')}<small>${i.time?timeVN(i.time):'Chưa báo cáo'}</small></div>
 <button onclick="updateTask('${i.id}')">Cập nhật</button></article>`
}
function updateTask(id){
 const i=tracked(plan.find(x=>x.id===id))
 showModal(`<div class="row"><b>Tiến độ · ${id}</b><button onclick="$('detail').close()">Đóng</button></div><h2>${i.name}</h2><p>${safe(i.lead)} · Hạn ${dayVN(i.due)}</p><p class="muted">Sản phẩm dự kiến · ${safe(i.product)}</p>
 <form class="editWork" data-track="${id}" id="progressForm" onsubmit="event.preventDefault();commitProgress('${id}',this)">
 <label>Hoàn thành (%)<input name="percent" type="number" min="0" max="100" step="1" required value="${i.percent}"></label>
 <div class="quick">${[0,25,50,75,100].map(n=>`<button type="button" onclick="this.form.elements.percent.value=${n}">${n}%</button>`).join('')}</div>
 <label>Kết quả thực hiện (bắt buộc khi đạt 100%)<textarea rows="3" name="result" maxlength="800">${safe(i.result)}</textarea></label><label>Khó khăn, kiến nghị<textarea name="issue" rows="2" maxlength="800">${safe(i.issue)}</textarea></label>
 <small>Chỉ ghi thông tin phù hợp với máy đang dùng. Không nhập tài liệu mật.</small><p class="down" role="alert" id="progressError"></p>
 <button class="go">Lưu tiến độ</button><small class="draftHint" role="status"></small></form>`)
}
function commitProgress(id,form){
 const percent=form.elements.percent.valueAsNumber,result=form.elements.result.value.trim(),issue=form.elements.issue.value.trim()
 if(percent===100&&!result){$('progressError').textContent='Hãy ghi kết quả trước khi xác nhận hoàn thành.';form.elements.result.focus();return}
 discardDraft();progress[id]={percent,result,issue,time:Date.now()}
 $('detail').close();draw()
 const row=$('track-'+id)
 if(row)row.scrollIntoView({block:'center'})
 else if($('boardBody'))$('boardBody').scrollIntoView()
 if(saveError)alert(saveError)
}
function boardSheets(){
 const all=plan.map(i=>tracked(i))
 return [['Tiến độ',[['Mã','Chỉ số','Chủ trì','Phối hợp','Hạn thực hiện','Hoàn thành (%)','Trạng thái','Kết quả','Khó khăn','Cập nhật'],...all.map(i=>[i.id,i.name,i.lead,i.partners,i.due,i.percent,phaseNames[i.state],i.result,i.issue,i.time?timeVN(i.time):'Chưa báo cáo'])]],['Theo cơ quan',[['Chủ trì','Chỉ số','Đã báo cáo','Hoàn thành','Sắp hạn','Quá hạn','Bình quân (%)'],...agencies().map(n=>{const rows=all.filter(i=>i.lead===n),z=progressTotals(rows);return [n,rows.length,z.updated,z.done,z.soon,z.late,+z.avg.toFixed(2)]})]]]
}

const draftKey=planKey+'.draft'
function discardDraft(){try{sessionStorage.removeItem(draftKey)}catch{}}
function saveDraft(form){
 if(!form?.dataset.track)return
 const hint=form.querySelector('.draftHint')
 try{
 sessionStorage.setItem(draftKey,JSON.stringify({id:form.dataset.track,mode:form.id==='progressForm'?'progress':'work',fields:Object.fromEntries(new FormData(form))}))
 hint.textContent='Đã lưu nháp trong thẻ này. Đóng cửa sổ nhập để hủy nháp.'
 }catch{hint.textContent='Không thể lưu nháp. Hãy xác nhận trước khi tải lại trang.'}
}
$('detail').addEventListener('input',e=>saveDraft(e.target.form))
$('detail').addEventListener('click',e=>{if(e.target.closest('.quick button')&&$('detail').open)saveDraft(e.target.form)})
$('detail').addEventListener('close',discardDraft)
function reopenDraft(){
 try{
 const d=JSON.parse(sessionStorage.getItem(draftKey))
 if(!d||!exists(d.id)||!record(d.fields))return
 if(page!==4){tracking=d.mode==='progress';go(4)}
 if(d.mode==='progress')updateTask(d.id);else editWork(d.id)
 const form=$('detail').querySelector('form')
 for(const field of form.elements)if(field.name&&textOK(d.fields[field.name]))field.value=d.fields[field.name]
 form.querySelector('.draftHint').textContent='Đã khôi phục bản nháp. Xác nhận để đưa vào kế hoạch hoặc đóng để hủy.'
 }catch{}
}


let cloud=null,client=null,identity='',cloudNotice='',sharedFilter='',sharedType=0,sharedQuery='',activeCloud=false,busy=false,cloudEpoch=0
const settings=window.DTI_SUPABASE
const shareMode=()=>location.hash==='#dong-bo'
function openCloud(){
 if(location.pathname.startsWith('/workspace/')){location.assign('https://dtigialai.github.io/#dong-bo');return}
 if(!shareMode())location.hash='dong-bo'
 else renderCloud()
}
function localBoard(){location.hash='tien-do'}
function cloudTop(){
 return '<div class="studioHead"><div><small>DTI GIA LAI　/　2026</small><h1>Tiến độ dùng chung</h1><span>Đăng nhập bằng tài khoản đã được phân công</span></div><div class="tools"><button onclick="localBoard()">Bản trên máy</button>'+(identity?'<button onclick="refreshCloud()">Làm mới</button><button onclick="setSecret()">Đặt mật khẩu</button><button onclick="signOutCloud()">Đăng xuất</button>':'')+'</div></div>'
}
function renderCloud(){
 if(!shareMode())return
 navV2()
 const info='<div id="sharedNotice" role="status">'+safe(cloudNotice)+'</div>'
 $('view').innerHTML=toolsV2()+cloudTop()+info+(!client?'<section><h2>Chưa kết nối cơ sở dữ liệu</h2><p>Chưa có cấu hình Supabase cho trang này. Dữ liệu trên máy vẫn được giữ riêng.</p><button onclick="localBoard()">Mở tiến độ trên máy</button></section>':!identity?
 `<section class="cloudLogin"><h2>Đăng nhập cơ quan, đơn vị</h2><form onsubmit="event.preventDefault();passwordLogin(this)"><label>Email<input name="email" type="email" autocomplete="username" required></label><label>Mật khẩu DTI Public<input type="password" name="pass" autocomplete="current-password" required></label><button class="go">Đăng nhập</button></form><p>Lần đầu đăng nhập cần mở thư mời hoặc liên kết kích hoạt do quản trị viên cấp. Sau đó chọn Đặt mật khẩu.</p><h3>Đăng nhập bằng liên kết email</h3><form onsubmit="event.preventDefault();emailLogin(this)"><label>Email đã được cấp quyền<input type="email" name="email" required autocomplete="email"></label><button class="go">Gửi liên kết đăng nhập</button></form><p class="muted">Mở liên kết trên cùng trình duyệt. Nếu hộp thư không nhận được email, đề nghị quản trị viên cấp liên kết một lần. Máy dùng chung cần đăng xuất sau khi làm việc.</p>${settings.google?'<button onclick="googleLogin()">Đăng nhập bằng Google</button>':''}</section>`:
 '<section><div class="row"><b>'+safe(identity)+'</b><span>'+(cloud?(cloud.admin?'Quản trị viên':safe(cloud.agency))+' · Phiên bản '+cloud.rev:'Chưa có dữ liệu')+'</span></div></section>'+(cloud?'<section><button class="go" onclick="Assessment.call()">Đánh giá theo khung tùy chỉnh</button> · Kê khai, thẩm định và báo cáo</section>'+sharedPanel():''))
}
function exitCloud(i){history.replaceState(null,'',location.pathname);tracking=i===4;go(i)}
function noticeCloud(message){
 cloudNotice=message
 if($('sharedNotice'))$('sharedNotice').textContent=message
}
async function passwordLogin(form){
 const b=form.querySelector('button');b.disabled=true
 try{
 const {error}=await client.auth.signInWithPassword({email:form.email.value.trim(),password:form.pass.value})
 if(error)noticeCloud(error.status===429?'Quá nhiều yêu cầu. Vui lòng thử lại sau.':'Kiểm tra email, mật khẩu và trạng thái kích hoạt tài khoản.')
 else {form.reset();await refreshCloud()}
 }catch{noticeCloud('Không kết nối được Supabase.')}finally{b.disabled=false}
}
function setSecret(){
 showModal(`<button onclick="$('detail').close()">Đóng</button><h2>Đặt mật khẩu DTI Public</h2><p>${safe(identity)}</p><form id="newSecret" class="editWork"><label>Mật khẩu mới (từ 12 ký tự)<input required minlength="12" type="password" autocomplete="new-password" name="first"></label><label>Nhập lại<input required type="password" name="again" autocomplete="new-password"></label><button>Lưu mật khẩu</button><p role="status"></p></form>`)
 const form=$('newSecret')
 form.onsubmit=async e=>{
 e.preventDefault()
 const msg=form.querySelector('p'),b=form.querySelector('button')
 if(form.first.value!==form.again.value){msg.textContent='Hai mật khẩu khác nhau.';return}
 b.disabled=true
 try{
 const {error}=await client.auth.updateUser({password:form.first.value})
 if(error){msg.textContent='Chưa lưu được. Đăng nhập lại và dùng mật khẩu mới đủ mạnh.';return}
 form.reset();$('detail').close();noticeCloud('Đã lưu mật khẩu DTI Public.')
 }finally{b.disabled=false}
 }
}


async function emailLogin(form){
 const b=form.querySelector('button');b.disabled=true
 try{
 const {error}=await client.auth.signInWithOtp({email:form.elements.email.value.trim(),options:{shouldCreateUser:false,emailRedirectTo:location.origin+location.pathname}})
 noticeCloud(!error?'Đã yêu cầu gửi thư. Mở liên kết trên cùng trình duyệt.':error.status===422||error.code==='signup_disabled'?'Tài khoản chưa kích hoạt hoặc chưa được mời. Dùng thư mời hoặc liên kết một lần do quản trị viên cấp.':error.status===429?'Đã đạt giới hạn gửi thư. Thử lại sau hoặc đăng nhập bằng mật khẩu.':'Không gửi được thư. Kiểm tra cấu hình email hoặc dùng liên kết mời. Mã '+(error.status||'—'))
 }catch{noticeCloud('Không kết nối được Supabase.')}finally{b.disabled=false}
}
async function googleLogin(){
 const {error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}})
 if(error)noticeCloud('Không thể đăng nhập bằng Google.')
}
async function signOutCloud(){
 cloudEpoch++;cloud=null;identity='';cloudNotice='Đã đăng xuất.';sharedFilter=sharedQuery='';sharedType=0
 await client.auth.signOut({scope:'local'});renderCloud()
}
function syncError(e){
 const m=String(e?.message)
 if(m.includes('DTI_CONFLICT'))return 'Đã có cập nhật từ máy khác. Dữ liệu chưa được ghi. Chọn Làm mới, kiểm tra lại rồi gửi.'
 if(m.includes('DTI_FORBIDDEN'))return 'Tài khoản chưa được phân công hoặc không có quyền trên chỉ số này.'
 if(m.includes('DTI_LOCKED'))return 'Phân công hoặc điểm đã khóa. Cần mở lại trước khi chỉnh sửa.'
 if(m.includes('DTI_REVIEW'))return 'Cần có điểm tự chấm, mã minh chứng và người duyệt khác người kê khai.'
 if(m.includes('DTI_NOTE'))return 'Cần ghi rõ lý do.'
 if(m.includes('DTI_'))return 'Dữ liệu chưa hợp lệ. Kiểm tra email, mã, phần trăm và kết quả.'
 return 'Không đồng bộ được. Kiểm tra kết nối, phiên đăng nhập và cấu hình dự án.'
}
async function refreshCloud(silent=false){
 if(!client||!identity||busy)return
 const epoch=++cloudEpoch
 try{
 const {data,error}=await client.rpc('dti26_sync',{op:'read',payload:{}})
 if(epoch!==cloudEpoch)return
 if(error)throw error
 if(silent&&($('detail').open||document.querySelector('#view details[open]')||document.activeElement?.matches('input,select,textarea')))return
 if(silent&&cloud?.rev===data.rev)return
 if(!silent||cloud?.rev!==data.rev)noticeCloud('Đã đồng bộ lúc '+timeVN(Date.now())+'. Tự làm mới mỗi 60 giây khi mở trang.')
 cloud=data
 if(cloud.role==='unit'||!sharedLeads().includes(sharedFilter))sharedFilter=''
 renderCloud()
 }catch(e){
 if(epoch!==cloudEpoch)return
 if(String(e.message).includes('DTI_FORBIDDEN')){cloud=null;$('detail').close()}
 noticeCloud(syncError(e));renderCloud()
 }
}
async function cloudWrite(op,data,rev){
 if(!cloud||busy)return
 if(cloud.rev!==rev&&!["progress","review"].includes(op)){alert('Dữ liệu đã thay đổi. Vui lòng làm mới.');return}
 busy=true;cloudEpoch++
 try{
 const {error}=await client.rpc('dti26_sync',{op,payload:{...data,rev}})
 if(error)throw error
 $('detail').close();busy=false;await refreshCloud()
 }catch(e){
 busy=false;noticeCloud(syncError(e));alert(syncError(e))
 if($('detail').open)$('detail').querySelectorAll('button').forEach(b=>b.disabled=false)
 }
}
function publishShared(){
 if(!["admin","coordinator"].includes(cloud?.role)||!confirm('Cập nhật kế hoạch chung từ bản trên máy này? Thay đổi cơ quan sẽ chuyển quyền xem và cập nhật chỉ số. Giữ nguyên tiến độ trên máy chủ.'))return
 compute()
 const jobs=plan.map(i=>({id:i.id,...assignment(i),gain:i.gain}))
 const {progress:unused,...model}=snapshot()
 cloudWrite('publish',{jobs,model},cloud.rev)
}
function exportShared(){
 const v={...cloud.model,progress:Object.fromEntries(cloud.jobs.filter(x=>x.progress).map(x=>[x.job.id,x.progress]))}
 if(!validatePlan(v))return alert('Kế hoạch chung chưa hợp lệ.')
 const local=snapshot()
 try{applyPlan(v);return excel()}finally{applyPlan(local);compute()}
}
function downloadShared(){
 if(!["admin","coordinator"].includes(cloud?.role)||!cloud.model)return
 const v={...cloud.model,progress:Object.fromEntries(cloud.jobs.filter(x=>x.progress).map(x=>[x.job.id,x.progress]))}
 if(!validatePlan(v))return alert('Bản trên máy chủ chưa hợp lệ.')
 if(!confirm('Thay bản trên máy này bằng kế hoạch và tiến độ dùng chung? Hãy sao lưu JSON trước nếu cần.'))return
 discardDraft();applyPlan(v);lastData='';persist();localBoard()
}
function sharedLeads(){return [...new Set(cloud.jobs.map(x=>x.job.lead))].sort((a,b)=>a.localeCompare(b,'vi'))}
function adminPanel(){
 const leads=sharedLeads()
 return `<section><div class="row"><button class="go" onclick="Hub.open()">Trung tâm quản trị dữ liệu</button><h2>Quản lý kế hoạch chung</h2><button onclick="publishShared()">Đưa phân công từ máy lên</button>${cloud.model?'<button onclick="exportShared()">Xuất báo cáo Excel</button><button onclick="downloadShared()">Lấy bản chung về máy</button>':''}</div>
 <p class="muted">Đưa phân công lên sẽ giữ tiến độ đang có trên máy chủ. Để chuyển tiến độ từ máy lần đầu, xuất Excel bản trên máy và nhập trang Tiến độ vào đây.</p>
 ${leads.length?`<details><summary>Cấp quyền theo cơ quan · ${cloud.members.length} tài khoản</summary><p>Gán email đã xác thực cho một cơ quan. Đơn vị chỉ báo cáo mã được giao. Thẩm định, lãnh đạo và điều phối xem toàn tỉnh. Khi chuyển cơ quan, quyền cũ sẽ kết thúc.</p>
 <form class="row filters" onsubmit="event.preventDefault();grantMember(this)"><label>Email<input name="address" required type="email"></label><label>Đơn vị chủ trì<select name="unit">${leads.map(x=>'<option>'+safe(x)+'</option>').join('')}</select></label><label>Vai trò<select name="role"><option value="unit">Đơn vị kê khai</option><option value="reviewer">Thẩm định</option><option value="leader">Lãnh đạo</option><option value="coordinator">Điều phối</option></select></label><button class="go">Gán quyền</button></form>
 ${table(['Email','Cơ quan','Quyền'],cloud.members.map((x,j)=>[safe(x.email),safe(x.agency)+" · "+roles[x.role],'<button onclick="inviteMember('+j+')">Tạo liên kết</button> <button onclick="revokeMember('+j+')">Thu hồi</button>']))}
 <small>Gán quyền rồi chọn Tạo liên kết để khởi tạo tài khoản và cấp liên kết dùng một lần. Chuyển riêng cho đúng người nhận. Không gửi liên kết vào nhóm chung.</small></details>`:''}</section>`
}
function grantMember(form){
 const email=form.elements.address.value.trim().toLowerCase(),agency=form.elements.unit.value
 if(confirm('Gán '+email+' cho '+agency+' · '+roles[form.elements.role.value]+'?'))cloudWrite('member',{email,agency,role:form.elements.role.value},cloud.rev)
}
function revokeMember(j){
 const email=cloud.members[j].email
 if(confirm('Thu hồi quyền của '+email+'?'))cloudWrite('remove',{email},cloud.rev)
}
function downloadUnit(){
 const lines=[['Mã','Chỉ số','Chủ trì','Phối hợp','Hạn thực hiện','Hoàn thành (%)','Trạng thái','Kết quả','Khó khăn','Cập nhật']]
 for(const {job,progress:p} of cloud.jobs){
 const i=items.find(x=>x.id===job.id)
 lines.push([job.id,i.name,job.lead,job.partners,job.due,p?.percent??'',p?.percent===100?'Hoàn thành':p?'Đã báo cáo':'Chưa báo cáo',p?.result||'',p?.issue||'',p?.time?timeVN(p.time):'Chưa báo cáo'])
 }
 return writeSheets([['Tiến độ',lines]],'DTI-Tien-do-2026.xlsx')
}
function sharedPanel(){
 if(!cloud.jobs.length)return (cloud.admin?adminPanel():'')+'<section>Chưa có chỉ số được giao.</section>'
 return governance()+(cloud.admin?adminPanel():'')+`<section><div class="row filters">
 ${cloud.role!=='unit'?sel('Cơ quan',['Tất cả',...sharedLeads().map(safe)],sharedLeads().indexOf(sharedFilter)+1,"sharedFilter=sharedLeads()[this.value-1]||'';sharedList()"):''}
 ${sel('Trạng thái',phaseNames,sharedType,'sharedType=+this.value;sharedList()')}
 <label>Tìm chỉ số<input type="search" value="${safe(sharedQuery)}" oninput="sharedQuery=this.value;sharedList()"></label>
 <button onclick="downloadUnit()">Tải Excel đơn vị</button>${["admin","unit"].includes(cloud.role)?`<button onclick="importDialog('shared')">Nhập tiến độ Excel / CSV</button>`:""}</div></section><div id="sharedList">${sharedRows()}</div>`
}
function sharedList(){$('sharedList').innerHTML=sharedRows()}
function sharedRows(){
 const a=cloud.jobs.map(({job,progress:p,review})=>{
 const item=items.find(i=>i.id===job.id)
 const days=(Date.parse(job.due)-Date.parse(todayVN()))/86400000,percent=p?.percent??0
 const state=percent===100?5:days<0?4:days<=7?3:percent?2:1
 return {...job,name:item?.name||job.id,...p,percent,state,review}
 }).filter(x=>(!sharedFilter||sharedFilter===x.lead)&&(!sharedType||x.state===sharedType)&&norm(x.id+' '+x.name).includes(norm(sharedQuery.trim())))
 const z=progressTotals(a)
 const orgs=[...new Set(a.map(x=>x.lead))]
 return warningsV2(a)+stats([['Đã duyệt',a.filter(x=>x.review?.state==='approved').length+' / '+a.length,'Chỉ số được chọn'],['Thiếu mã minh chứng',a.filter(x=>!x.proof?.trim()).length,'Cần bổ sung'],['Điểm đã duyệt',f(a.reduce((n,x)=>n+(x.review?.score||0),0),2),'Theo bộ lọc'],['Điểm giảm',f(a.reduce((n,x)=>n+(x.review?.state==='approved'?Math.max(0,x.score-x.review.score):0),0),2),'So với tự chấm']])+stats([['Tiến độ',f(z.avg,1)+'%',z.updated+' đã báo cáo'],['Hoàn thành',z.done+' / '+a.length,'Chỉ số được chọn'],['Sắp hạn',z.soon,'Trong 7 ngày'],['Quá hạn',z.late,'Chưa hoàn thành']])+
 (cloud.role!=='unit'&&orgs.length?`<section><h2>Tiến độ theo cơ quan</h2>${orgs.map(n=>{const l=a.filter(x=>x.lead===n),v=progressTotals(l);return '<div class="row"><b>'+safe(n)+'</b><span>'+f(v.avg,1)+'% · '+v.done+'/'+l.length+' xong · '+v.late+' quá hạn</span></div>'+bar(v.avg/100,'#008176')}).join('')}</section>`:'')+
 '<section><h2>Chỉ số được giao</h2>'+a.map(i=>`<article class="progressRow"><div><b>${safe(i.id)} · ${safe(i.name)}</b><div class="muted">${safe(i.lead)} · Hạn ${safe(dayVN(i.due))}</div><details><summary>Giải pháp và kết quả</summary>${[['Phối hợp',i.partners],['Giải pháp',i.action],['Sản phẩm',i.product],['Kết quả',i.result],['Khó khăn',i.issue]].map(([t,v])=>'<p><b>'+t+'</b>　'+safe(v||'—')+'</p>').join('')}</details></div><div><span class="stateTag st${i.state}">${phaseNames[i.state]}</span> ${i.percent}%${bar(i.percent/100)}<small>${i.time?timeVN(i.time):'Chưa báo cáo'}</small></div>${reviewButtons(i)}</article>`).join('')+'</section>'
}
function sharedEdit(id){
 const x=cloud.jobs.find(z=>z.job.id===id),v=x.progress
 showModal(`<div class="row"><h2>Cập nhật chỉ số ${id}</h2><button onclick="$('detail').close()">Đóng</button></div>
 <form id="sharedForm" class="editWork"><label>Điểm tự chấm (tối đa ${items.find(i=>i.id===id).max})<input type="number" min="0" step="any" max="${items.find(i=>i.id===id).max}" name="score" value="${v?.score??''}"></label><label>Mã minh chứng nội bộ (không nhập đường dẫn)<input name="proof" maxlength="400" value="${safe(v?.proof||'')}"></label><label>Hoàn thành (%)<input type="number" required min="0" max="100" step="1" name="percent" value="${v?.percent??0}"></label>
 <label>Kết quả<textarea rows="4" maxlength="800" name="result">${safe(v?.result||'')}</textarea></label>
 <label>Khó khăn<textarea maxlength="800" name="issue">${safe(v?.issue||'')}</textarea></label><button class="go">Gửi lên hệ thống</button></form>`)
 const rev=cloud.rev
 $('sharedForm').onsubmit=e=>{
 e.preventDefault()
 const data=Object.fromEntries(new FormData(e.target))
 if(+data.percent===100&&!data.result.trim())return alert('Cần ghi kết quả khi hoàn thành.')
 cloudWrite('progress',{rows:[{id,...data,percent:+data.percent}]},rev)
 }
}
async function inviteMember(j){
 if(!cloud?.admin||busy)return
 const person=cloud.members[j]
 if(!confirm('Tạo liên kết đăng nhập dùng một lần cho '+person.email+' thuộc '+person.agency+'? Chỉ gửi riêng cho người được cấp quyền.'))return
 busy=true
 try{
 const {data,error}=await client.functions.invoke('dti-invite',{body:{email:person.email,rev:cloud.rev}})
 if(error||!data?.link?.startsWith(location.origin+location.pathname+'#vao='))throw Error()
 showModal('<h2>Liên kết đăng nhập một lần</h2><p>Chỉ chuyển cho <b>'+safe(person.email)+'</b>. Bất kỳ ai có liên kết đều có thể đăng nhập trước khi liên kết được sử dụng hoặc hết hạn.</p><label>Liên kết tạm<input readonly id="inviteLink"></label><div class="quick"><button class="go" id="copyInvite">Sao chép</button><button onclick="this.closest(&quot;dialog&quot;).close()">Đóng</button></div>')
 $('inviteLink').value=data.link
 $('copyInvite').onclick=async()=>{try{await navigator.clipboard.writeText(data.link);$('copyInvite').textContent='Đã sao chép'}catch{$('inviteLink').select()}}
 $('detail').addEventListener('close',()=>{$('detail').replaceChildren()},{once:true})
 }catch{noticeCloud('Không thể tạo liên kết. Hãy làm mới và kiểm tra tài khoản được phân công.')}
 finally{busy=false}
}
async function initShared(){
 if(settings?.url&&settings?.key){
 const incoming=location.hash.startsWith('#vao=')?location.hash.slice(5):''
 if(incoming)history.replaceState(null,'',location.pathname+'#dong-bo')
 const implicit=new URLSearchParams(location.hash.slice(1)).has('access_token')
 const callback=implicit||new URLSearchParams(location.search).has('code')
 client=supabase.createClient(settings.url,settings.key,{auth:{flowType:implicit?'implicit':'pkce',storageKey:'dti26-session',persistSession:true,autoRefreshToken:true}})
 client.auth.onAuthStateChange((event,session)=>{
 if(event==='USER_UPDATED')return
 const next=session?.user.email||''
 if(next!==identity||!next){if(identity&&$('detail').open)$('detail').close();cloud=null;identity=next;cloudEpoch++;if(shareMode())renderCloud()}
 if(next&&shareMode())setTimeout(()=>refreshCloud(true),0)
 })
 if(incoming){
  try{
   const {error}=await client.auth.verifyOtp({token_hash:decodeURIComponent(incoming),type:'email'})
   if(error)throw error
  }catch{noticeCloud('Liên kết đã dùng, hết hạn hoặc không hợp lệ. Hãy đề nghị quản trị viên tạo lại.')}
 }
 if(callback||incoming){
 const {data}=await client.auth.getSession()
 history.replaceState(null,'',location.pathname+'#dong-bo')
 if(data.session){identity=data.session.user.email;await refreshCloud();if((implicit||incoming)&&cloud&&!$('detail').open)setSecret()}
 else noticeCloud('Liên kết hết hạn hoặc đã dùng. Hãy mở liên kết kích hoạt mới.')
 }
 setInterval(()=>{if(shareMode()&&!document.hidden&&!$('detail').open)refreshCloud(true)},60000)
 }
 if(shareMode())renderCloud()
}


// Parse the existing DTI workbook or delimited UTF-8 text locally.
function xmlDoc(src){
 const d=new DOMParser().parseFromString(src,'application/xml')
 if(d.querySelector('parsererror')||d.doctype)throw Error('Tệp Excel không hợp lệ.')
 return d
}
async function readRows(file,type){
 if(!file||file.size>5000000)throw Error('Chọn tệp .xlsx hoặc .csv tối đa 5 MB.')
 if(/\.csv$/i.test(file.name)){
 const data=Papa.parse(await file.text(),{skipEmptyLines:'greedy',delimitersToGuess:[',',';','\t']})
 if(data.errors.length)throw Error('Kiểm tra lại cấu trúc cột và dấu phân cách CSV.')
 return data.data
 }
 if(!/\.xlsx$/i.test(file.name))throw Error('Hãy lưu lại tệp dưới dạng .xlsx hoặc .csv UTF-8.')
 const zip=await JSZip.loadAsync(file)
 const read=async name=>{
 const f=zip.file(name)
 if(!f||f._data.uncompressedSize>8000000)throw Error('Không đọc được trang tính hoặc trang quá lớn.')
 return xmlDoc(await f.async('string'))
 }
 const book=await read('xl/workbook.xml'),rel=await read('xl/_rels/workbook.xml.rels')
 const sheets=[...book.getElementsByTagName('sheet')],wanted=type==='hub'?'Dữ liệu':type==='plan'?'Phân công':'Tiến độ'
 const sheet=sheets.find(x=>x.getAttribute('name').trim().toLowerCase()===wanted.toLowerCase())||(sheets.length===1?sheets[0]:null)
 if(!sheet)throw Error('Không tìm thấy trang tính “'+wanted+'”.')
 const rid=sheet.getAttribute('r:id')
 const path=[...rel.getElementsByTagName('Relationship')].find(x=>x.getAttribute('Id')===rid)?.getAttribute('Target')||''
 const strings=zip.file('xl/sharedStrings.xml')?[...(await read('xl/sharedStrings.xml')).getElementsByTagName('si')].map(x=>x.textContent):[]
 const d=await read(path.startsWith('/')?path.slice(1):'xl/'+path)
 return [...d.getElementsByTagName('row')].map(r=>{
 const row=[]
 for(const cell of r.getElementsByTagName('c')){
 const letters=(cell.getAttribute('r')||'').match(/^[A-Z]+/)?.[0]||''
 const i=[...letters].reduce((s,c)=>s*26+c.charCodeAt(0)-64,0)-1
 if(i<0||i>80)continue
 if(cell.querySelector('f'))throw Error('Tệp có công thức. Hãy dán giá trị trước khi nhập.')
 const t=cell.getAttribute('t'),v=cell.querySelector('v')?.textContent||''
 row[i]=t==='s'?strings[+v]:t==='inlineStr'?cell.querySelector('is')?.textContent:v
 }
 return row
 }).filter(r=>r.some(x=>String(x??'').trim()))
}
const cleanHead=v=>norm(String(v??'')).replace(/[^a-z0-9]/g,'')
function parseData(rows,type,allowed){
 if(rows.length<2||rows.length>48)throw Error('Tệp cần một hàng tiêu đề và từ 1 đến 47 dòng dữ liệu.')
 const header=rows[0].map(cleanHead)
 const find=(...names)=>header.findIndex(h=>names.includes(h))
 const col={id:find('ma','machiso','code'),percent:find('hoanthanh','tiendo','ty le hoan thanh'.replaceAll(' ',''),'percent'),result:find('ketqua','ketquathuchien','result'),issue:find('khokhan','vuongmac','khokhankiennghi','issue'),lead:find('chutri','chutridukien','coquanchutri'),partners:find('phoihop','donviphoihop'),due:find('han','handukien','hanthuchien','thoihan'),product:find('sanpham'),action:find('giaiphap'),updated:find('capnhat')}
 if(col.id<0||(type==='plan'?col.lead<0:col.percent<0))throw Error('Thiếu cột Mã hoặc '+(type==='plan'?'Chủ trì':'Hoàn thành (%)')+'.')
 const errors=[],out=[],seen=new Set()
 let skipped=0
 rows.slice(1).forEach((r,i)=>{
 try{
 const value=k=>String(r[col[k]]??'').trim()
 const id=value('id').replace(',','.')
 if(!allowed.includes(id))throw Error('Mã không tồn tại hoặc ngoài phạm vi giao việc.')
 if(seen.has(id))throw Error('Mã bị trùng.')
 seen.add(id)
 if(type==='plan'){
 const x={id}
 for(const k of ['lead','partners','action','product'])if(value(k)){
 if(!textOK(value(k)))throw Error('Nội dung quá 800 ký tự.')
 x[k]=value(k)
 }
 if(!x.lead)throw Error('Chưa có đơn vị chủ trì.')
 let due=value('due')
 if(due){
 if(/^\d{5}$/.test(due))due=new Date((+due-25569)*86400000).toISOString().slice(0,10)
 due=due.replace(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/,(_,d,m,y)=>y+'-'+m.padStart(2,'0')+'-'+d.padStart(2,'0'))
 if(!validDay(due)||due<since||due>cutoff)throw Error('Hạn nằm ngoài kế hoạch hoặc không hợp lệ.')
 x.due=due
 }
 out.push(x)
 }else{
 const v=value('percent').replace(/%$/,'').trim(),result=value('result'),issue=value('issue')
 if((!v||v==='0'&&value('updated')==='Chưa báo cáo')&&!result&&!issue){skipped++;return}
 if(!/^\d{1,3}$/.test(v)||+v>100)throw Error('Hoàn thành phải là số nguyên 0–100.')
 if(+v===100&&!result)throw Error('Cần ghi kết quả khi hoàn thành.')
 if(!textOK(result)||!textOK(issue))throw Error('Nội dung quá 800 ký tự.')
 out.push({id,percent:+v,result,issue})
 }
 }catch(e){errors.push('Dòng '+(i+2)+' · '+e.message)}
 })
 return {out,errors,skipped}
}
function sampleFile(type){
 const isPlan=type==='plan'
 const ids=type==='shared'?cloud.jobs.map(x=>x.job.id):items.map(x=>x.id)
 const data=isPlan?[['Mã','Chủ trì','Phối hợp','Giải pháp','Sản phẩm','Hạn'],...ids.map(id=>[id,'','','','',''])]:[['Mã','Hoàn thành (%)','Kết quả','Khó khăn'],...ids.map(id=>[id,'','',''])]
 const a=document.createElement('a');a.download=isPlan?'Mau-phan-cong.csv':'Mau-tien-do.csv'
 a.href=URL.createObjectURL(new Blob(['\uFEFF'+Papa.unparse(data,{delimiter:';'})],{type:'text/csv;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000)
}
function importDialog(type){
 const isPlan=type==='plan',shared=type==='shared'
 const version=shared?cloud.rev:null
 showModal(`<div class="row"><h2>Nhập ${isPlan?'phân công':'tiến độ'} · ${shared?'Dùng chung':'Máy này'}</h2><button onclick="$('detail').close()">Đóng</button></div>
 <p>Chọn tệp Excel .xlsx có trang “${isPlan?'Phân công':'Tiến độ'}” hoặc CSV UTF-8. Tối đa 47 dòng, 5 MB. Giữ mã ở dạng văn bản.</p>
 <p>${isPlan?'Chủ trì bắt buộc. Cột tùy chọn bỏ trống sẽ giữ nguyên. Xóa các dòng không cần nhập.':'Nhập số nguyên 0–100. Dòng chưa điền tiến độ được bỏ qua. Dòng được nhập sẽ thay thế cả kết quả và khó khăn cũ.'}</p>
 <button onclick="sampleFile('${type}')">Tải mẫu CSV</button><label>Chọn tệp<input type="file" id="batchFile" accept=".csv,.xlsx"></label><div id="batchPreview" role="status"></div>`)
 const box=$('batchPreview'),input=$('batchFile')
 input.onchange=async()=>{
 input.disabled=true;box.textContent='Đang kiểm tra…'
 try{
 const allowed=shared?cloud.jobs.map(x=>x.job.id):items.map(x=>x.id)
 const {out,errors,skipped}=parseData(await readRows(input.files[0],type),type,allowed)
 box.innerHTML='<p>'+out.length+' dòng hợp lệ · '+errors.length+' lỗi · '+skipped+' bỏ qua</p>'+errors.map(x=>'<div class="down">'+safe(x)+'</div>').join('')+(out.length?table(isPlan?['Mã','Chủ trì','Hạn','Phối hợp','Giải pháp','Sản phẩm']:['Mã','%','Kết quả','Khó khăn'],out.map(x=>(isPlan?[x.id,x.lead,x.due,x.partners,x.action,x.product]:[x.id,x.percent,x.result,x.issue]).map(v=>safe(v??'Giữ nguyên')))):'')
 if(!errors.length&&out.length){
 const save=document.createElement('button');save.className='go';save.textContent='Xác nhận nhập '+out.length+' dòng'
 save.onclick=async()=>{
 save.disabled=true
 if(shared){await cloudWrite('progress',{rows:out},version);return}
 for(const {id,...x} of out){
 if(isPlan){const a=assignment(plan.find(i=>i.id===id));edits[id]={lead:a.lead,partners:a.partners,product:a.product,action:a.action,...(edits[id]?.due?{due:a.due}:{}),...x}}
 else progress[id]={...x,time:Date.now()}
 }
 agency=unitFilter='';$('detail').close();draw();if(saveError)alert(saveError)
 }
 box.appendChild(save)
 }
 }catch(e){box.textContent=e.message}
 finally{input.disabled=false}
 }
}


const groupsV2=["Tổng quan","Quản lý chỉ số","Phân tích và dự báo","Kế hoạch và tiến độ","Quản trị và báo cáo"]
const roles={admin:'Quản trị viên',leader:'Lãnh đạo',coordinator:'Điều phối',reviewer:'Thẩm định',unit:'Đơn vị kê khai'}
const menuIndex=()=>shareMode()||page===5?4:page===0?0:page===1&&show25?1:page===4?3:2
function navV2(){
 const links=['go(0)','show25=true;group25=0;go(1)','openStudio(0)','launchPlan()','go(5)']
 document.querySelector('nav').innerHTML=groupsV2.map((n,i)=>`<button ${menuIndex()===i?'class="active" aria-current="page"':''} onclick="${links[i]}">${n}</button>`).join('')
}
function toolsV2(){
 const branch=menuIndex()
 const options=[[['Tiến độ','localBoard()'],['Cảnh báo cơ quan','openCloud()']], [['Điểm từng chỉ số','show25=true;go(1)'],['Kê khai và thẩm định','openCloud()']], [['Dự báo','openStudio(0)'],['So sánh lịch sử','show25=false;go(1)'],['Xếp hạng','go(2)'],['Kiểm định dự báo','validationDialog()'],['Chiến lược cải thiện','strategyDialog()']], [['Chiến lược cải thiện','strategyDialog()'],['Đồng bộ cơ quan','openCloud()']], [['Báo cáo trên máy','go(5)'],['Đăng nhập và phân quyền','openCloud()']]][branch]
 return '<div class="vtools hideprint">'+(location.pathname.startsWith('/workspace/')?'<a href="/">← Hồ sơ nội bộ</a>':'')+options.map(([n,fn])=>`<button onclick="${fn}">${n}</button>`).join('')+'</div>'
}
function archiveBrowser(){
 try{
 const plan=localStorage.getItem(planKey),cases=localStorage.getItem(storeKey),draft=sessionStorage.getItem(draftKey)
 if(!plan&&!cases&&!draft)return alert('Không có bản lưu riêng trên trình duyệt này.')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'DTI-browser-1',plan,cases,draft})],{type:'application/json'}))
 a.download='DTI-ban-luu-'+todayVN()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000)
 }catch{alert('Trình duyệt không cho phép đọc dữ liệu.')}
}
async function restoreBrowser(file){
 if(!file)return
 try{
 if(file.size>5000000)throw Error()
 const data=JSON.parse(await file.text())
 if(data.format!=='DTI-browser-1')throw Error()
 const changes=[]
 for(const [key,raw,storage] of [[planKey,data.plan,localStorage],[storeKey,data.cases,localStorage],[draftKey,data.draft,sessionStorage]]){
 if(raw==null)continue
 if(typeof raw!=='string')throw Error()
 const x=JSON.parse(raw)
 if(key===planKey&&(!validatePlan(x)||!Number.isFinite(x.updated)))throw Error()
 if(key===storeKey&&(!Array.isArray(x)||!x.every(v=>Array.isArray(v)?false:validCase(v))))throw Error()
 if(key===draftKey&&(!exists(x.id)||!record(x.fields)||!['progress','work'].includes(x.mode)))throw Error()
 const current=storage.getItem(key)
 if(current===raw)continue
 if(current!==null)return alert('Trình duyệt đã có dữ liệu khác. Không ghi đè. Hãy giữ cả hai bản và nhập ở hồ sơ trình duyệt trống.')
 changes.push([storage,key,raw])
 }
 if(!changes.length)return alert('Không có bản lưu mới.')
 if(!confirm('Nhập bản lưu riêng trên máy này và tải lại trang? Chỉ nhập tệp do anh/chị tự xuất.'))return
 const written=[]
 try{for(const [storage,key,raw] of changes){if(storage.getItem(key)!==null)throw Error();storage.setItem(key,raw);written.push([storage,key,raw])}}
 catch{for(const [storage,key,raw] of written)if(storage.getItem(key)===raw)storage.removeItem(key);throw Error()}
 location.reload()
 }catch{alert('Không thể nhập dữ liệu. Hãy kiểm tra định dạng, giới hạn điểm và dung lượng lưu trữ.')}
}
function movePanel(){
 return `<section><h2>Chuyển bản lưu giữa các địa chỉ</h2><p>Xuất kế hoạch, kịch bản và bản nháp đang lưu trên trình duyệt. Tệp có thể chứa dữ liệu nghiệp vụ. Không chia sẻ công khai. Tài khoản và phiên đăng nhập không nằm trong tệp.</p><div class="row"><button onclick="archiveBrowser()">Xuất bản lưu trình duyệt</button><button onclick="$('transferFile').click()">Nhập bản lưu trình duyệt</button><input hidden type="file" id="transferFile" accept=".json" onchange="restoreBrowser(this.files[0]);this.value=''"></div></section>`
}


function reportCenter(){
 compute()
 return (location.pathname.startsWith('/workspace/')?'<button class="go" onclick="Hub.open()">Quản trị dữ liệu nội bộ</button><button onclick="Assessment.call()">Đánh giá theo khung tùy chỉnh</button>':'<button class="go" onclick="openCloud()">Đăng nhập quản trị dữ liệu</button>')+hero('Quản trị và báo cáo','Chọn nguồn dữ liệu trước khi tổng hợp. Bản trên máy được lưu riêng trong trình duyệt.')+otherPlansUI()+movePanel()+`<section><h2>Kế hoạch trên máy · Gia Lai 2026</h2><div class="row"><button onclick="excel()">Excel</button><button onclick="wordReport(false)">Word</button><button onclick="print()">In / PDF</button><button onclick="backupPlan()">Sao lưu JSON</button><button onclick="localBoard()">Nhập dữ liệu và phục hồi</button></div></section><section><h2>Hệ thống dùng chung</h2><p>Đăng nhập để theo dõi chỉ số được giao, thẩm định, quản lý quyền và xem lịch sử theo vai trò.</p><button class="go" onclick="openCloud()">Mở kế hoạch chung</button></section>`+warningsV2(plan.map(i=>tracked(i)))+table(['Mã','Đơn vị','Hạn','Tiến độ','Kết quả'],plan.map(i=>{const x=tracked(i);return [x.id,safe(x.lead),dayVN(x.due),x.percent+'%',safe(x.result||'—')]}))
}
function validationDialog(){
 let lines=metrics.map((label,j)=>{
 const pairs=years[2].data.map(x=>years.map(y=>y.data.find(a=>a.name===x.name)?.scores[j])).filter(t=>t.every(Number.isFinite))
 const err=trend=>{const e=pairs.map(([a,b,c])=>Math.min(1,Math.max(0,trend?2*b-a:b))-c)
 return e.length?[f(e.reduce((n,x)=>n+Math.abs(x),0)/e.length),f(Math.sqrt(e.reduce((n,x)=>n+x*x,0)/e.length))]:['—','—']}
 return [label,pairs.length,...err(false),...err(true)]
 })
 showModal(`<button onclick="$('detail').close()">Đóng</button><h2>Kiểm định dự báo năm 2024</h2><p>Dùng số liệu 2022–2023 theo địa giới cũ. So sánh giữ điểm 2023 với kéo dài mức tăng giảm một năm. Sai số tuyệt đối trung bình (MAE) và căn trung bình bình phương sai số (RMSE) càng thấp càng tốt.</p>${table(['Chỉ số','Số tỉnh','Giữ · MAE','Giữ · RMSE','Xu hướng · MAE','Xu hướng · RMSE'],lines)}<p>Một năm kiểm định chưa đủ để suy ra độ chính xác thứ hạng năm 2026 sau hợp nhất.</p>`)
}
function strategyDialog(){
 if(!applyPending())return
 const r=compute()
 const set=[{},...['small','large','near'].map(mode=>{
 let n=r.need
 const locks={}
 const weight=i=>mode==='large'?-i.room:mode==='near'?i.room/i.max:i.room
 for(const i of [...r.list].filter(i=>i.room).sort((a,b)=>weight(a)-weight(b))){if(n<=0)break;locks[i.id]=Math.min(i.room,n);n-=locks[i.id]}
 return locks
 })]
 showModal(`<button onclick="$('detail').close()">Đóng</button><h2>Phân bổ điểm cải thiện · mục tiêu hạng ${scenario.target}</h2><p>Tính lại từ dư địa tự chấm 2025. Khối lượng điểm là tiêu chí tham khảo, chưa có dự toán chi phí. Áp dụng sẽ thay các mức điểm đã ghim, giữ phân công và tiến độ.</p>${table(['Ưu tiên','Chỉ số tăng','Hạng mô phỏng','Còn thiếu (điểm)',''],set.map((locks,k)=>{const x=simulate(scenario,locks);return [['Cân bằng','Khoảng cách nhỏ','Dư địa lớn','Gần đạt tối đa'][k],x.list.filter(i=>i.gain).length,x.rank,f(x.short/100,2),`<button data-plan="${k}">Áp dụng</button>`]}))}`)
 $('detail').querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>{if(confirm('Thay phân bổ điểm trên máy?')){fixed=set[b.dataset.plan];compute();$('detail').close();studioTab=1;go(3)}})
}
function warningsV2(rows){
 return '<section><h2>Cảnh báo thời hạn</h2>'+stats(DTICommon.bins(rows,todayVN()))+'</section>'
}
function reviewButtons(i){
 const state=i.review?.state
 const note=`<p>${safe(({approved:'Đã duyệt',returned:'Yêu cầu bổ sung',reopen:'Đã mở lại'})[state]||'Chưa duyệt')} · Tự chấm ${i.score??'—'} · Duyệt ${i.review?.score??'—'}</p><small>${safe(i.proof||'Chưa có mã minh chứng')} · ${safe(i.review?.note||'')}</small>`
 return `<div>${note}${cloud.role!=="coordinator"?`<button onclick="evidenceVault('${i.id}')">Kho minh chứng</button>`:""}${state!=='approved'&&['unit','admin'].includes(cloud.role)?`<button onclick="sharedEdit('${i.id}')">Cập nhật</button>`:''}${(state==='approved'?cloud.admin:['admin','reviewer'].includes(cloud.role)&&i.time)?`<button onclick="reviewV2('${i.id}')">${state==='approved'?'Mở lại':'Thẩm định'}</button>`:''}</div>`
}
function reviewV2(code){
 const {review,progress:p}=cloud.jobs.find(x=>x.job.id===code),rev=cloud.rev
 showModal(`<button onclick="$('detail').close()">Đóng</button><h2>Thẩm định ${code}</h2><p>${safe(p.result)} · Minh chứng ${safe(p.proof||'—')}</p><form id="verifyForm" class="editWork"><label>Quyết định<select name="decision">${review?.state==='approved'?'<option value="reopen">Mở lại</option>':'<option value="approved">Duyệt</option><option value="returned">Yêu cầu bổ sung</option>'}</select></label><label>Điểm thẩm định<input type="number" min="0" step="any" max="${items.find(i=>i.id===code).max}" name="score" value="${p.score??''}"></label><label>Lý do khi điều chỉnh, trả hoặc mở lại<textarea name="note" maxlength="800"></textarea></label><button class="go">Ghi nhận</button></form>`)
 $('verifyForm').onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));if(v.decision==='approved'&&!v.score)return alert('Nhập điểm duyệt.');cloudWrite('review',{code,...v},rev)}
}
function governance(){
 const manage=['admin','coordinator'].includes(cloud.role)
 return `<section><h2>${roles[cloud.role]} · ${cloud.approved?'Đã khóa phân công':'Đang lập kế hoạch'}</h2><div class="row">
 ${manage?`<button onclick="cloudWrite('save_version',{label:'Kế hoạch v'+cloud.rev},cloud.rev)">Lưu phiên bản</button>`:''}
 ${cloud.role==='coordinator'?'<button onclick="publishShared()">Cập nhật phân công</button><button onclick="downloadShared()">Lấy bản chung</button>':''}
 ${cloud.admin||cloud.role==='leader'?`<button onclick="if(confirm('Thay đổi trạng thái phân công?'))cloudWrite('approval',{approved:!cloud.approved},cloud.rev)">${cloud.approved?'Mở khóa':'Phê duyệt và khóa phân công'}</button>`:''}
 <button onclick="wordReport(true)">Báo cáo Word</button><button onclick="print()">In / PDF</button></div>
 ${cloud.versions?.length?`<details><summary>Phiên bản phân công</summary>${cloud.versions.map(v=>`<button onclick="restoreV2(${v.id})">${safe(v.label)} · ${timeVN(v.at_time)}</button>`).join('')}</details>`:''}
 ${cloud.admin?`<details><summary>Nhật ký · 100 thay đổi gần nhất</summary>${table(['Thời điểm','Tài khoản','Thao tác','Mã','Đối chiếu'],cloud.audit.map(x=>[timeVN(x.at_time),safe(x.actor||'—'),safe(x.action),safe(x.code||''),'<details><summary>Trước / sau</summary><pre>'+safe(JSON.stringify([x.before_value,x.after_value],null,2))+'</pre></details>']))}</details>`:''}</section>`
}
async function restoreV2(id){
 const {data,error}=await client.rpc('dti26_sync',{op:'version',payload:{id,rev:cloud.rev}})
 const v={...data,progress:snapshot().progress}
 if(error||!validatePlan(v))return alert('Không thể đọc phiên bản. Hãy làm mới.')
 if(confirm('Thay phân công trên máy bằng phiên bản này và giữ tiến độ trên máy? Bản chung chưa thay đổi.')){backupPlan();applyPlan(v);compute();persist();localBoard()}
}
async function wordReport(shared){
 compute()
 const lines=['BÁO CÁO TIẾN ĐỘ DTI GIA LAI 2026',(shared?'Kế hoạch chung · v'+cloud.rev:'Kế hoạch trên máy')+' · '+dayVN(todayVN())]
 const rows=shared?cloud.jobs.map(x=>({...x.job,...x.progress,review:x.review})):plan.map(x=>tracked(x))
 lines.push('Hoàn thành '+rows.filter(x=>x.percent===100).length+'/'+rows.length+' chỉ số')
 for(const x of rows)lines.push(x.id+' · '+items.find(i=>i.id===x.id).name,x.lead+' · '+dayVN(x.due)+' · '+(x.percent||0)+'%','Kết quả '+(x.result||'—')+(shared?' · Tự chấm '+(x.score??'—')+' · Điểm duyệt '+(x.review?.score??'—'):''))
 return DTICommon.report(lines,todayVN())
}


const Assessment=(()=>{
 const local=location.pathname.startsWith('/workspace/'),labels={open:'Chưa kê khai',draft:'Lưu nháp',sent:'Chờ duyệt',approved:'Đã duyệt',returned:'Cần bổ sung'}
 const verbs={start:'Mở kỳ',draft:'Lưu nháp',submit:'Gửi',return:'Trả lại',approve:'Duyệt',reopen:'Mở lại',extend:'Gia hạn',assign:'Đổi chuyên viên'}
 const btn=(n,fn,cl='')=>`<button type="button" class="${cl}" onclick="Assessment.${fn}">${n}</button>`
 const val=n=>n==null?'—':f(n,4).replace(/,?0+$/,'')||'0'
 const sum=(a,get)=>a.reduce((n,x)=>n+get(x),0)
 const ceiling=x=>x.frame[3]*x.frame[4]
 const key=p=>JSON.stringify(p.slice(0,2))
 let state,periodId='',filter='',query='',list=[],periods=[],busy=false
 const show=html=>{
 const box=$('detail');box.classList.add('hub')
 if(!box.open)box.showModal()
 box.onclose=()=>{box.classList.remove('hub');box.innerHTML='';box.onclose=null;state=null;list=[]}
 box.innerHTML=html;box.scrollTop=0
 }
 const msg={DTI_CONFLICT:'Phiên bản đã thay đổi. Đọc lại dữ liệu trước khi sửa.',DTI_DATE:'Kỳ đã hết hạn hoặc ngày mới không hợp lệ.',DTI_EXISTS:'Đã có hồ sơ cho kỳ này.',DTI_ASSIGN:'Chọn đơn vị và chuyên viên đang hoạt động.',DTI_FORBIDDEN:'Tài khoản hoặc trạng thái hồ sơ không cho phép thao tác này.',DTI_PROOF:'Cần nhập giải trình và mã minh chứng.',DTI_NOTE:'Cần nêu lý do trả, điều chỉnh điểm hoặc mở lại.',DTI_INVALID:'Kiểm tra giá trị và giới hạn của khung.'}
 async function call(op='read',payload={}){
 if(busy)return
 busy=true
 try{
 let data
 if(local){
 const r=await fetch('/api/assess',{method:'POST',headers:{'Content-Type':'application/json','X-DTI':'1'},body:JSON.stringify({op,payload})})
 data=await r.json()
 if(!r.ok)throw Error(data.error)
 }else{
 const email=identity
 const result=await client.rpc('dti_assess',{op,payload})
 if(!identity||identity!==email)return
 if(result.error)throw Error(result.error.message)
 data=result.data
 }
 state=data
 if(op==='start')periodId=key(payload.period)
 filter='';query='';board()
 }catch(e){alert(msg[e.message]||e.message||'Không tải được dữ liệu. Hãy đăng nhập lại.')}
 finally{busy=false}
 }
 function board(){
 periods=[...new Map(state.rows.map(x=>[key(x.period),x.period])).values()]
 if(!periods.some(x=>key(x)===periodId))periodId=periods.length?key(periods[0]):''
 const cur=periods.find(x=>key(x)===periodId)
 show(`<div class="row"><h2>Đánh giá theo khung tùy chỉnh</h2>${btn('Đọc lại','call()')}${state.role==='admin'?btn('Mở kỳ và phân công','start()','go'):''}<button onclick="$('detail').close()">Đóng</button></div>`+
 (cur?`<div class="row"><label>Năm và kỳ<select onchange="Assessment.select(this.value)">${periods.map(([y,n],i)=>`<option value="${i}" ${periods[i]===cur?'selected':''}>${y} · ${safe(n)}</option>`).join('')}</select></label><b>${safe(cur[2])}</b><label>Trạng thái<select onchange="Assessment.search(this.value,null)"><option value="">Tất cả</option>${Object.entries(labels).map(([k,n])=>`<option value="${k}" ${filter===k?'selected':''}>${n}</option>`).join('')}</select></label><input type="search" placeholder="Mã, tên, đơn vị" value="${safe(query)}" oninput="Assessment.search(null,this.value)"></div>
 <div class="row">${btn('Excel','excel()')}${btn('Word','word()')}${btn('Dữ liệu JSON','json()')}<small>Báo cáo theo quyền và bộ lọc hiện tại. Chỉ điểm đã duyệt được tính vào kết quả thẩm định.</small></div><div id="evalList"></div>`:`<section>Chưa có hồ sơ thuộc phạm vi của tài khoản này. ${state.role==='admin'?'Trong Trung tâm quản trị dữ liệu, tạo khung và kỳ đánh giá, lưu nháp rồi chọn Mở kỳ và phân công.':state.role==='reviewer'?'Hồ sơ xuất hiện sau khi đơn vị gửi.':''}</section>`))
 if(cur)render()
 }
 function search(s,q){filter=s??filter;query=q??query;render()}
 function totals(a){
 const approved=a.filter(x=>x.state==='approved'),sent=a.filter(x=>['sent','approved'].includes(x.state))
 return [a.length,sent.length,approved.length,val(sum(sent,x=>x.self)),val(sum(approved,x=>x.points)),val(sum(a,ceiling))]
 }
 function rollup(){
 return [...new Set(list.map(x=>x.agency))].map(n=>[n,...totals(list.filter(x=>x.agency===n))]).concat([['Tổng cộng',...totals(list)]])
 }
 const h=['Đơn vị','Số mã','Đã gửi','Đã duyệt','Tự chấm đã gửi','Điểm duyệt','Điểm tối đa']
 function render(){
 list=state.rows.filter(x=>key(x.period)===periodId&&(!filter||x.state===filter)&&norm([x.agency,x.frame[1],x.frame[2]].join(' ')).includes(norm(query.trim()))).sort((a,b)=>a.frame[1].localeCompare(b.frame[1],'vi',{numeric:true}))
 $('evalList').innerHTML=table(h,rollup().map(a=>a.map(safe)))+'<h3>Hồ sơ chỉ số</h3>'+table(['Xử lý','Mã','Chỉ số','Đơn vị','Trạng thái','Tự chấm','Duyệt','Tối đa','Hạn'],list.map((x,i)=>[btn(state.role==='unit'?'Kê khai':state.role==='reviewer'?'Thẩm định':'Chi tiết',`edit(${i})`),safe(x.frame[1]),safe(x.frame[2]),safe(x.agency),labels[x.state],val(x.self),val(x.points),val(ceiling(x)),dayVN(x.period[3])]))
 }
 const options=(role,id)=>state.users.filter(u=>u.role===role).map(u=>`<option value="${safe(u.id)}" ${id===u.id?'selected':''}>${safe(u.label)}</option>`).join('')
 function start(){
 const available=state.periods.map((x,i)=>[x,i]).filter(([p])=>!periods.some(x=>key(x)===key(p)))
 show(`${btn('Quay lại','board()')}<h2>Mở kỳ theo danh mục v${state.rev}</h2><p>Khung được lấy từ lần lưu gần nhất, kể cả nháp, và được cố định khi mở kỳ. Thao tác này không công bố điểm lên Internet.</p>`+
 (!available.length?'<p>Chưa có kỳ mới. Hãy lưu một kỳ với tên khác và hạn còn hiệu lực trong Trung tâm quản trị dữ liệu.</p>':!options('unit')||!options('reviewer')?'<p>Cần có ít nhất một tài khoản kê khai và một tài khoản thẩm định đang hoạt động. Hãy cấp quyền trước khi phân công.</p>':`<label>Chọn kỳ<select id="evalPeriod" onchange="Assessment.assign()">${available.map(([p,i])=>`<option value="${i}">${p[0]} · ${safe(p[1])} · ${safe(p[2])} · ${dayVN(p[3])}</option>`).join('')}</select></label><div id="alloc"></div>`))
 if($('alloc'))assign()
 }
 function assign(){
 const p=state.periods[+$('evalPeriod').value],frames=state.frame.filter(x=>x[0]===p[2])
 const select=(k)=>`<select data-assign="${k}">${options(k)}</select>`
 $('alloc').innerHTML=`<p>${frames.length} chỉ số · Tối đa ${val(sum(frames,x=>x[3]*x[4]))} điểm</p><div class="row">${btn('Áp dụng phân công dòng đầu cho tất cả','repeat()')}</div>`+table(['Mã','Tên chỉ số','Đơn vị kê khai','Chuyên viên'],frames.map(x=>[safe(x[1]),safe(x[2]),select('unit'),select('reviewer')]))+'<button class="go" id="startEval">Xác nhận mở kỳ</button>'
 $('startEval').onclick=()=>{const rows=$('alloc').querySelectorAll('select');if(confirm('Mở kỳ và giao nhiệm vụ?'))call('start',{rev:state.rev,period:p,links:frames.map((x,i)=>[x[1],rows[i*2].value,rows[i*2+1].value])})}
 }
 function repeat(){for(const k of ['unit','reviewer']){const a=$('alloc').querySelectorAll(`[data-assign="${k}"]`);a.forEach(x=>x.value=a[0].value)}}
 function edit(i){
 const x=list[i],[,code,name,max,w,kind]=x.frame
 const unit=state.role==='unit'&&['open','draft','returned'].includes(x.state),review=state.role==='reviewer'&&x.state==='sent',admin=state.role==='admin'
 const limit=kind==='Tỷ lệ %'?100:kind==='Đạt / chưa đạt'?1:max
 const base={year:x.period[0],name:x.period[1],code,version:x.version}
 show(`${btn('Quay lại','board()')}<h2>${safe(code)} · ${safe(name)}</h2><p>${safe(x.agency)} · ${labels[x.state]} · Hạn ${dayVN(x.period[3])} · Khung ${safe(x.frame[0])} v${x.source}</p><p>${safe(kind)} · Tối đa ${max} × trọng số ${w} = ${val(max*w)} điểm</p>
 <section>Giá trị kê khai ${val(x.input)} · Điểm tự chấm ${val(x.self)} · Điểm duyệt ${val(x.points)}<p>Giải trình · ${safe(x.note||'—')}</p><p>Mã minh chứng · ${safe(x.proof||'—')}</p><p>Ý kiến xử lý · ${safe(x.review||'—')}</p></section>
 <form id="evalForm" class="editWork">${unit||review?`<label>Giá trị ${review?'thẩm định':'kê khai'} (0–${limit})<input type="number" name="value" step="${kind==='Đạt / chưa đạt'?'1':'any'}" min="0" max="${limit}" value="${x.input??''}"></label><b id="previewScore"></b>`:''}
 ${unit?`<label>Mã minh chứng trong hồ sơ (không nhập đường dẫn)<input name="proof" maxlength="400" value="${safe(x.proof||'')}"></label>`:''}
 ${unit||review||admin?`<label>${unit?'Giải trình':'Ý kiến và lý do'}<textarea name="note" maxlength="2000">${unit?safe(x.note||''):''}</textarea></label>`:''}
 ${admin&&x.state!=='approved'?`<label>Gia hạn riêng mã này<input type="date" name="due" min="${x.period[3]}"></label><label>Chuyên viên<select name="reviewer">${options('reviewer',x.reviewer)}</select></label>`:''}
 <div class="row">${(unit?['draft','submit']:review?['return','approve']:admin?x.state==='approved'?['reopen']:['extend','assign']:[]).map(k=>`<button value="${k}" ${k==='approve'||k==='submit'?'class="go"':''}>${verbs[k]}</button>`).join('')}</div></form>
 <details><summary>Lịch sử xử lý · ${x.log.length}</summary>${table(['Lúc','Người thực hiện','Thao tác','Đầu vào','Điểm','Ý kiến','Minh chứng'],x.log.map(z=>[timeVN(z.at),safe(z.by),verbs[z.op],val(z.input),val(z.score),safe(z.note||''),safe(z.proof||'')]))}</details>`)
 const form=$('evalForm'),field=form.elements.value
 if(field){field.oninput=()=>{const n=field.valueAsNumber;$('previewScore').textContent=field.checkValidity()&&Number.isFinite(n)?'Điểm quy đổi '+val(w*(kind==='Tỷ lệ %'?n*max/100:kind==='Đạt / chưa đạt'?n*max:n)):'Nhập giá trị hợp lệ'};field.oninput()}
 form.onsubmit=e=>{
 e.preventDefault();const op=e.submitter?.value
 if(!op)return
 const data=Object.fromEntries(new FormData(form))
 if(['submit','draft','approve'].includes(op)){if(data.value==='')return alert('Nhập giá trị.');data.value=Number(data.value)}else delete data.value
 if(op==='draft'||confirm(verbs[op]+' hồ sơ '+code+'?'))call(op,{...base,...data,author:x.author})
 }
 }
 function excel(){
 const rows=list.map(x=>[...x.period,...x.frame.slice(1),x.agency,labels[x.state],x.input??'',x.self??'',x.finalInput??'',x.points??'',ceiling(x),x.note||'',x.proof||'',x.review||''])
 writeSheets([['Tổng hợp',[h,...rollup()]],['Chi tiết',[['Năm','Kỳ','Khung','Hạn','Mã','Tên','Tối đa gốc','Trọng số','Công thức','Đơn vị','Trạng thái','Đầu vào','Tự chấm','Đầu vào duyệt','Điểm duyệt','Tối đa','Giải trình','Minh chứng','Ý kiến'],...rows]]],'Danh-gia-DTI.xlsx')
 }
 function word(){DTICommon.report(['BÁO CÁO ĐÁNH GIÁ DTI',JSON.parse(periodId).join(' · '),'Theo bộ lọc hiện tại',h.join(' | '),...rollup().map(x=>x.join(' | ')),...list.map(x=>x.frame[1]+' · '+x.frame[2]+' · '+x.agency+' · '+labels[x.state]+' · Tự chấm '+val(x.self)+' · Duyệt '+val(x.points)+' / '+val(ceiling(x)))],todayVN())}
 function json(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'dti-assessment-1',rows:list},null,2)],{type:'application/json'}));a.download='Ho-so-DTI.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
 return {call,board,start,assign,repeat,edit,search,excel,word,json,select(i){periodId=key(periods[i]);filter='';query='';board()}}
})()


const Hub=(()=>{
const M=DTIData,seed=M.orig(packs,items,base25),local=location.pathname.startsWith('/workspace/')
let state,d,t='national',q='',dirty=false,view=[],publishedRev=0
const titles={national:'Xếp hạng',frame:'Khung chỉ số',self:'Điểm tự chấm',units:'Đơn vị',periods:'Kỳ đánh giá'}
const button=(label,fn,cl='')=>`<button type="button" class="${cl}" onclick="Hub.${fn}">${label}</button>`
const report=e=>alert(e.message.includes('CONFLICT')?'Dữ liệu đã thay đổi. Xuất JSON bản đang sửa trước khi tải lại.':e.message.includes('FORBIDDEN')?'Cần đăng nhập quản trị viên.':e.message)
async function api(op,payload={}){
 if(local){
 const res=await fetch('/api/catalog',{method:'POST',headers:{'X-DTI':'1','Content-Type':'application/json'},body:JSON.stringify({op,payload})})
 const v=await res.json();if(!res.ok)throw Error(v.error);return v
 }
 if(!client)throw Error('Chưa kết nối Supabase.')
 const {data,error}=await client.rpc('dti_catalog',{op,payload})
 if(error)throw Error(error.message)
 return data
}
async function refresh(){
 try{
 const source=await api('dashboard')
 const next=M.check({...seed,...source},seed,true)
 const fresh=M.series(next,packs)
 if(fresh.slice(0,4).some((v,i)=>v.year!==seed.national[[0,63,126,189][i]][0]||v.scope!==[63,63,63,34][i]))throw Error('Phạm vi không được hỗ trợ')
 fresh.forEach((p,i)=>{if(packs[i])Object.assign(packs[i],p);else packs.push(p)})
 packs.length=fresh.length
 for(const k of Object.keys(base25))delete base25[k]
 Object.assign(base25,M.scores(next));evidence25=Object.values(base25).reduce((n,x)=>n+x[1],0)
 for(const [id,gain] of Object.entries(fixed))if(gain>gap25(items.find(x=>x.id===id))){saveError='Mức ghim cũ vượt dư địa mới. Hãy rà soát trước khi lưu.';break}
 const ref=referencePack(),prior=initial.base
 initial.base=ref.data.find(x=>x.name===gl).scores[0]
 if(!revision&&scenario.base===prior)scenario={...scenario,base:initial.base}
 if(!shareMode()&&!$('detail').open&&[0,1,2].includes(page)&&!document.activeElement.matches('input,select,textarea'))draw()
 }catch(e){if(!local||location.hash==='#du-lieu')$('view').insertAdjacentHTML('afterbegin','<p role="status">Đang dùng dữ liệu dự phòng. Chưa tải được bản công bố mới nhất.</p>')}
}
async function open(){
 try{
 const next=await api('read')
 if(dirty&&!confirm('Bỏ các thay đổi chưa lưu và đọc lại bản mới nhất?'))return
 state=next;d=structuredClone(state.body);M.check(d,seed);dirty=false;q='';publishedRev=next.history.find(x=>x.published)?.rev
 if(!$('detail').open)showModal('<div></div>')
 $('detail').classList.add('hub');$('detail').oncancel=e=>{if(dirty&&!confirm('Bỏ bản chưa lưu?'))e.preventDefault();else dirty=false};$('detail').onclose=()=>{$('detail').classList.remove('hub');$('detail').onclose=null;$('detail').oncancel=null}
 paint()
 if(!local){const {data}=await client.rpc('dti_backup_status');if(data?.at&&$('hubRows'))$('hubRows').insertAdjacentHTML('beforebegin','<small>Bản sao trên máy chủ gần nhất · '+timeVN(data.at)+' · '+data.copies+' bản</small>')}
 }catch(e){report(e)}
}
function paint(){
 $('detail').innerHTML=`<div class="row"><div><small>${local?'NỘI BỘ · SQLITE':'DÙNG CHUNG · POSTGRESQL'}　/　v${state.rev} · Đã công bố v${publishedRev}</small><h2>Trung tâm quản trị dữ liệu</h2></div>${button('Đóng','close()')}</div>
 <div class="row">${Object.entries(titles).map(([k,n])=>button(n+' · '+d[k].length,`tab('${k}')`,k===t?'go':'')).join('')}${button('Lịch sử và thùng rác','history()')}</div>
 <section><div class="row"><input type="search" placeholder="Tìm trong bảng…" value="${safe(q)}" oninput="Hub.filter(this.value)">${button('＋ Thêm dòng','edit(-1)')}${t==='frame'?button('Nhân bản khung','copy()'):''}
 ${button('Nhập Excel / CSV',`pick('sheet')`)}${button('Xuất Excel','excel()')}${button('Kiểm tra','verify()')}</div><small>${t==='national'?'Điểm từ 0 đến 1. Nhập đủ điểm và hạng theo nguồn công bố. Dùng tệp Excel xuất ra làm mẫu. Từ 2025 áp dụng 34 địa phương.':t==='frame'?'Bảo vệ khung gốc. Công thức thử gồm Điểm trực tiếp, Tỷ lệ %, Đạt / chưa đạt (1 hoặc 0).':t==='self'?'Điểm là giá trị đầu vào theo công thức của khung. Chỉ điền số lượng minh chứng.':'Dữ liệu danh mục chỉ dành cho quản trị viên.'}</small><div id="hubRows"></div></section>
 <div class="row">${button('Xuất JSON','json()')}${button('Gói chuyển đổi ZIP','zip()')}${button('Nhập JSON',`pick('json')`)}${button('Đọc lại','open()')}<input hidden id="hubFile" type="file" onchange="Hub.load(this.files[0])"></div>
 <small>JSON và ZIP gồm 5 bảng đang mở, không chứa tài khoản, tệp hay nhật ký. Chỉ bảng xếp hạng, điểm và số lượng minh chứng của khung gốc 2025 được đưa lên Dashboard khi công bố.</small>
 <div class="row hubbar"><b>${dirty?'Có thay đổi chưa lưu':'Đã tải v'+state.rev}</b>${button('Lưu nháp',`save('save')`)}${button('Duyệt và công bố',`save('publish')`,'go')}</div>`
 filter(q)
}
function filter(v){
 q=v;view=d[t].map((x,i)=>({x,i})).filter(({x})=>norm(x.join(' ')).includes(norm(v.trim())))
 let extra=''
 if(t==='self'){
 const totals=new Map()
 for(const {x:[yr,ver,code,value]} of view){
 const r=d.frame.find(y=>y[0]===ver&&y[1]===code),a=yr+' · '+ver,z=totals.get(a)||[0,0]
 z[0]+=r[4]*(r[5]==='Điểm trực tiếp'?value:r[3]*value/(r[5]==='Tỷ lệ %'?100:1));z[1]+=r[3]*r[4];totals.set(a,z)
 }
 extra=[...totals].map(([n,z])=>safe(n)+' · '+f(z[0],2)+' / '+f(z[1],2)).join('　')
 }
 $('hubRows').innerHTML='<p>'+view.length+' dòng　'+extra+'</p>'+table(['Thao tác',...M.fields[t]],view.map(({x,i})=>[t==='frame'&&x[0]==='DTI-2025'?'Khung gốc':button('Sửa',`edit(${i})`)+button('Xóa',`remove(${i})`),...x.map(safe)]))
}
function change(v){
 M.check(v,seed);d=v;dirty=true;paint()
}
function edit(i){
 const x=d[t][i]||[]
 $('detail').innerHTML=`<h2>${titles[t]} · ${i<0?'Thêm mới':'Chỉnh sửa'}</h2><form id="hubForm"><div class="hubgrid">${M.fields[t].map((n,j)=>`<label>${safe(n)}<input required maxlength="1000" name="c${j}" value="${safe(x[j]??'')}" ${t==='periods'&&j===3?'type="date"':''}></label>`).join('')}</div><div class="row"><button class="go">Áp dụng vào bản nháp</button>${button('Hủy','paint()')}</div></form>`
 $('hubForm').onsubmit=e=>{e.preventDefault();try{const v=structuredClone(d);v[t][i<0?v[t].length:i]=cast([...new FormData(e.target).values()]);change(v)}catch(e){report(e)}}
}
function cast(a){return M.fields[t].map((_,j)=>{
 const v=String(a[j]??'').trim()
 if(!v)throw Error('Thiếu '+M.fields[t][j])
 return (t==='national'?j!==2:t==='frame'?[3,4].includes(j):t==='self'?[0,3,4].includes(j):t==='periods'&&j===0)?Number(v.replace(',','.')):v
})}
function remove(i){
 if(!confirm('Xóa khỏi bản nháp? Sau khi lưu có thể khôi phục từ phiên bản cũ.'))return
 const v=structuredClone(d);v[t].splice(i,1);try{change(v)}catch(e){report(e)}
}
function copy(){
 const from=prompt('Phiên bản nguồn','DTI-2025'),name=prompt('Tên phiên bản mới')
 if(!from||!name)return
 const v=structuredClone(d),a=d.frame.filter(x=>x[0]===from)
 if(!a.length)return alert('Không tìm thấy khung.')
 v.frame.push(...a.map(x=>[name,...x.slice(1)]));q=name;try{change(v)}catch(e){report(e)}
}
let mode
function pick(kind){mode=kind;const el=$('hubFile');el.accept=kind==='sheet'?'.xlsx,.csv':'.json';el.value='';el.click()}
function delta(a,b){
 return Object.keys(titles).map(k=>{
 const left=new Map(a[k].map(x=>[M.key(k,x),JSON.stringify(x)])),right=new Map(b[k].map(x=>[M.key(k,x),JSON.stringify(x)]))
 const plus=[...right.keys()].filter(i=>!left.has(i)).length,edit=[...right].filter(([i,x])=>left.has(i)&&left.get(i)!==x).length
 return titles[k]+'　+'+plus+'　sửa '+edit+'　xóa '+(left.size+plus-right.size)
 }).join('\n')
}
async function load(file){
 if(!file)return
 try{
 if(file.size>5000000)throw Error('Tệp vượt 5 MB.')
 let v=structuredClone(d)
 if(mode==='json')v=JSON.parse(await file.text())
 else{
 const [headers,...rows]=await readRows(file,'hub')
 if(!rows.length||rows.length>5000)throw Error('Cần từ 1 đến 5.000 dòng.')
 const names=Array.from(headers,cleanHead),cols=M.fields[t].map(s=>names.indexOf(cleanHead(s)))
 if(cols.includes(-1)||new Set(names).size!==names.length)throw Error('Sai hoặc trùng cột. Xuất Excel để lấy mẫu.')
 const map=new Map(v[t].map(x=>[M.key(t,x),x])),seen=new Set()
 rows.forEach((x,i)=>{const a=cast(cols.map(j=>x[j])),id=M.key(t,a);if(seen.has(id))throw Error('Trùng khóa tại dòng '+(i+2));seen.add(id);map.set(id,a)})
 v[t]=[...map.values()]
 }
 M.check(v,seed)
 if(confirm(delta(d,v)+'\nÁp dụng vào bản nháp?'))change(v)
 }catch(e){report(e)}
}
function download(data,n){
 const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download='DTI-v'+state.rev+n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),15000)
}
async function zip(){
 const z=new JSZip();z.file('data.json',JSON.stringify(d,null,2))
 const escape=v=>'"'+(typeof v==='string'&&/^[=+\-@]/.test(v)?"'":'')+String(v).replaceAll('"','""')+'"'
 for(const k in titles)z.file(k+'.csv','\uFEFF'+[M.fields[k],...d[k]].map(x=>x.map(escape).join(',')).join('\r\n'))
 z.file('schema.json',JSON.stringify({format:d.format,fields:M.fields,source:local?'sqlite':'postgres',revision:state.rev,draft:dirty,exported:new Date().toISOString()},null,2))
 download(await z.generateAsync({type:'blob',compression:'DEFLATE'}),'.zip')
}
async function save(op){
 try{
 M.check(d,seed,op==='publish')
 const note=prompt(delta(state.body,d)+'\n'+(op==='publish'?'Công bố '+(local?'trong hệ thống nội bộ':'trên Internet')+' các điểm, hạng và số lượng minh chứng. ':'Lưu riêng bản nháp. ')+'Nhập lý do:')
 if(!note?.trim())return
 const next=await api(op,{rev:state.rev,body:d,note})
 state=next;dirty=false;publishedRev=next.history.find(x=>x.published)?.rev;paint()
 if(op==='publish'){await refresh();alert('Đã công bố. Tải lại các trang đang mở để nhận bản mới.')}
 }catch(e){report(e)}
}
function historyView(){
 $('detail').innerHTML=button('Quay lại','paint()')+'<h2>Lịch sử và thùng rác</h2><p>So sánh với bản đang mở. Có thể lấy lại các dòng đã xóa hoặc toàn bộ phiên bản vào bản nháp.</p>'+table(['Bản','Thời điểm','Người lưu','Ghi chú','Trạng thái',''],state.history.map(h=>[h.rev,timeVN(h.stamped),safe(h.actor),safe(h.note),h.published?'Công bố':'Nháp',button('So sánh',`restore(${h.rev})`)]))
}
async function restore(rev){
 try{
 const v=M.check(await api('version',{rev}),seed)
 const deleted=[]
 for(const k in titles){const keys=new Set(d[k].map(x=>M.key(k,x)));for(const row of v[k])if(!keys.has(M.key(k,row)))deleted.push([k,row])}
 $('detail').innerHTML=button('Quay lại','history()')+`<h2>So với v${rev}</h2><pre>${safe(delta(v,d))}</pre><button id="allBack">Khôi phục toàn bộ vào nháp</button>`+table(['Bảng','Dòng đã xóa',''],deleted.map(([k,row],i)=>[titles[k],safe(row.join(' · ')),`<button data-back="${i}">Lấy lại</button>`]))
 $('allBack').onclick=()=>{if(confirm('Thay toàn bộ bản nháp?'))change(v)}
 $('detail').querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>{const [k,row]=deleted[b.dataset.back],x=structuredClone(d);x[k].push(row);try{change(x)}catch(e){report(e)}})
 }catch(e){report(e)}
}
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}})
return {open,refresh,paint,filter,edit,remove,copy,load,pick,zip,save,restore,history:historyView,tab(k){t=k;q='';paint()},close(){if(!dirty||confirm('Bỏ bản chưa lưu?')){dirty=false;$('detail').close()}},verify(){try{M.check(d,seed,true);alert('Đủ dữ liệu theo cấu trúc. Hãy đối chiếu điểm và thứ hạng với nguồn công bố.')}catch(e){report(e)}},excel(){writeSheets([['Dữ liệu',[M.fields[t],...view.map(x=>x.x)]]],t+'.xlsx')},json(){download(new Blob([JSON.stringify(d,null,2)]),'.json')}}
})()
async function evidenceVault(code){
 const user=identity
 const storage=client.storage.from('dti-private-26')
 const canWrite=['admin','unit'].includes(cloud.role)&&cloud.jobs.find(x=>x.job.id===code)?.review?.state!=='approved'
 showModal(`<button onclick="$('detail').close()">Đóng</button><h2>Minh chứng riêng · ${safe(code)}</h2><p>Chỉ đưa tài liệu được phép lưu trên dịch vụ đám mây. Quyền xem của đơn vị đi theo phân công hiện tại của chỉ số. Không tải hồ sơ mật, thông tin cá nhân hoặc tệp nội bộ chưa được duyệt.</p>
 ${canWrite?'<label>PDF, PNG, JPEG · tối đa 5 MB<input type="file" id="proofFile" accept=".pdf,.png,.jpg,.jpeg"></label><button class="go" id="uploadProof">Tải lên kho riêng</button>':''}
 <p id="proofInfo">Đang đọc danh sách…</p><div id="proofList"></div>`)
 const box=$('proofList'),info=$('proofInfo')
 async function list(){
 let files=[]
 for(;;){
 const {data,error}=await storage.list(code,{limit:100,offset:files.length,sortBy:{column:'created_at',order:'desc'}})
 if(error){info.textContent='Không đọc được kho riêng.';return}
 files.push(...data);if(data.length<100)break
 }
 if(identity!==user)return
 info.textContent=files.length+' tệp. Dùng tên tệp làm mã tham chiếu khi kê khai.'
 box.innerHTML=table(['Ngày tải','Mã tệp',''],files.map((x,i)=>[timeVN(x.created_at),safe(x.name),`<button data-get="${i}">Tải về</button>`]))
 box.querySelectorAll('[data-get]').forEach(b=>b.onclick=async()=>{
 const name=files[b.dataset.get].name
 const {data,error}=await storage.download(code+'/'+name)
 if(error||identity!==user)return alert('Không thể tải tệp.')
 const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000)
 })
 }
 if(canWrite)$('uploadProof').onclick=async e=>{
 const file=$('proofFile').files[0],ext={'image/jpeg':'jpg','image/png':'png','application/pdf':'pdf'}[file?.type]
 if(!ext||!file.size||file.size>5242880)return alert('Kiểm tra định dạng và kích thước.')
 if(!confirm('Xác nhận tệp được phép lưu trên Supabase cho mã '+code+'? Không thể xóa tệp từ màn hình này.'))return
 e.target.disabled=true
 try{
 const {error}=await storage.upload(code+'/'+crypto.randomUUID()+'.'+ext,file,{upsert:false})
 if(error)throw error
 await list()
 }catch{info.textContent='Chưa tải lên được. Kiểm tra quyền, mạng và dung lượng.'}finally{e.target.disabled=false}
 }
 await list()
}


const previousPlansKey=planKey+'.otherPlans'
function otherPlans(){
 try{const a=JSON.parse(localStorage.getItem(previousPlansKey)||'[]');return a.filter(validatePlan)}catch{return []}
}
function otherPlansUI(){
 const a=otherPlans()
 if(!a.length)return ''
 return `<section><h2>Kế hoạch giữ riêng khi chuyển địa chỉ</h2><p>Chọn bản cần xem. Hệ thống sẽ giữ lại kế hoạch đang dùng trước khi chuyển.</p>${a.map((x,i)=>`<button onclick="switchPrevious(${i})">Top ${x.scenario.target} · ${safe(timeVN(x.updated))} · ${Object.keys(x.progress).length} báo cáo</button>`).join('')}</section>`
}
function switchPrevious(i){
 if(!confirm('Đổi kế hoạch đang xem và giữ lại bản hiện tại?'))return
 try{
 const a=otherPlans(),v=a[i],old=localStorage.getItem(planKey)
 if(!v||old!==revision||!old||!validatePlan(JSON.parse(old)))throw Error()
 if(!a.some(x=>JSON.stringify(x)===old))a.push(JSON.parse(old))
 localStorage.setItem(previousPlansKey,JSON.stringify(a))
 localStorage.setItem(planKey,JSON.stringify(v))
 location.replace(location.pathname+'?kehoach=1#ke-hoach')
 }catch{alert('Không đổi được bản lưu. Hãy tải lại và kiểm tra dung lượng.')}
}
async function moveDTI(){
 const src='https://mr52114.github.io/dti-public/',dst='https://dtigialai.github.io/'
 const part=location.hash.slice(1).split('.'),mode=part[0],id=part[1].slice(0,20),slot='dti.move.'+id
 const here=location.origin+location.pathname
 history.replaceState(null,'',location.pathname)
 const view=$('view'),te=new TextEncoder(),td=new TextDecoder(),subtle=crypto.subtle
 const enc=x=>{const v=new Uint8Array(x);let t='';for(let i=0;i<v.length;i+=8192)t+=String.fromCharCode(...v.subarray(i,i+8192));return btoa(t).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')}
 const dec=x=>Uint8Array.from(atob(x.replaceAll('-','+').replaceAll('_','/')),v=>v.charCodeAt(0))
 const requireOK=x=>{if(!x)throw Error()}
 const notify=(out)=>{
 view.innerHTML='<section><h2>Chuyển bản lưu DTI Gia Lai</h2><p role="status"></p><a href="'+here+'">Mở hệ thống DTI</a></section>'
 view.querySelector('p').textContent=out
 }
 function receipt(info){
 if(!/^[a-f0-9]{20}$/.test(id))return
 const a=document.createElement('a')
 a.download='DTI-check-'+id+'.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify(info)],{type:'application/json'}));a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),15000)
 }
 try{
 requireOK(enc(await subtle.digest('SHA-256',te.encode(part[1])))==='wY4AkN2FX6kIm1zy3YZnBP_kWgZVk2cahMx7jytUKHc');requireOK(window.top===window.self&&!window.opener&&/^[a-f0-9]{20}$/.test(id))
 notify('Đang đối chiếu dữ liệu lưu trên máy…')
 if(mode==='moveDTI'&&here===dst){
 const pair=await subtle.generateKey({name:'RSA-OAEP',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['wrapKey','unwrapKey'])
 const pub=enc(await subtle.exportKey('spki',pair.publicKey))
 sessionStorage.setItem(slot,JSON.stringify([Date.now(),enc(await subtle.exportKey('pkcs8',pair.privateKey))]))
 location.replace(src+'?move=5#sendDTI.'+part[1]+'.'+pub)
 return
 }
 if(mode==='sendDTI'&&here===src){
 const snapshot={plan:localStorage.getItem(planKey),cases:localStorage.getItem(storeKey)}
 const data=te.encode(JSON.stringify(snapshot));requireOK(data.length<1100000)
 const pub=await subtle.importKey('spki',dec(part[2]),{name:'RSA-OAEP',hash:'SHA-256'},false,['wrapKey'])
 const k=await subtle.generateKey({name:'AES-GCM',length:256},true,['encrypt'])
 const iv=crypto.getRandomValues(new Uint8Array(12)),sealed=await subtle.encrypt({name:'AES-GCM',iv},k,data)
 const wrap=await subtle.wrapKey('raw',k,pub,'RSA-OAEP')
 location.replace(dst+'?move=5#receiveDTI.'+part[1]+'.'+enc(wrap)+'.'+enc(iv)+'.'+enc(sealed))
 return
 }
 requireOK(mode==='receiveDTI'&&here===dst)
 const [at,secret]=JSON.parse(sessionStorage.getItem(slot))
 sessionStorage.removeItem(slot)
 requireOK(Date.now()-at<120000)
 const privateKey=await subtle.importKey('pkcs8',dec(secret),{name:'RSA-OAEP',hash:'SHA-256'},false,['unwrapKey'])
 const k=await subtle.unwrapKey('raw',dec(part[2]),privateKey,'RSA-OAEP','AES-GCM',false,['decrypt'])
 const data=JSON.parse(td.decode(await subtle.decrypt({name:'AES-GCM',iv:dec(part[3])},k,dec(part[4]))))
 const rawPlan=localStorage.getItem(planKey),rawList=localStorage.getItem(storeKey),rawOld=localStorage.getItem(previousPlansKey)
 const plan=JSON.parse(data.plan),source=JSON.parse(data.cases||'[]'),cases=JSON.parse(rawList||'[]'),others=JSON.parse(rawOld||'[]')
 requireOK(!data.plan||validatePlan(plan)&&Number.isFinite(plan.updated))
 requireOK(Array.isArray(source)&&source.every(validCase)&&Array.isArray(cases)&&cases.every(validCase)&&Array.isArray(others)&&others.every(validatePlan))
 const writes=[],before=cases.length,seen=new Map()
 for(const c of source){
 const key=JSON.stringify(c),n=(seen.get(key)||0)+1;seen.set(key,n)
 if(cases.filter(x=>JSON.stringify(x)===key).length<n)cases.push(c)
 }
 if(cases.length>before)writes.push([storeKey,rawList,JSON.stringify(cases)])
 let status='none'
 if(data.plan){
 if(!rawPlan){writes.push([planKey,null,data.plan]);status='copied'}
 else if(rawPlan===data.plan)status='same'
 else{
 if(!others.some(o=>JSON.stringify(o)===JSON.stringify(plan)))writes.push([previousPlansKey,rawOld,JSON.stringify([...others,plan])])
 status='separate'
 }
 }
 const done=[]
 try{
 for(const [key,old,v] of writes){requireOK(localStorage.getItem(key)===old);localStorage.setItem(key,v);done.push([key,old,v])}
 for(const [key,old,v] of writes)requireOK(localStorage.getItem(key)===v)
 const actual=JSON.parse(localStorage.getItem(storeKey)||'[]')
 for(const [text,n] of seen)requireOK(actual.filter(x=>JSON.stringify(x)===text).length>=n)
 if(plan)requireOK(status==='separate'?otherPlans().some(o=>JSON.stringify(o)===JSON.stringify(plan)):localStorage.getItem(planKey)===data.plan)
 }catch(e){for(const [key,old,v] of done.reverse())if(localStorage.getItem(key)===v){if(old===null)localStorage.removeItem(key);else localStorage.setItem(key,old)}throw e}
 const info={ok:true,plan:status,oldScenarios:source.length,added:cases.length-before,total:cases.length,edits:plan?Object.keys(plan.edits).length:0,progress:plan?Object.keys(plan.progress).length:0}
 notify(({none:'Không có kế hoạch lưu ở địa chỉ cũ.',copied:'Đã chuyển kế hoạch.',same:'Kế hoạch ở hai địa chỉ đã giống nhau.',separate:'Đã giữ riêng kế hoạch cũ ở Quản trị và báo cáo.'})[status]+' Đã đối chiếu '+source.length+' kịch bản, thêm '+info.added+'. Dữ liệu gốc được giữ nguyên.')
 receipt(info)
 }catch{notify('Không thể xác nhận chuyển bản lưu. Hãy giữ bản gốc và dùng chức năng xuất, nhập trong Quản trị và báo cáo.');receipt({ok:false,stage:mode})}
}


if(/^#(moveDTI|sendDTI|receiveDTI)\./.test(location.hash))moveDTI();else{

restoreWorking()
window.addEventListener('hashchange',loadSection)
loadSection()

reopenDraft()

initShared().then(async()=>{await Hub.refresh();if(location.pathname.startsWith('/workspace/')){if(location.hash==='#du-lieu')await Hub.open();if(location.hash==='#danh-gia')await Assessment.call()}})

}
