import React,{useEffect,useState} from 'react';
import {exportRecord,columns,exportFailure} from '@/lib/updhanExports';
export default function UpdhanExports({api,selection,filters,total,detail,disabled}){
 const [progress,setProgress]=useState(''),[running,setRunning]=useState(false),[pending,setPending]=useState(null);
 useEffect(()=>setPending(null),[selection,filters,detail]);
 async function run(format,scope){
  if(running)return;
  const expected=scope==='single'?1:scope==='selected'?selection.length:total;
  if(!expected||expected>500){setProgress('Export 1–500 applications at a time. Use filters to narrow the list.');return;}
  setPending(null);
  setRunning(true);setProgress('Preparing export…');let mount;
  try{
   let ids=scope==='single'?[detail.id]:[...selection];
   if(scope==='filtered'){
    ids=[];for(let page=1;ids.length<expected;page++){
     const batch=await api.list({...filters,page});
     if(batch.total!==expected)throw Error('The list changed. Refresh and try the export again.');
     ids.push(...batch.items.map(r=>r.id));if(!batch.items.length)break;
    }
    if(new Set(ids).size!==expected)throw Error('The list changed. Refresh and try the export again.');
   }
   const records=[];
   for(let i=0;i<ids.length;i+=25){const batch=await api.exportBatch(ids.slice(i,i+25));records.push(...batch.items);setProgress(`${records.length}/${ids.length} applications loaded`);}
   const stamp=new Date().toISOString().slice(0,10),filename=scope==='single'?records[0].reference:`Updhan-${stamp}-${records.length}`;
   if(format==='excel'){
    const XLSX=await import('xlsx');const sheet=XLSX.utils.json_to_sheet(records.map(exportRecord));
    // Force literal string cells: applicant content is never an Excel formula.
    for(const [address,cell] of Object.entries(sheet))if(!address.startsWith('!')){cell.t='s';delete cell.f;}
    sheet['!cols']=columns.map(()=>({wch:28}));const book=XLSX.utils.book_new();XLSX.utils.book_append_sheet(book,sheet,'Applications');XLSX.writeFile(book,filename+'.xlsx');
   }else{
    const {toJpeg}=await import('html-to-image');const {jsPDF}=await import('jspdf');const pdf=new jsPDF({unit:'mm',format:'a4',compress:true});
    mount=document.createElement('div');mount.style.cssText='position:fixed;left:-10000px;top:0;width:794px;background:white;color:#173d32;padding:42px;box-sizing:border-box;font:16px "Noto Sans Devanagari","Noto Sans Gujarati","Nirmala UI",sans-serif;';document.body.appendChild(mount);
    await document.fonts.ready;
    let pageCount=0;
    const savePage=async()=>{
     const data=await toJpeg(mount,{pixelRatio:1.7,quality:0.9,backgroundColor:'#ffffff',cacheBust:false,style:{position:"static",left:"auto",top:"auto",margin:"0"}});
     if(pageCount++)pdf.addPage();pdf.addImage(data,'JPEG',0,0,210,mount.scrollHeight*210/794);
    };
    let photoBatch=[];
    for(let i=0;i<records.length;i++){
     if(i%10===0)photoBatch=(await api.exportBatch(ids.slice(i,i+10),true)).items;
     const r=photoBatch[i%10];
     const header=()=>{
      mount.replaceChildren();const title=document.createElement('h1');title.textContent='विजयपताका – उपधान महोत्सव';title.style.cssText='font-size:27px;line-height:1.5;margin:0 0 12px';mount.append(title);
      const subtitle=document.createElement('p');subtitle.textContent=`अचलगढ़, राजस्थान · ${r.reference} · ${r.status}`;mount.append(subtitle);const dates=document.createElement('p');dates.textContent='प्रथम प्रवेश: 25 अप्रैल 2027 · मालारोपण: 12 जून 2027, शनिवार';dates.style.fontSize='13px';mount.append(dates);
     };
     header();
     if(!r.photo?.base64)throw Error(`${r.reference}: Photo unavailable. PDF was not generated.`);
     const image=document.createElement('img');image.src=`data:image/jpeg;base64,${r.photo.base64}`;image.style.cssText='width:144px;height:180px;object-fit:contain;display:block;margin:0 0 18px';await image.decode();mount.append(image);
     const rows=[...Object.entries(exportRecord(r)),['नोट / Note','आवेदन प्राप्ति प्रवेश की स्वीकृति नहीं है। Restricted health details are excluded.']];
     for(const [label,value] of rows){
      const row=document.createElement('div');row.style.cssText='border-bottom:1px solid #d6e1db;padding:9px 0;overflow-wrap:anywhere;line-height:1.6';const strong=document.createElement('strong');strong.textContent=label+': ';row.append(strong,document.createTextNode(value||'—'));mount.append(row);
      if(mount.scrollHeight>1080){row.remove();await savePage();header();mount.append(row);}
     }
     await savePage();setProgress(`${i+1}/${records.length} PDF forms ready`);
    }
    pdf.save(filename+'.pdf');
   }
   setProgress(`${records.length} applications exported. Health details are excluded.`);
  }catch(error){setProgress(exportFailure(error));}finally{mount?.remove();setRunning(false);}
 }
 return <section className="um-panel"><h2>Export applications</h2><p>Excel includes standard application details. PDF includes the completed form and photo. Health details are excluded. All filtered includes up to 500 applications across pages.</p><div className="um-tools">{['excel','pdf'].map(format=><React.Fragment key={format}><button disabled={disabled||running||!detail} onClick={()=>setPending({format,scope:'single',count:1})}>This application · {format.toUpperCase()}</button><button disabled={disabled||running||!selection.length} onClick={()=>setPending({format,scope:'selected',count:selection.length})}>Selected ({selection.length}) · {format.toUpperCase()}</button><button disabled={disabled||running||!total||total>500} onClick={()=>setPending({format,scope:'filtered',count:total})}>All filtered ({total}) · {format.toUpperCase()}</button></React.Fragment>)}</div>{pending&&<div className="um-export-confirm"><p>{pending.count} applications · {pending.format.toUpperCase()} · Keep private information for authorized use only.</p><button disabled={running} onClick={()=>run(pending.format,pending.scope)}>Download export</button><button onClick={()=>setPending(null)}>Cancel</button></div>}<p role="status" aria-live="polite">{progress}</p></section>;
}
