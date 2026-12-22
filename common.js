'use strict'
window.DTICommon = {
 bins(rows,today){
 const bins=[0,0,0,0],now=Date.parse(today)
 for(const x of rows)if(x.percent<100){const d=(Date.parse(x.due)-now)/86400000;if(d<=15)bins[d<0?0:d<=3?1:d<=7?2:3]++}
 return ['Quá hạn','Hôm nay đến 3 ngày','4–7 ngày','8–15 ngày'].map((n,i)=>[n,bins[i],'Chỉ số chưa xong'])
 },
 async report(lines,today){
 const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const z=new JSZip()
 z.file('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>')
 z.file('_rels/.rels','<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')
 z.file('word/document.xml','<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+lines.map((x,i)=>`<w:p><w:r><w:rPr>${i%3===0?'<w:b/>':''}<w:sz w:val="${i?24:32}"/></w:rPr><w:t>${safe(x.replace(/[\x00-\x1f]/g,' '))}</w:t></w:r></w:p>`).join('')+'</w:body></w:document>')
 const a=document.createElement('a');a.href=URL.createObjectURL(await z.generateAsync({type:'blob'}));a.download='Tien-do-DTI-'+today+'.docx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}

}
