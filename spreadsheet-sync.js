/* Satu workbook Google Sheets; setiap jenis data memiliki sheet sendiri. */
const syncDefinitions=[
 ['performance','Kinerja','Kinerja utama, YO bulanan, anggaran'],['asset','Aset','Aset per UP3 / ULP'],['fault','Gangguan','Kubikel, recloser, LBS dan gangguan lain'],['trafo','Gangguan_Trafo','Register kerusakan trafo'],['cause','Penyebab','Rincian kontribusi SAIDI / SAIFI / ENS'],['history','Keandalan_Historis','Perbandingan keandalan 2024–2026'],['fglog','FGTM_Register','Register gangguan penyulang'],['fgmonthly','FGTM_Bulanan','Rekap bulanan 2025 / 2026'],['hi','HI_Penyulang','Health Index penyulang'],['yodaily','YO_Harian','Skor petugas, PO dan WO harian'],['pdkb','PDKB','Target dan realisasi PDKB'],['stock','Stok','Stok material per gudang / ULP'],['ito','ITO','Target, realisasi dan persentase ITO'],['notes','Catatan','Analisa, evaluasi dan rencana mitigasi'],['scada','SCADA_Rekap','Rekap kinerja SCADA tingkat UP3']
];

// Rekap SCADA tingkat UP3; data teknis per perangkat tetap berada pada sumber privat.
const scadaFields=['tanggal_akses','unit','kelompok','indikator','jumlah','satuan','catatan'];
const scadaStore='up3-scada-rekap-v1';
const scadaAllowed={"Keypoint":["Total register"],"Keypoint - Jenis":["LBS MOTORIZED","POLE LBS THREEWAYS","PMCB","PMFI","RECLOSER"],"Keypoint - Integrasi":["Sudah Integrasi","Belum Integrasi","Non Aktif"],"FIOHL":["Total register"],"FIOHL - Tahap":["TAHAP 1","TAHAP 2"],"FIOHL - Status":["Sukses","Dalam proses","Belum diisi"],"Tarikan SCADA":["Total register"],"Ketersediaan data":["Data Kubikel","Data Server Scada"]};
const scadaSeed=[{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"Keypoint","indikator":"Total register","jumlah":318,"satuan":"baris","catatan":"Jumlah baris dengan jenis pemutus dan status pada Data Keypoint."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"Keypoint - Jenis","indikator":"LBS MOTORIZED","jumlah":191,"satuan":"baris","catatan":"Per jenis pemutus; tidak menampilkan identitas aset."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"Keypoint - Jenis","indikator":"POLE LBS THREEWAYS","jumlah":18,"satuan":"baris","catatan":"Per jenis pemutus; tidak menampilkan identitas aset."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"Keypoint - Jenis","indikator":"PMCB","jumlah":23,"satuan":"baris","catatan":"Per jenis pemutus; tidak menampilkan identitas aset."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"Keypoint - Jenis","indikator":"PMFI","jumlah":10,"satuan":"baris","catatan":"Per jenis pemutus; tidak menampilkan identitas aset."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"Keypoint - Jenis","indikator":"RECLOSER","jumlah":76,"satuan":"baris","catatan":"Per jenis pemutus; tidak menampilkan identitas aset."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"Keypoint - Integrasi","indikator":"Sudah Integrasi","jumlah":164,"satuan":"baris","catatan":"Status sesuai Data Keypoint, tanpa rincian per aset."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"Keypoint - Integrasi","indikator":"Belum Integrasi","jumlah":148,"satuan":"baris","catatan":"Status sesuai Data Keypoint, tanpa rincian per aset."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"Keypoint - Integrasi","indikator":"Non Aktif","jumlah":6,"satuan":"baris","catatan":"Status sesuai Data Keypoint, tanpa rincian per aset."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"FIOHL","indikator":"Total register","jumlah":114,"satuan":"baris","catatan":"Jumlah baris DATA FIOHL yang terisi."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"FIOHL - Tahap","indikator":"TAHAP 1","jumlah":31,"satuan":"baris","catatan":"Sesuai kolom TAHAP."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"FIOHL - Tahap","indikator":"TAHAP 2","jumlah":83,"satuan":"baris","catatan":"Sesuai kolom TAHAP."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"FIOHL - Status","indikator":"Sukses","jumlah":105,"satuan":"baris","catatan":"Status sesuai sumber; status kosong tidak dianggap gagal."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"FIOHL - Status","indikator":"Dalam proses","jumlah":2,"satuan":"baris","catatan":"Status sesuai sumber; status kosong tidak dianggap gagal."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"FIOHL - Status","indikator":"Belum diisi","jumlah":7,"satuan":"baris","catatan":"Status sesuai sumber; status kosong tidak dianggap gagal."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"Tarikan SCADA","indikator":"Total register","jumlah":254,"satuan":"baris","catatan":"Jumlah baris dengan nomor; bukan jumlah perangkat unik."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"Ketersediaan data","indikator":"Data Kubikel","jumlah":null,"satuan":"","catatan":"Header tersedia, belum ada register terisi."},{"tanggal_akses":"2026-12-30","unit":"UP3 JAYAPURA","kelompok":"Ketersediaan data","indikator":"Data Server Scada","jumlah":null,"satuan":"","catatan":"Sheet tidak memiliki data terisi pada pemeriksaan kolom awal."}];
let scadaData=scadaSeed,scadaFromSync=false,scadaDate='';
function syncDecodeScada(rows){
 const out=[],seen=new Set();
 for(const r of syncReadTable(rows,scadaFields)){
  r.tanggal_akses=syncDate(r.tanggal_akses);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(r.tanggal_akses)||r.unit.toUpperCase()!=='UP3 JAYAPURA'||!Object.prototype.hasOwnProperty.call(scadaAllowed,r.kelompok)||!scadaAllowed[r.kelompok].includes(r.indikator))throw Error('SCADA_Rekap hanya menerima rekap agregat UP3 dengan kategori yang telah ditentukan.');
  const key=[r.tanggal_akses,r.kelompok,r.indikator].join('|');
  if(seen.has(key))throw Error('Duplikat SCADA: '+key);seen.add(key);
  const status=r.kelompok==='Ketersediaan data';
  if(status?r.jumlah!=='':!/^[0-9]+$/.test(r.jumlah))throw Error('Jumlah SCADA harus bilangan cacah; ketersediaan data harus kosong.');
  const n=status?null:Number(r.jumlah);if(n!==null&&!Number.isSafeInteger(n))throw Error('Jumlah SCADA di luar batas.');
  const note=scadaSeed.find(x=>x.kelompok===r.kelompok&&x.indikator===r.indikator)?.catatan||'';
  out.push({...r,unit:'UP3 JAYAPURA',jumlah:n,satuan:status?'':'baris',catatan:note});
 }
 const groups=new Map();
 for(const r of out){if(!groups.has(r.tanggal_akses))groups.set(r.tanggal_akses,[]);groups.get(r.tanggal_akses).push(r)}
 for(const [date,items] of groups){
  const get=(g,i)=>items.find(r=>r.kelompok===g&&r.indikator===i)?.jumlah;
  const sum=g=>items.filter(r=>r.kelompok===g).reduce((a,r)=>a+r.jumlah,0);
  const ensure=(g,group)=>{const total=get(g,'Total register'),v=items.filter(r=>r.kelompok===group);if(total==null||v.length!==scadaAllowed[group].length||sum(group)!==total)throw Error('Rekap '+date+' tidak lengkap atau total '+group+' berbeda.')};
  ensure('Keypoint','Keypoint - Jenis');ensure('Keypoint','Keypoint - Integrasi');ensure('FIOHL','FIOHL - Tahap');ensure('FIOHL','FIOHL - Status');
 }
 return out;
}
try{const saved=JSON.parse(localStorage.getItem(scadaStore)||'null');if(Array.isArray(saved)&&saved.length){scadaData=syncDecodeScada([scadaFields,...saved.map(r=>scadaFields.map(k=>r[k]??''))]);scadaFromSync=true}}catch{}
detailKinds.scada={label:'SCADA',sheet:'SCADA_Rekap'};
function scadaRows(){const dates=[...new Set(scadaData.map(r=>r.tanggal_akses))].sort().reverse();const date=dates.includes(scadaDate)?scadaDate:dates[0];return {dates,date,rows:scadaData.filter(r=>r.tanggal_akses===date)}}
function renderScada(){
 const {dates,date,rows}=scadaRows();
 const read=(g,i)=>rows.find(r=>r.kelompok===g&&r.indikator===i)?.jumlah??null;
 const total=read('Keypoint','Total register'),integrated=read('Keypoint - Integrasi','Sudah Integrasi'),fio=read('FIOHL','Total register'),success=read('FIOHL - Status','Sukses'),pull=read('Tarikan SCADA','Total register');
 const pct=(n,d)=>n!=null&&d>0?fmt(n/d*100)+'%':'—';
 const card=(name,value,note)=>'<section class="detail-totals"><h3>'+ehtml(name)+'</h3><strong style="font-size:clamp(22px,3vw,34px);color:var(--accent)">'+ehtml(value)+'</strong><p class="muted">'+ehtml(note)+'</p></section>';
 const bars=(name,g,color)=>metricBars(name,rows.filter(r=>r.kelompok===g&&r.jumlah!=null).map(r=>[r.indikator,[r.jumlah]]),[['Jumlah baris',color]]);
 return '<h2>SCADA · Rekap distribusi UP3 Jayapura</h2><p class="muted">Rekap tingkat UP3; tidak mengikuti filter ULP atau bulan KPI. Tanggal akses, bukan tanggal pengukuran.</p><div class="detail-filters"><label>Tanggal akses<select data-scada-date>'+dates.map(d=>'<option value="'+ehtml(d)+'" '+(d===date?'selected':'')+'>'+ehtml(d)+'</option>').join('')+'</select></label><span class="muted">'+(scadaFromSync?'Data terakhir dari sinkronisasi Google Sheets':'Rekap awal dari sumber')+'</span></div>'+
 '<div class="detail-grid">'+card('Keypoint terdaftar',fmt(total),'Baris register')+card('Sudah integrasi',pct(integrated,total),fmt(integrated)+' dari '+fmt(total)+' baris')+card('FIOHL berhasil',pct(success,fio),fmt(success)+' dari '+fmt(fio)+' baris')+card('Tarikan SCADA',fmt(pull),'Baris register, bukan perangkat unik')+'</div>'+
 '<div class="detail-grid">'+bars('Keypoint menurut jenis','Keypoint - Jenis','#527795')+bars('Status integrasi Keypoint','Keypoint - Integrasi','#007b71')+bars('Tahap FIOHL','FIOHL - Tahap','#527795')+bars('Perkembangan FIOHL','FIOHL - Status','#007b71')+'</div>'+
 '<h3>Rekap detail</h3>'+detailTable(['Kelompok','Indikator','Jumlah','Satuan','Keterangan'],rows.map(r=>[r.kelompok,r.indikator,fmt(r.jumlah),r.satuan,r.catatan]))+'<p class="muted">Sumber: SCADA_Rekap di template update data. Rincian teknis dan identitas perangkat tidak ditampilkan.</p>';
}
$('detailBody').addEventListener('change',e=>{if(e.target.matches('[data-scada-date]')){scadaDate=e.target.value;renderDetail();$('detailBody').querySelector('[data-scada-date]')?.focus()}});

const syncConfigKey='up3-spreadsheet-config-v1',syncHistoryKey='up3-reliability-history-v1',syncHiKey='up3-health-index-v1';
const syncHistoryFields=['periode','unit','basis','kode_penyebab','saidi','saifi','ens_mwh'];
const syncHiFields=['tahun','ulp','penyulang','jumlah_trip','tanggal_rekap'];
const syncNoteFields=['periode','unit','kode_indikator','analisa','evaluasi','mitigasi'];
let syncStaged=null,syncBusy=false;
function syncClone(v){return JSON.parse(JSON.stringify(v))}
function sheetDataUrl(value,sheet){
 const u=new URL(value);if(u.protocol!=='https:'||u.hostname!=='docs.google.com'||u.username||u.password)throw Error('Gunakan link Google Sheets https://docs.google.com/spreadsheets/d/ID/edit.');
 const id=u.pathname.match(/^\/spreadsheets\/d\/([\w-]+)(?:\/|$)/)?.[1];if(!id||id==='e')throw Error('Gunakan link workbook biasa /d/ID/edit, bukan link publikasi /d/e/.');
 if(!sheet.trim())throw Error('Nama sheet wajib diisi.');const out=new URL('https://docs.google.com/spreadsheets/d/'+id+'/gviz/tq');out.searchParams.set('tqx','out:csv');out.searchParams.set('headers','1');out.searchParams.set('sheet',sheet.trim());return out.href;
}
function syncReadTable(rows,fields){
 const nonempty=rows.filter(r=>r.some(v=>String(v??'').trim()));const h=Array.from(nonempty.shift()||[],v=>String(v??'').trim().toLowerCase());
 if(fields.some(f=>h.indexOf(f)<0||h.indexOf(f)!==h.lastIndexOf(f)))throw Error('Kolom wajib: '+fields.join(', '));
 return nonempty.map(r=>Object.fromEntries(fields.map(f=>[f,String(r[h.indexOf(f)]??'').trim()])));
}
function syncNumber(v){if(v==='')return null;if(!/^\d+(?:[.,]\d+)?(?:e[+-]?\d+)?$/i.test(v))throw Error('Angka harus nonnegatif tanpa pemisah ribuan: '+v);const n=Number(v.replace(',','.'));if(!Number.isFinite(n))throw Error('Angka terlalu besar.');return n}
function syncDecodeHistory(rows){
 const out=[];const seen=new Set();for(const r of syncReadTable(rows,syncHistoryFields)){
 if(!/^202[456]-(0[1-9]|1[0-2])$/.test(r.periode)||!dataset.units.includes(r.unit.toUpperCase()))throw Error('Periode/unit keandalan tidak valid.');r.unit=r.unit.toUpperCase();const year=Number(r.periode.slice(0,4));
 if(r.basis!==((year===2026||r.kode_penyebab==='TOTAL')?'kumulatif':'bulanan'))throw Error('Basis 2024/2025 bulanan, 2026 kumulatif; TOTAL selalu kumulatif.');
 if(!/^(?:[0-9]|1[0-8]|TOTAL)$/.test(r.kode_penyebab))throw Error('kode_penyebab harus 0–18 atau TOTAL.');
 if(r.kode_penyebab==='TOTAL'&&(r.unit!==dataset.units[0]||year===2024))throw Error('TOTAL khusus UP3 2025 (ENS) / 2026.');
 const k=r.periode+'|'+r.unit+'|'+r.kode_penyebab;if(seen.has(k))throw Error('Duplikat keandalan: '+k);seen.add(k);out.push({...r,values:['saidi','saifi','ens_mwh'].map(f=>syncNumber(r[f]))});
 }return out;
}
function syncDecodeHi(rows){const out=[],seen=new Set();for(const r of syncReadTable(rows,syncHiFields)){
 const ulp=r.ulp.toUpperCase().replace(/^ULP\s+/,'');if(!['2025','2026'].includes(r.tahun)||!dataset.units.includes('ULP '+ulp)||!r.penyulang||r.penyulang.includes('|')||!/^\d+$/.test(r.jumlah_trip))throw Error('Periksa tahun, ULP, penyulang dan jumlah_trip HI.');
 const d=new Date(r.tanggal_rekap+'T00:00:00Z');if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==r.tanggal_rekap||!r.tanggal_rekap.startsWith(r.tahun+'-'))throw Error('tanggal_rekap HI harus YYYY-MM-DD sesuai tahun.');
 const k=r.tahun+'|'+ulp+'|'+r.penyulang.toUpperCase();if(seen.has(k))throw Error('Penyulang HI duplikat.');seen.add(k);out.push({...r,ulp,penyulang:r.penyulang.toUpperCase(),jumlah_trip:Number(r.jumlah_trip)});
 }return out;}
function syncDecodeNotes(rows){const out={};for(const r of syncReadTable(rows,syncNoteFields)){
 if(!/^202[56]-(0[1-9]|1[0-2])$/.test(r.periode)||!dataset.units.includes(r.unit)||(!meta.has(r.kode_indikator)&&!['pdkb','ito'].includes(r.kode_indikator))||(r.periode.startsWith('2025')&&r.kode_indikator!=='pdkb'))throw Error('Periode, unit, atau kode catatan tidak valid.');
 const key=[r.unit,Number(r.periode.slice(5)),r.kode_indikator,...(r.periode.startsWith('2025')?['2025']:[])].join('|');if(out[key])throw Error('Catatan duplikat.');if([r.analisa,r.evaluasi,r.mitigasi].some(v=>v.length>3000))throw Error('Catatan maksimal 3000 karakter per kolom.');out[key]={analysis:r.analisa,evaluation:r.evaluasi,mitigation:r.mitigasi};
 }return out;}
// Keep original cells intact. Parse dates in Indonesian order and validate the calendar.
function syncDate(value) {
 const raw=String(value??'').trim();
 if(!raw) return '';
 let parts=raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
 let year,month,day;
 if(parts) [,year,month,day]=parts;
 else {
  parts=raw.match(/^(\d{1,2})[\/.\s-]+(\d{1,2}|[a-z]+)[\/.\s-]+(\d{2}|\d{4})$/i);
  if(!parts) return raw;
  [,day,month,year]=parts;
  if(year.length===2) year='20'+year;
  if(!/^\d+$/.test(month)){
   const aliases=['jan januari january','feb februari february','mar maret march','apr april','mei may','jun juni june','jul juli july','agu agt agustus aug august','sep sept september','okt oktober oct october','nov november','des desember dec december'];
   month=aliases.findIndex(a=>a.split(' ').includes(month.toLowerCase()))+1;
  }
 }
 const iso=year+'-'+String(month).padStart(2,'0')+'-'+String(day).padStart(2,'0');
 const d=new Date(iso+'T00:00:00Z');
 if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==iso)throw Error('Tanggal tidak valid: '+raw);
 return iso;
}
function syncNormalize(kind,rows) {
 const h=rows[0].map(v=>String(v).trim().toLowerCase());
 const numeric={performance:['target','realisasi'],asset:detailKinds.asset.fields.slice(2),yodaily:yoDailyFields}[kind]||[];
 return rows.map((row,i)=>{
  if(!i)return row;
  try {
   return row.map((v,col)=>{
    const field=h[col],raw=String(v??'').trim();
    if(!raw) return '';
    if(field==='periode'){
     const date=syncDate(raw);
     return /^\d{4}-\d\d-\d\d$/.test(date)?date.slice(0,7):raw;
    }
    if(['tanggal / blth','tanggal','tanggal_rekap','tanggal_stok'].includes(field))return syncDate(raw);
    if(numeric.includes(field)&&/^\d{1,3}(?:\.\d{3})+,\d+$/.test(raw))return raw.replace(/\./g,'').replace(',','.');
    return v;
   });
  }catch(err){throw Error('Baris '+(i+1)+' · '+err.message)}
 });
}

function syncDecode(kind,rows){rows=syncNormalize(kind,rows);if(kind==='performance')return decodeRows(rows);if(['fglog','fgmonthly'].includes(kind))return fgDecode(rows,kind);if(kind==='hi')return syncDecodeHi(rows);if(kind==='history')return syncDecodeHistory(rows);if(kind==='notes')return syncDecodeNotes(rows);if(kind==='scada')return syncDecodeScada(rows);return decodeDetail(rows,kind)}
function syncHasData(rows){return rows.slice(1).some(r=>r.some(v=>String(v??'').trim()))}
function syncCount(kind,data){return kind==='fglog'?Object.values(data).reduce((n,r)=>n+r.length,0):Array.isArray(data)?data.length:Object.keys(data).length}
function syncSettings(){return {url:$('syncUrl').value.trim(),sheets:syncDefinitions.map(([kind,name])=>({kind,name:$('sync-name-'+kind).value.trim()||name,enabled:$('sync-use-'+kind).checked}))}}
function syncInvalidate(){syncStaged=null;$('syncApply').disabled=true}
function syncStatus(kind,msg){$('sync-status-'+kind).textContent=msg}
const syncActiveKey='up3-applied-sheet-v2';
const syncRefreshMs=300000;
let syncActive=null,syncLastAttempt=0,syncIssues=[],syncPending=null;
function syncSignature(s){return JSON.stringify([s.url,s.sheets])}
function syncMessage(msg){$('syncFeedback').textContent=msg;$('notice').textContent=msg}
async function syncFetchCsv(url){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),25000);
 try {
  const res=await fetch(url,{signal:controller.signal,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer'});
  if(!res.ok)throw Error('HTTP '+res.status);
  const blob=await res.blob();
  if(blob.size>10*1024*1024)throw Error('Maksimal 10 MB per sheet.');
  const text=await blob.text();
  if(!text.trim()||/^\s*(?:<|google\.visualization)/.test(text))throw Error('Periksa akses pembaca dan nama sheet.');
  return csvRows(text);
 } finally {clearTimeout(timer)}
}
async function syncReadSheet(settings,s){
 const url=new URL(sheetDataUrl(settings.url,s.name));
 url.searchParams.set('_',String(Date.now()));
 const parse=rows=>{
  if(!syncHasData(rows))return null;
  const data=syncDecode(s.kind,rows);
  const count=syncCount(s.kind,data);
  if(matched&&s.kind==='fglog'&&count<983)throw Error('Register tidak lengkap. Periksa filter sebelum mengganti data tahunan.');
  const warning=matched&&s.kind==='performance'&&count<1160?'Kinerja hanya '+count+' entri. Periksa filter sumber.':'';
  return {kind:s.kind,name:s.name,data,count,warning};
 };
 const known=syncDefinitions.findIndex(([k,n])=>s.kind===k&&s.name===n);
 const gids=[1082801697,1984533995,1598011031,2039293538,282999052,15541159,1479410644,1906041399,1959423542,282679793,2099494333,751168198,174391777,2147359339,1846392026];
 const matched=known>=0&&await syncMatchesSource(url);
 if(matched)url.searchParams.set('gid',String(gids[known]));
 const primary=async()=>{
  const rows=await syncFetchCsv(url);
  return parse(rows);
 };
 if(!matched||!['performance','asset','fglog','yodaily','scada'].includes(s.kind))return primary();
 // Export preserves mixed cell types and rows hidden by filters. GViz is the fallback.
 const csv=new URL(url.origin+url.pathname.replace(/gviz\/tq$/,'export'));
 csv.searchParams.set('format','csv');
 csv.searchParams.set('gid',String(gids[known]));
 csv.searchParams.set('_',String(Date.now()));
 let rows;
 try{rows=await syncFetchCsv(csv)}catch{return primary()}
 const result=parse(rows);
 if(result?.warning){
  try{const other=await primary();if(other&&other.count>result.count)return other}catch{}
 }
 return result;
}
async function syncCheck(automatic=false){
 if(syncBusy)return;
 syncInvalidate();syncBusy=true;syncIssues=[];syncPending=null;
 $('syncCheck').disabled=true;
 const settings=syncSettings(),staged=[];
 if(automatic)$('notice').textContent='Memeriksa Google Sheets…';
 const choices=settings.sheets.filter(s=>s.enabled);
 try{
  sheetDataUrl(settings.url,'Kinerja');
  if(!choices.length)throw Error('Pilih minimal satu sheet.');
  for(const s of settings.sheets)syncStatus(s.kind,s.enabled?'Menunggu':'Tidak dipilih');
  $('syncFeedback').textContent='Memeriksa Google Sheets…';
  let cursor=0;
  async function worker(){
   while(cursor<choices.length){
    const s=choices[cursor++];
    syncStatus(s.kind,'Membaca…');
    try {
     const result=await syncReadSheet(settings,s);
     if(result)staged.push(result);
     syncStatus(s.kind,result?result.count+' entri valid'+(result.warning?' · '+result.warning:''):'Kosong — dilewati');
    }catch(err){
     syncIssues.push(s.name);
     syncStatus(s.kind,'Gagal: '+(err.name==='AbortError'?'waktu habis':err.message));
    }
   }
  }
  await Promise.all([worker(),worker(),worker()]);
  if(syncSignature(syncSettings())!==syncSignature(settings))throw Error('Pengaturan berubah. Periksa kembali.');
  if(automatic&&(!syncActive?.auto||document.querySelector('dialog[open]'))){$('syncFeedback').textContent='Pembaruan dijeda. Klik Periksa sheet untuk memeriksa ulang.';syncLastAttempt=0;return;}
  const error=syncIssues.length?' Gagal: '+syncIssues.join(', ')+'. Data sebelumnya dipertahankan.':'';
  if(!staged.length)throw Error('Tidak ada data baru.'+error);
  syncStaged=staged;syncPending=settings;
  $('syncApply').disabled=false;
  $('syncFeedback').textContent=staged.length+' sheet valid. Klik Terapkan data untuk menggabungkan entri valid. Kolom KPI kosong mempertahankan nilai lama. Register FGTM mengganti tahun terkait.'+error;
 }catch(err){
  if(automatic)syncMessage('Sinkronisasi tertunda. '+err.message);
  else $('syncFeedback').textContent=err.message;
 }finally{syncBusy=false;$('syncCheck').disabled=false}
 if(automatic&&syncStaged)syncCommit();
}

function syncPrepare(staged){
 const next={kpi:{...overrides},detail:syncClone(detailOverrides),fg:syncClone(fgImported),history:syncClone(reliabilityHistory),hi:syncClone(hiWorkbook),hiDates:{...(globalThis.up3HiDates||{})},notes:syncClone(notes),scada:syncClone(scadaData),scadaUpdated:false};
 for(const {kind,data} of staged){if(kind==='performance')Object.assign(next.kpi,data);else if(kind==='fglog')Object.assign(next.fg.logs,data);else if(kind==='fgmonthly')Object.assign(next.fg.monthly,data);else if(kind==='notes')Object.assign(next.notes,data);else if(kind==='scada'){next.scada=data;next.scadaUpdated=true}else if(kind==='hi')for(const r of data){next.hi[r.tahun]??={};next.hi[r.tahun][r.ulp+'|'+r.penyulang]=r.jumlah_trip;next.hiDates[r.tahun]=r.tanggal_rekap}else if(kind==='history')for(const r of data){const y=Number(r.periode.slice(0,4)),m=Number(r.periode.slice(5));if(r.kode_penyebab==='TOTAL'){if(y===2026)next.history.totals26[m]=r.values;else next.history.ens25[m]=r.values[2];}else{next.history.data[r.unit]??={};next.history.data[r.unit][y]??={};next.history.data[r.unit][y][m]??={};next.history.data[r.unit][y][m][r.kode_penyebab]=r.values;}}else Object.assign(next.detail[kind],data)}return next;
}
function syncPersist(next,config,msg){
 const writes=[[syncActiveKey,config],[syncConfigKey,config],[syncActiveKey+'-stamp',msg],[storageKey,next.kpi],[detailStorage,next.detail],[fgStorage,next.fg],[syncHistoryKey,next.history],[syncHiKey,{data:next.hi,dates:next.hiDates}],[noteStorage,next.notes],...(next.scadaUpdated?[[scadaStore,next.scada]]:[])],old=writes.map(([k])=>[k,localStorage.getItem(k)]);try{for(const [k,v] of writes)localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v))}catch(e){for(const [k,v] of old)try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch{}throw Error('Penyimpanan browser gagal; perubahan dibatalkan.')}
 Object.assign(overrides,next.kpi);detailOverrides=next.detail;fgImported=next.fg;Object.assign(reliabilityHistory,next.history);for(const y of ['2025','2026'])hiWorkbook[y]=next.hi[y];globalThis.up3HiDates=next.hiDates;notes=next.notes;if(next.scadaUpdated){scadaData=next.scada;scadaFromSync=true;}
}
$('syncOpen').onclick=()=>{$('importDialog').close();$('syncDialog').showModal()};
$('syncClose').onclick=()=>{if(!syncBusy)$('syncDialog').close()};
function syncCommit(){
 if(!syncStaged||!syncPending||syncBusy||syncSignature(syncSettings())!==syncSignature(syncPending))return;
 try{
  const config={...syncPending,auto:$('syncAuto').checked};
  const total=syncStaged.reduce((sum,x)=>sum+x.count,0);
  const stamp=new Date().toLocaleString('id-ID',{timeZone:'Asia/Jayapura'});
  const msg='Google Sheets · '+syncStaged.length+' sheet · '+total.toLocaleString('id-ID')+' entri · '+stamp+' WIT'+syncStaged.filter(s=>s.warning).map(s=>' · '+s.warning).join('')+(syncIssues.length?' · Gagal: '+syncIssues.join(', ')+'. Data sebelumnya dipertahankan.':'');
  syncPersist(syncPrepare(syncStaged),config,msg);
  syncActive=config; syncLastAttempt=Date.now();
  syncInvalidate(); render(); syncMessage(msg);
 }catch(err){syncMessage('Gagal menerapkan data. '+err.message)}
}
$('syncCheck').onclick=()=>syncCheck(false);
$('syncApply').onclick=syncCommit;

$('syncDialog').addEventListener('cancel',e=>{if(syncBusy)e.preventDefault()});
$('syncDialog').addEventListener('change',syncInvalidate);
$('syncDialog').addEventListener('input',syncInvalidate);
(function initSpreadsheetSync(){
 $('syncSheetRows').innerHTML=syncDefinitions.map(([kind,name,label])=>'<tr><td><input id="sync-use-'+kind+'" type="checkbox" checked aria-label="Gunakan '+ehtml(name)+'"></td><td>'+ehtml(label)+'</td><td><input id="sync-name-'+kind+'" value="'+ehtml(name)+'" aria-label="Nama sheet '+ehtml(name)+'"></td><td id="sync-status-'+kind+'">Belum diperiksa</td></tr>').join('');
 try{const c=JSON.parse(localStorage.getItem(syncConfigKey)||'null');if(c){$('syncUrl').value=c.url||'';for(const s of c.sheets||[]){if($('sync-name-'+s.kind)){$('sync-name-'+s.kind).value=s.name;$('sync-use-'+s.kind).checked=!!s.enabled}}}const h=JSON.parse(localStorage.getItem(syncHistoryKey)||'null');if(h?.data&&h?.totals26&&h?.ens25)Object.assign(reliabilityHistory,h);const hi=JSON.parse(localStorage.getItem(syncHiKey)||'null');if(hi?.data){for(const y of ['2025','2026'])if(hi.data[y])hiWorkbook[y]=hi.data[y];globalThis.up3HiDates=hi.dates||{}}}catch{}
 render();
})();

async function syncMatchesSource(url){
 const id=url.pathname.split('/')[3];
 if(!globalThis.crypto?.subtle)return false;
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id));
 return Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('')==='abd9fe30114e55b4596ac3f73ab5d7df35c5605681b865cf1ca3ffc2fb269d28';
}
function syncRefresh(){
 if(!syncActive?.auto||syncBusy||document.hidden||document.querySelector('dialog[open]')||Date.now()-syncLastAttempt<syncRefreshMs)return;
 if(syncSignature(syncSettings())!==syncSignature(syncActive))return;
 syncLastAttempt=Date.now();
 syncCheck(true);
}
(async function startLiveSync(){
 let defaultSource='';
 const sourceId=globalThis.location?.hash?.match(/^#sumber=([a-zA-Z0-9_-]{20,100})$/)?.[1];
 if(sourceId){
  try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}
  const source=new URL('https://docs.google.com/spreadsheets/d/'+sourceId+'/edit');
  if(await syncMatchesSource(source))defaultSource=source.href;
 }
 try {
  syncActive=JSON.parse(localStorage.getItem(syncActiveKey)||'null');
  if(!syncActive&&defaultSource&&(!$('syncUrl').value||$('syncUrl').value.includes(defaultSource.split('/')[5]))){
   $('syncUrl').value=defaultSource;
   for(const [kind,name] of syncDefinitions){
    $('sync-name-'+kind).value=name;
    $('sync-use-'+kind).checked=true;
   }
   syncActive={...syncSettings(),auto:true};
  }
  if(syncActive){
   if(!syncActive.sheets.some(s=>s.kind==='scada'))syncActive.sheets.push({kind:'scada',name:'SCADA_Rekap',enabled:true});
   $('syncUrl').value=syncActive.url;
   for(const entry of syncActive.sheets){
    $('sync-name-'+entry.kind).value=entry.name;
    $('sync-use-'+entry.kind).checked=entry.enabled;
   }
   $('syncAuto').checked=syncActive.auto;
   $('notice').textContent=localStorage.getItem(syncActiveKey+'-stamp')||'Menghubungkan Google Sheets…';
  }
 }catch{}
 $('syncAuto').addEventListener('change',()=>{
  if(!syncActive)return;
  syncActive.auto=$('syncAuto').checked;
  try{localStorage.setItem(syncActiveKey,JSON.stringify(syncActive))}catch{}
 });
 $('syncDialog').addEventListener('close',()=>{
  if(!syncActive)return;
  $('syncUrl').value=syncActive.url;
  for(const s of syncActive.sheets){$('sync-name-'+s.kind).value=s.name;$('sync-use-'+s.kind).checked=s.enabled}
  syncInvalidate();
 });
 document.addEventListener('visibilitychange',syncRefresh);
 if(!syncActive&&$('syncUrl').value)$('syncFeedback').textContent='Pilih sheet, periksa, lalu terapkan untuk memulai pembaruan otomatis.';
 setInterval(syncRefresh,30000);
 syncRefresh();
})();
