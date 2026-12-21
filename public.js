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
function overview(){
let a=at(3),b=at(2),c=at(2,bd),avg=packs[3].data.reduce((s,x)=>s+x.scores[0],0)/34
return hero('Chỉ số chuyển đổi số Gia Lai','Tra cứu kết quả 2022–2024 và thử các phương án cải thiện thứ hạng năm 2026.')+stats([['Gia Lai · 34 tỉnh',f(a.scores[0]),'2024 • Hạng '+a.rank[0]+'/34'],['Trung bình 34 tỉnh',f(avg),'Năm 2024'],['Gia Lai · 63 tỉnh',f(b.scores[0]),'2024 • Hạng '+b.rank[0]+'/63'],['Bình Định · 63 tỉnh',f(c.scores[0]),'2024 • Hạng '+c.rank[0]+'/63']])+
'<div class="dual"><section><h2>Diễn biến DTI tổng thể</h2><small>Cùng phạm vi 63 tỉnh, thành trước hợp nhất</small>'+chart(0)+'<button onclick="go(1)">So sánh từng chỉ số →</button></section><section><div class="row"><h2>Gia Lai theo 8 nhóm</h2><small>2024 · 34 tỉnh</small></div>'+groups.map((g,i)=>'<div class="row"><span>'+g.name+'</span><b>'+f(a.scores[i+1])+'</b></div>'+bar(a.scores[i+1],i>4?'#00877b':'#2064c5')).join('')+'</section></div><section><h2>Phạm vi dữ liệu</h2>Hai bảng năm 2024 phản ánh địa giới khác nhau. Bảng 34 tỉnh sử dụng kết quả quy đổi sau hợp nhất. Không coi chênh lệch giữa hai bảng là mức tăng trưởng theo thời gian.<div class="quick"><button onclick="go(2)">Xếp hạng toàn quốc</button><button class="go" onclick="go(3)">Thử mục tiêu 2026 →</button></div></section>'
}
function compare(){
let a=at(start,place),b=at(end,place),moves=groups.map((g,i)=>({g,d:b.scores[i+1]-a.scores[i+1]})).sort((x,y)=>y.d-x.d)
return hero('Gia Lai và Bình Định','Đối chiếu cùng phạm vi 63 tỉnh, thành. Chọn chỉ số để cập nhật biểu đồ.')+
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
return hero('Dự báo thứ hạng 2026','Kịch bản tham khảo dựa trên bảng quy đổi 34 tỉnh năm 2024. Không phải kết quả đánh giá chính thức.')+
'<section><h2>Thiết lập giả định cho Gia Lai</h2><div class="quick">'+[5,10,15,20].map(t=>'<button aria-pressed="'+(scenario.target===t)+'" onclick="scenario.target='+t+';draw()">Top '+t+'</button>').join('')+'</div><form class="row filters" onsubmit="event.preventDefault();calculate(this)">'+fields.map(([n,l,a,b,s])=>'<label>'+l+'<input name="'+n+'" type="number" required min="'+a+'" max="'+b+'" step="'+s+'" value="'+scenario[n]+'"></label>').join('')+'<button class="go">Phân tích mục tiêu</button></form><small>Mỗi điểm cải thiện giả định tương ứng 0,001 DTI khi được ghi nhận 100%. Các tỉnh khác cùng thay đổi theo tham số đã nhập. Để vượt hạng đồng điểm, mô hình cộng 0,0001 vào ngưỡng đối thủ.</small></section>'+result()+
'<section><h2>Ước tính DTI 2025 theo địa giới 63 tỉnh</h2><p>Thử kéo dài xu hướng tuyến tính 2022–2024 thêm một năm, giới hạn kết quả trong khoảng 0–1. Bảng này chỉ minh họa phương pháp và không dùng để tính hạng 2026.</p>'+table(['Địa phương','2022','2023','2024','Ước tính 2025'],names.map(n=>{let v=years.map((_,i)=>score(i,n,0));return [n,...v.map(x=>f(x)),f(Math.max(0,Math.min(1,v.reduce((a,b)=>a+b)/3+v[2]-v[0])))]}))+'</section>'
}
function calculate(form){scenario=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,+v]));draw()}
function compute(){
const {base,rate,margin,shift,target}=scenario
let other=packs[3].data.filter(x=>x.name!==gl).map(x=>Math.round(10000*Math.max(0,Math.min(1,x.scores[0]+shift)))).sort((a,b)=>b-a)
let goal=(target===34?0:other[target-1]+1)+Math.round(margin*10000),origin=Math.round(base*10000)
let need=Math.max(0,Math.ceil((goal-origin)*1000/rate-1e-8))
plan=items.map(i=>({...i,room:Math.floor(i.max*100*(1-at(3).scores[+i.group])+1e-7),gain:0}))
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
'<p>Quy ước mức nền của mỗi tiêu chí bằng điểm tối đa nhân với DTI nhóm tương ứng năm 2024. Phần cần tăng được chia theo dư địa còn lại. Đây là phân bổ tham khảo, cần kiểm tra quy tắc chấm thực tế của từng tiêu chí.</p>'+table(['Nhóm','Mức tối đa','Điểm tăng đề xuất'],groups.map(g=>[g.name,g.max,f(plan.filter(i=>i.group===g.id).reduce((a,b)=>a+b.gain,0)/100,2)]))+'</section>'
}
const columns=['Mã','Chỉ số','Điểm tăng','Giải pháp','Chủ trì dự kiến','Phối hợp','Sản phẩm','Hạn dự kiến']
function rows(){return plan.map(i=>[i.id,i.name,i.gain/100,i.action,i.lead,i.partners,i.product,new Date(Date.UTC(2026,0,1)+Math.floor((Date.parse(cutoff)-Date.UTC(2026,0,1))*[0,.4,.7,1][i.phase])).toISOString().slice(0,10)])}
function tasks(){
let r=compute()
return hero('Kế hoạch cải thiện DTI','Dự thảo mô phỏng cho Gia Lai, mục tiêu Top '+scenario.target+' năm 2026. Các cơ quan và thời hạn chỉ là gợi ý.')+
'<section><div class="row filters"><button onclick="go(3)">← Sửa mục tiêu</button>'+sel('Nhóm chỉ số',['Cả 8 nhóm',...groups.map(g=>g.name)],focus,'focus=+this.value;draw()')+'<label>Hạn cuối năm 2026<input type="date" required min="2026-01-01" max="2026-12-31" value="'+cutoff+'" onchange="if(this.checkValidity()){cutoff=this.value;draw()}else this.reportValidity()"></label><button class="go" onclick="excel()">Xuất Excel 47 chỉ số</button></div><p>Điểm phân bổ '+f(r.used/100,2)+' trên '+f(r.need/100,2)+' điểm cần tăng. Các mốc đề xuất tính từ 01/01/2026 đến hạn cuối theo tỷ lệ 40%, 70% và 100%. Dòng 0 điểm tăng là nhiệm vụ duy trì.</p><div id="plan">'+table(['Mã','Chỉ số','Giải pháp','Chủ trì dự kiến','Điểm tăng','Thời hạn'],rows().filter(x=>!focus||x[0].startsWith(focus+'.')).map(x=>[x[0],x[1],x[3],x[4],f(x[2],2),x[7]]))+'</div></section>'
}
async function excel(){
let r=compute(),z=new JSZip(),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const ns='http://schemas.openxmlformats.org/',doc=ns+'officeDocument/2006/relationships',ss=ns+'spreadsheetml/2006/main'
const sheets=[['Kịch bản',[['Gia Lai 2026','Dự thảo mô phỏng'],['Hạng mục tiêu',scenario.target],['DTI nền',scenario.base],['Tăng của đối thủ',scenario.shift],['Ghi nhận (%)',scenario.rate],['Biên dự phòng',scenario.margin],['Điểm cần tăng',r.need/100],['Điểm đã phân bổ',r.used/100],['Hạng dự kiến',r.rank],['Dữ liệu','DTI 2024 quy đổi 34 tỉnh. Không dùng điểm kê khai nội bộ.'],['Phương pháp','Mỗi điểm tăng tương ứng 0,001 DTI khi ghi nhận 100%.'],['Phân bổ','Theo điểm tối đa nhân với phần thiếu của DTI nhóm.'],['Lưu ý','Chỉ là đề xuất. Cần rà soát trước khi giao nhiệm vụ.']]],['Phân công',[columns,...rows()]]]
const rel=(t,id,p)=>'<Relationship Id="rId'+id+'" Type="'+doc+'/'+t+'" Target="'+p+'"/>',rels=x=>'<Relationships xmlns="'+ns+'package/2006/relationships">'+x+'</Relationships>'
z.file('[Content_Types].xml','<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'+sheets.map((_,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>')
z.file('_rels/.rels',rels(rel('officeDocument',1,'xl/workbook.xml')))
z.file('xl/workbook.xml','<workbook xmlns="'+ss+'" xmlns:r="'+doc+'"><sheets>'+sheets.map(([n],i)=>'<sheet name="'+n+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>')
z.file('xl/_rels/workbook.xml.rels',rels(sheets.map((_,i)=>rel('worksheet',i+1,'worksheets/sheet'+(i+1)+'.xml')).join('')))
sheets.forEach(([,lines],i)=>z.file('xl/worksheets/sheet'+(i+1)+'.xml','<worksheet xmlns="'+ss+'"><cols>'+(i?[10,65,16,85,38,58,60,19]:[28,82]).map((v,j)=>'<col min="'+(j+1)+'" max="'+(j+1)+'" width="'+v+'" customWidth="1"/>').join('')+'</cols><sheetData>'+lines.map((a,k)=>'<row r="'+(k+1)+'">'+a.map((v,j)=>'<c r="'+String.fromCharCode(65+j)+(k+1)+'" '+(typeof v==='number'?'t="n"><v>'+v+'</v>':'t="inlineStr"><is><t>'+esc(v)+'</t></is>')+'</c>').join('')+'</row>').join('')+'</sheetData></worksheet>'))
let a=document.createElement('a');a.href=URL.createObjectURL(await z.generateAsync({type:'blob',compression:'DEFLATE'}));a.download='DTI-Gia-Lai-2026-Top-'+scenario.target+'.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function go(i){page=i;draw();scrollTo(0,0)}
function draw(){
document.querySelector('nav').innerHTML=menu.map((n,i)=>'<button '+(i===page?'class="active" aria-current="page"':'')+' onclick="go('+i+')">'+n+'</button>').join('')
$('view').innerHTML=[overview,compare,rank,forecast,tasks][page]()
if(page===2)ranks()
}
draw()

