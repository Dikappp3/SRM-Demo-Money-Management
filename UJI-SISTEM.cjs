const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const dir=__dirname;
const fakeStorage=()=>{const m=new Map();return{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}};
const elements=new Map();
function elem(sel){if(!elements.has(sel))elements.set(sel,{innerHTML:'',textContent:'',value:'',dataset:{},style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},setAttribute(){},getAttribute(){},addEventListener(){},querySelector:s=>elem(s),querySelectorAll:()=>[],focus(){},reset(){},append(){},remove(){}});return elements.get(sel)}
const document={querySelector:elem,querySelectorAll:()=>[],addEventListener(){},body:elem('body'),baseURI:'http://127.0.0.1:5500/',createElement:elem};
const ctx=vm.createContext({console,document,localStorage:fakeStorage(),sessionStorage:fakeStorage(),location:{search:'',protocol:'http:',hostname:'127.0.0.1',port:'5500'},URL,URLSearchParams,crypto:require('node:crypto').webcrypto,setTimeout(){},clearTimeout(){},matchMedia(){return {matches:false,addEventListener(){}}},confirm:()=>true});
ctx.window=ctx;ctx.globalThis=ctx;
const run=f=>vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx,{filename:f});
run('seed-data.js');run('local-db.js');run('finance-core.js');
const D=ctx.SRMDB;const api=(u,m='GET',b)=>D.api(u,{method:m,...(b?{body:JSON.stringify(b)}:{})});
(async()=>{
assert.equal((await api('/api/session')).username,'Admin SRM');
let db=await api('/api/data');assert.equal(db.trips.length,9);assert.equal(db.invoices.length,9);
const d=db.trips[0].date;let trip=await api('/api/trips','POST',{date:d,endDate:d,city:'Medan',vehicle:'Unit Test',plate:'DEMO TEST',customer:'Test Customer',customerCost:1200000,rentCost:700000,rtrPaid:0,depositType:'payment',deposit:0,depositReturned:0,paidAmount:500000});
assert.equal(trip.customer,'Test Customer');trip=await api('/api/trips/'+trip.id,'PUT',{...trip,status:'Finish'});assert.equal(trip.status,'Finish');
await assert.rejects(api('/api/trips','POST',{...trip,deposit:5,depositReturned:10}),/jaminan/i);
const invoice=await api('/api/invoices','POST',{date:d,customer:'Test Customer',items:[{description:'Sewa',qty:2,unitPrice:200000}],discount:10000,taxRate:10,paid:100000});assert.equal(invoice.total,429000);assert.equal(invoice.status,'DP');
const invoice2=await api('/api/invoices','POST',{date:d,customer:'Test Customer',items:[{description:'Sewa',qty:1,unitPrice:100000}],paid:100000});assert.notEqual(invoice2.number,invoice.number);assert.equal(invoice2.status,'Lunas');
const cash=await api('/api/cash','POST',{date:d,type:'income',bankAccount:'BCA',category:'Pembayaran',description:'Test kas',amount:100000});assert.equal(cash.amount,100000);
const cap=await api('/api/capital','POST',{date:d,type:'contribution',description:'Test modal',amount:100000});assert.equal(cap.type,'contribution');
const fleet=await api('/api/fleet','POST',{name:'Mobil Test',plate:'TEST FLEET'});assert.ok(fleet.id);
const bill=await api('/api/bills','POST',{fleetId:fleet.id,category:'Cicilan',description:'Test tagihan',dueDate:d,amount:200000});assert.equal(bill.calendarStatus,'off');const bill2=await api('/api/bills/'+bill.id,'PUT',{...bill,paidDate:d});assert.equal(bill2.paidDate,d);
const rtr=await api('/api/rtrManual','POST',{rtrVendor:'Test Vendor',rtrRegion:'Medan',vehicle:'Test',rtrReference:'DEMO-X',date:d,endDate:d,rentCost:800000,rtrPaid:300000});assert.equal(rtr.rtrPaid,300000);
const saved=await api('/api/data');assert.ok(saved.trips.find(t=>t.id===trip.id));
await api('/api/cash/'+cash.id,'DELETE');assert.ok(!(await api('/api/data')).cash.some(t=>t.id===cash.id));
const backup=D.backup();D.reset(true);assert.equal((await api('/api/data')).trips.length,0);D.restore(backup);assert.equal((await api('/api/data')).trips.length,10);
await api('/api/settings','PUT',{companyName:'SRM Test'});assert.equal((await api('/api/data')).settings.companyName,'SRM Test');
await api('/api/logout','POST');await assert.rejects(api('/api/session'),/demo/i);await assert.rejects(api('/api/login','POST',{username:'admin',password:'wrong'}),/demo/i);await api('/api/login','POST',{username:'admin',password:'srm-demo'});
// Load app with lightweight mock DOM. Verify all 12 renderer outputs and absence of fallback error.
let code=fs.readFileSync(path.join(dir,'app.js'),'utf8');let pos=code.indexOf('})();\n\n\ndocument.addEventListener');
if(pos<0)pos=code.lastIndexOf('})();');assert.ok(pos>0);
code=code.slice(0,pos)+'window.__test={state,render,navigate,renderers:[renderDashboard,renderTrips,renderFleet,renderRTR,renderInvoices,renderFinance,renderReports,renderMaster,renderSettings],invoicePreview};\n'+code.slice(pos);
vm.runInContext(code,ctx,{filename:'app.js'});await new Promise(r=>setImmediate(r));
assert.ok(ctx.__test,'test export');ctx.__test.state.data=await api('/api/data');
for(const pg of ['dashboard','trips','finish','fleet','rtr','invoices','cashIn','cashOut','finance','reports','master','settings']){ctx.__test.navigate(pg);const markup=elem('#pageContent').innerHTML;assert.ok(markup.length>200,pg+' empty');assert.ok(!markup.includes('Halaman belum berhasil dimuat.'),pg+' failed');console.log('OK menu:',pg,markup.length+' chars');}
const preview=ctx.__test.invoicePreview(invoice);assert.ok(preview.includes('SRM Test'));assert.ok(preview.includes('429.000'));assert.ok(!preview.includes('Wijaya'));
console.log('PASS: CRUD, totals, local persistence, backup, restore, demo login, 12 menu renderers, invoice preview.');
})().catch(e=>{console.error(e);process.exitCode=1;});
