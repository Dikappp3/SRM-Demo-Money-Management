/* SRM Operations — local browser storage adapter for VS Code Live Server.
 * Demo only. No hosting, passwords, tokens, online DB or production authentication. */
(function(root){
  'use strict';
  const DB_KEY='srm-operations-demo-v1', SESSION_KEY='srm-demo-closed';
  const kinds=['trips','invoices','cash','capital','fleet','bills','rtrManual'];
  const clone=x=>JSON.parse(JSON.stringify(x));
  const text=(value,max=300)=>String(value??'').trim().slice(0,max);
  const amount=value=>{const n=Number(value);return Number.isFinite(n)&&n>0?Math.round(n):0;};
  const localDay=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const dateText=(value, fallback=localDay())=>{const s=text(value,20);if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return fallback;const d=new Date(s+'T12:00:00');return Number.isNaN(+d)||localDay(d)!==s?fallback:s;};
  const id=()=>root.crypto?.randomUUID?.() || 'demo-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  const now=()=>new Date().toISOString();
  const invalid=message=>{throw new Error(message);};
  const required=(...args)=>args.every(x=>text(x).length>0);
  const safeDate=s=>dateText(s,'');
  function newSeed(empty=false){
    const db=clone(root.SRM_SEED);const anchor=new Date('2026-12-26T12:00:00');
    const base=new Date();base.setHours(12,0,0,0);
    function shift(s,clamp=false){if(!s||typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}/.test(s))return s;const original=new Date(s.slice(0,10)+'T12:00:00');const days=Math.round((original-anchor)/86400000);const target=new Date(base);target.setDate(target.getDate()+days);if(clamp&&target.getMonth()!==base.getMonth()&&days<0)target.setTime(+new Date(base.getFullYear(),base.getMonth(),1,12));return localDay(target)+(s.length>10?'T09:00:00.000Z':'');}
    for(const key of kinds){if(empty){db[key]=[];continue;}for(const record of db[key]){for(const f of ['date','endDate','paidDate','dueDate','createdAt','updatedAt','finishedAt'])if(record[f])record[f]=shift(record[f],f!=='dueDate'&&f!=='endDate');if(record.number)record.number=record.number.replace(/INV-\d{6}/,'INV-'+localDay(base).slice(0,7).replace('-',''));if(record.calendarStatus)record.calendarStatus='off';}}
    db.settings.calendarConfigured=false;
    return db;
  }
  function validate(db){
    if(!db||typeof db!=='object'||Array.isArray(db)||!db.settings||typeof db.settings!=='object'||Array.isArray(db.settings))invalid('Format backup tidak valid.');
    for(const k of kinds){if(!Array.isArray(db[k]))invalid('Data '+k+' tidak ditemukan dalam backup.');if(db[k].length>100000)invalid('Terlalu banyak data pada '+k+'.');const ids=new Set();for(const row of db[k]){if(!row||typeof row!=='object'||Array.isArray(row)||typeof row.id!=='string'||!row.id||ids.has(row.id))invalid('Format ID tidak valid pada '+k+'.');ids.add(row.id);if(['trips','invoices','cash','capital','rtrManual'].includes(k)&&!safeDate(row.date))invalid('Tanggal tidak valid pada '+k+'.');if(k==='bills'&&(!safeDate(row.dueDate)||typeof row.fleetId!=='string'))invalid('Tagihan tidak valid.');if(k==='invoices'&&(!Array.isArray(row.items)||!row.items.every(x=>x&&typeof x==='object')))invalid('Item invoice tidak valid.');}}
    const safe={settings:{companyName:text(db.settings.companyName,120)||'Siahaan Rent Car Medan',address:text(db.settings.address,300),phone:text(db.settings.phone,50),email:text(db.settings.email,120),bank:text(db.settings.bank,100),account:text(db.settings.account,150),invoiceFooter:text(db.settings.invoiceFooter,300),calendarConfigured:false}};
    for(const k of kinds)safe[k]=clone(db[k]);return safe;
  }
  function write(db){try{root.localStorage.setItem(DB_KEY,JSON.stringify(db));}catch{invalid('Gagal menyimpan data lokal. Pastikan izin penyimpanan browser aktif dan ruang masih tersedia.');}}
  function read(){let saved;try{saved=root.localStorage.getItem(DB_KEY);}catch{invalid('Penyimpanan browser tidak tersedia. Gunakan Live Server di browser normal.');}
    if(!saved){const db=newSeed();write(db);return db;}try{return validate(JSON.parse(saved));}catch(e){invalid('Data lokal tidak valid. Pulihkan backup atau mulai ulang dari Pengaturan setelah membuat salinan.');}}
  function normalizeTrip(body,existing={}){
    if(!required(body.customer,body.city,body.vehicle,body.plate))invalid('Pelanggan, kota, kendaraan dan plat nomor wajib diisi.');
    if(!safeDate(body.date)||!safeDate(body.endDate)||body.endDate<body.date)invalid('Periksa tanggal mulai dan selesai.');
    const status=body.status==='Finish'?'Finish':'Jalan',deposit=amount(body.deposit),depositReturned=amount(body.depositReturned),depositType=body.depositType==='payment'?'payment':'security';
    if(depositReturned>deposit||(depositType==='payment'&&depositReturned))invalid('Pengembalian jaminan tidak valid.');
    if(amount(body.rtrPaid)>amount(body.rentCost))invalid('Pembayaran RTR melebihi biaya RTR.');
    return {...existing,date:body.date,endDate:body.endDate,status,city:text(body.city,80),service:text(body.service,80),vehicle:text(body.vehicle,100),plate:text(body.plate,30).toUpperCase(),customer:text(body.customer,120),phone:text(body.phone,40),driver:text(body.driver,100),pickup:text(body.pickup,180),destination:text(body.destination,180),startAt:text(body.startAt,30),finishAt:text(body.finishAt,30),customerCost:amount(body.customerCost),rentCost:amount(body.rentCost),rtrVendor:text(body.rtrVendor,120),rtrRegion:text(body.rtrRegion,80),rtrPaid:amount(body.rtrPaid),rtrReference:text(body.rtrReference,180),deposit,depositReturned,depositType,paidAmount:amount(body.paidAmount),notes:text(body.notes,1500),finishedAt:status==='Finish'?(existing.finishedAt||now()):null,updatedAt:now()};
  }
  function normalizeInvoice(body,existing,db){
    if(!required(body.customer)||!safeDate(body.date))invalid('Nama pelanggan dan tanggal wajib diisi.');
    const seen=new Set();const columns=(Array.isArray(body.columns)?body.columns:[]).slice(0,20).map((c,i)=>({key:text(c.key,48).replace(/[^a-zA-Z0-9_-]/g,'_')||'custom_'+i,label:text(c.label,40)})).filter(c=>c.label&&!seen.has(c.key)&&seen.add(c.key));
    const items=(Array.isArray(body.items)?body.items:[]).slice(0,60).map(i=>({description:text(i.description,200)||'Item invoice',qty:Math.max(1,Math.min(999,parseInt(i.qty)||1)),unitPrice:amount(i.unitPrice),values:Object.fromEntries(Object.entries(i.values||{}).filter(([k])=>/^[\w-]{1,48}$/.test(k)).map(([k,v])=>[k,text(v,200)]))}));
    if(!items.length)invalid('Isi minimal satu item invoice.');
    const subtotal=items.reduce((s,i)=>s+i.qty*i.unitPrice,0),discount=Math.min(subtotal,amount(body.discount)),taxRate=Math.max(0,Math.min(20,Number(body.taxRate)||0)),tax=Math.round((subtotal-discount)*taxRate/100),total=subtotal-discount+tax,paid=Math.min(total,amount(body.paid));
    let number=existing.number;
    if(!number){const prefix='INV-'+body.date.slice(0,7).replace('-','')+'-';const seq=Math.max(0,...db.invoices.filter(x=>String(x.number).startsWith(prefix)).map(x=>parseInt(String(x.number).slice(prefix.length))||0))+1;number=prefix+String(seq).padStart(4,'0');}
    return {...existing,number,date:body.date,customer:text(body.customer,120),phone:text(body.phone,40),address:text(body.address,300),tripId:text(body.tripId,80),branch:'medan',columns,items,subtotal,discount,taxRate,tax,total,paid,status:paid>=total&&total>0?'Lunas':paid>0?'DP':'Belum Bayar',notes:text(body.notes,1500),includeStampSignature:body.includeStampSignature===true,updatedAt:now()};
  }
  function normalizeCash(b,old){if(!safeDate(b.date)||!required(b.category,b.description)||!amount(b.amount))invalid('Tanggal, kategori, keterangan dan nominal wajib diisi.');if(!['BCA','Mandiri','Tunai'].includes(b.bankAccount))invalid('Pilih rekening transaksi.');
    return {...old,date:b.date,type:b.type==='expense'?'expense':'income',bankAccount:b.bankAccount,category:text(b.category,80),amount:amount(b.amount),method:text(b.method,60),description:text(b.description,250),reference:text(b.reference,100),tripId:text(b.tripId,80),notes:text(b.notes,1000),profitAffecting:b.profitAffecting===true||b.profitAffecting==='true',updatedAt:now()};}
  function normalizeCapital(b,old){if(!safeDate(b.date)||!required(b.description)||!amount(b.amount))invalid('Tanggal, keterangan dan nominal modal wajib diisi.');return {...old,date:b.date,type:b.type==='withdrawal'?'withdrawal':'contribution',amount:amount(b.amount),description:text(b.description,250),method:text(b.method,60),reference:text(b.reference,100),updatedAt:now()};}
  function normalizeFleet(b,old,db){const plate=text(b.plate,30).toUpperCase().replace(/\s+/g,' ');if(!required(b.name,plate))invalid('Nama dan plat wajib diisi.');if(db.fleet.some(x=>x.id!==old.id&&x.plate.replace(/\s/g,'')===plate.replace(/\s/g,'')))invalid('Plat sudah terdaftar.');return {...old,name:text(b.name,120),plate,year:text(b.year,10),lender:text(b.lender,120),notes:text(b.notes,500),updatedAt:now()};}
  function normalizeBill(b,old,db){if(!db.fleet.some(x=>x.id===b.fleetId)||!safeDate(b.dueDate)||!amount(b.amount)||!['Cicilan','Pajak','Asuransi','Servis','Lainnya'].includes(b.category)||(b.paidDate&&!safeDate(b.paidDate)))invalid('Periksa armada, jenis, tanggal dan nominal tagihan.');if(db.bills.some(x=>x.id!==old.id&&x.fleetId===b.fleetId&&x.category===b.category&&x.dueDate===b.dueDate&&x.description===text(b.description,180)))invalid('Tagihan serupa sudah ada.');return {...old,fleetId:b.fleetId,category:b.category,description:text(b.description,180),dueDate:b.dueDate,amount:amount(b.amount),paidDate:b.paidDate||'',notes:text(b.notes,500),calendarStatus:'off',updatedAt:now()};}
  function normalizeRTR(b,old,db){if(!required(b.rtrVendor,b.rtrRegion,b.vehicle,b.rtrReference)||!amount(b.rentCost)||amount(b.rtrPaid)>amount(b.rentCost)||!safeDate(b.date)||!safeDate(b.endDate)||b.endDate<b.date)invalid('Data invoice RTR tidak valid.');const norm=v=>text(v).toLowerCase();if([...db.rtrManual,...db.trips].some(x=>x.id!==old.id&&norm(x.rtrVendor)===norm(b.rtrVendor)&&norm(x.rtrReference)===norm(b.rtrReference)))invalid('Referensi vendor sudah tercatat.');return {...old,rtrVendor:text(b.rtrVendor,120),rtrRegion:text(b.rtrRegion,120),vehicle:text(b.vehicle,150),plate:text(b.plate,30),rtrReference:text(b.rtrReference,150),date:b.date,endDate:b.endDate,rentCost:amount(b.rentCost),rtrPaid:amount(b.rtrPaid),updatedAt:now()};}
  const normalizers={trips:normalizeTrip,invoices:normalizeInvoice,cash:normalizeCash,capital:normalizeCapital,fleet:normalizeFleet,bills:normalizeBill,rtrManual:normalizeRTR};
  async function api(url,options={}){
    const method=String(options.method||'GET').toUpperCase(),body=options.body?JSON.parse(options.body):{};
    if(url==='/api/health')return {ok:true,app:'SRM local demo'};
    if(url==='/api/session'){if(root.sessionStorage.getItem(SESSION_KEY)==='1')invalid('Masuk menggunakan admin / srm-demo.');return {authenticated:true,username:'Admin SRM'};}
    if(url==='/api/login'){if(body.username!=='admin'||body.password!=='srm-demo')invalid('Gunakan akun demo: admin / srm-demo.');root.sessionStorage.removeItem(SESSION_KEY);return {ok:true,username:'Admin SRM'};}
    if(url==='/api/logout'){root.sessionStorage.setItem(SESSION_KEY,'1');return {ok:true};}
    if(url==='/api/change-password')invalid('Password nyata tidak tersedia pada demo lokal.');
    if(url==='/api/calendar/sync-all')invalid('Sinkronisasi kalender memerlukan backend.');
    const db=read();
    if(url==='/api/data'&&method==='GET')return clone(db);
    if(url==='/api/settings'&&method==='PUT'){for(const [key,max] of Object.entries({companyName:120,address:300,phone:50,email:120,bank:100,account:150,invoiceFooter:300})){if(Object.hasOwn(body,key))db.settings[key]=text(body[key],max);}if(!db.settings.companyName)invalid('Nama usaha wajib diisi.');write(db);return clone(db.settings);}
    const m=url.match(/^\/api\/(trips|invoices|cash|capital|fleet|bills|rtrManual)(?:\/([^/]+))?$/);
    if(!m)invalid('Fitur tidak tersedia dalam demo.');
    const k=m[1],recordId=m[2],index=recordId?db[k].findIndex(x=>x.id===recordId):-1;
    if(recordId&&index<0)invalid('Data tidak ditemukan.');
    if(method==='DELETE'&&recordId){if(k==='fleet'&&db.bills.some(b=>b.fleetId===recordId))invalid('Hapus tagihan unit terlebih dahulu.');db[k].splice(index,1);write(db);return {ok:true};}
    if((method==='POST'&&!recordId)||(method==='PUT'&&recordId)){const old=recordId?db[k][index]:{id:id(),createdAt:now()};const saved=normalizers[k](body,old,db);if(recordId)db[k][index]=saved;else db[k].unshift(saved);write(db);return clone(saved);}
    invalid('Metode tidak diizinkan.');
  }
  root.SRMDB={api,backup:()=>clone(read()),reset:(empty=false)=>{const db=newSeed(empty);write(db);return clone(db);},restore:data=>{const db=validate(data);write(db);return clone(db);}};
})(typeof window!=='undefined'?window:globalThis);
