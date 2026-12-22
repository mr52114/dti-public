'use strict'
const DTIData=(()=>{
 const scoreNames=['DTI tổng thể','Nhận thức số','Thể chế số','Hạ tầng số','Nhân lực số','An toàn thông tin','Chính quyền số','Kinh tế số','Xã hội số']
 const fields={national:['Năm','Phạm vi','Địa phương',...scoreNames,...scoreNames.map(n=>'Hạng '+n)],frame:['Phiên bản','Mã','Chỉ số','Tối đa','Trọng số','Công thức'],self:['Năm','Phiên bản','Mã','Điểm','Số minh chứng'],units:['Mã đơn vị','Đơn vị'],periods:['Năm','Kỳ','Phiên bản','Hạn']}
 const keys={national:3,frame:2,self:3,units:1,periods:2}
 const key=(t,x)=>JSON.stringify(x.slice(0,keys[t]))
 const str=x=>typeof x==='string'&&x.trim()===x&&x.length>0&&x.length<=1000&&!/[\x00-\x1f<>]/.test(x)
 const num=(x,m)=>Number.isFinite(x)&&x>=0&&x<=m
 const year=x=>Number.isInteger(x)&&x>=2000&&x<=2100
 const orig=(packs,items,base)=>({format:'dti-1',national:packs.flatMap(p=>p.data.map(v=>[p.year,p.data.length,v.name,...v.scores,...v.rank])),frame:items.map(i=>['DTI-2025',i.id,i.name,i.max,1,'Điểm trực tiếp']),self:Object.entries(base).map(([id,[score,count]])=>[2025,'DTI-2025',id,score,count]),units:[...new Set(items.map(i=>i.lead))].map((n,i)=>['DV'+(i+1),n]),periods:[]})
 function check(d,seed,release=false){
 const must=(x,msg)=>{if(!x)throw Error(msg)}
 must(d?.format==='dti-1'&&Object.keys(d).length===6,'Sai cấu trúc gói dữ liệu.')
 for(const t in fields){
 must(Array.isArray(d[t])&&d[t].length<=5000,'Thiếu bảng '+t)
 const seen=new Set()
 d[t].forEach((x,i)=>{
 const note=t+' · dòng '+(i+1)
 must(Array.isArray(x)&&x.length===fields[t].length,note+' sai số cột')
 const id=key(t,x);must(!seen.has(id),note+' trùng khóa '+id);seen.add(id)
 const [a,b,c,e,f,g]=x
 if(t==='national')must(year(a)&&(a>=2025?b===34:seed.national.some(y=>y[0]===a&&y[1]===b))&&seed.national.some(y=>y[1]===b&&y[2]===c)&&x.slice(3,12).every(n=>num(n,1))&&x.slice(12).every(n=>Number.isInteger(n)&&n>0&&n<=b),note+' kiểm tra năm, tên tỉnh, điểm 0–1 và hạng.')
 if(t==='frame')must(str(a)&&str(b)&&str(c)&&num(e,10000)&&e>0&&num(f,10000)&&f>0&&['Điểm trực tiếp','Tỷ lệ %','Đạt / chưa đạt'].includes(g),note+' kiểm tra tên, điểm, trọng số và công thức.')
 if(t==='self'){const r=d.frame.find(v=>v[0]===b&&v[1]===c);must(year(a)&&r&&num(e,r[5]==='Tỷ lệ %'?100:r[5]==='Đạt / chưa đạt'?1:r[3])&&(r[5]!=='Đạt / chưa đạt'||Number.isInteger(e))&&Number.isInteger(f)&&num(f,100000),note+' sai mã hoặc vượt giới hạn.')}
 if(t==='units')must(str(a)&&str(b),note+' thiếu mã hoặc tên.')
 if(t==='periods')must(year(a)&&str(b)&&d.frame.some(v=>v[0]===c)&&/^\d{4}-\d\d-\d\d$/.test(e)&&Number.isFinite(Date.parse(e))&&new Date(e).toISOString().startsWith(e),note+' kiểm tra kỳ, phiên bản và ngày hạn.')
 })
 }
 for(const x of seed.frame)must(d.frame.some(y=>x.every((v,i)=>v===y[i])),'Khung gốc được bảo vệ. Hãy nhân bản để sửa.')
 must(d.frame.filter(x=>x[0]==='DTI-2025').length===seed.frame.length,'Không thêm mã vào khung gốc.')
 if(release){
 for(const pair of new Set([...seed.national,...d.national].map(x=>x[0]+','+x[1]))){const [yr,n]=pair.split(',').map(Number);must(d.national.filter(x=>x[0]===yr&&x[1]===n).length===n,'Chưa đủ '+n+' địa phương năm '+yr)}
 must(seed.self.every(x=>d.self.some(y=>key('self',x)===key('self',y))),'Thiếu điểm gốc năm 2025.')
 }
 return d
 }
 function scores(d){return Object.fromEntries(d.self.filter(x=>x[0]===2025&&x[1]==='DTI-2025').map(x=>[x[2],x.slice(3)]))}
 function series(d,meta){
 const list=[]
 for(const [year,n,name,...v] of d.national){
 let p=list.find(x=>x.year===year&&x.scope===n)
 if(!p){p={year,scope:n,label:year+' · '+n+' tỉnh, thành',metrics:meta[0].metrics,data:[]};list.push(p)}
 const row=p.data.length+4;p.data.push({name,scores:v.slice(0,9),rank:v.slice(9),row,rankRow:row})
 }
 return list.sort((a,b)=>a.year-b.year||b.scope-a.scope)
 }
 return {fields,key,orig,check,series,scores}
})()
if(typeof module!=='undefined')module.exports=DTIData
