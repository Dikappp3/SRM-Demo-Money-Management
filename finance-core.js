/* Perhitungan keuangan WR Operations. Tanpa dependensi, juga bisa diuji via Node.js. */
(function(root,factory){
  const lib=factory();
  if(typeof module==='object' && module.exports) module.exports=lib;
  if(root) root.WRFinance=lib;
})(typeof globalThis !== 'undefined' ? globalThis : this, function(){
  'use strict';
  const money=n=>Math.max(0,Number(n)||0);
  const total=(list,fn)=>list.reduce((s,x)=>s+fn(x),0);
  const isProfitExpense=c=>c.type==='expense' && (typeof c.profitAffecting === 'boolean' ? c.profitAffecting : !/^(setoran\s*rtr|rtr|pengembalian\s*(deposit|jaminan)|refund\s*deposit|deposit\s*kembali)$/i.test(String(c.category||'').trim()));
  const trip=t=>{
    const revenue=money(t.customerCost),rtr=money(t.rentCost), deposit=money(t.deposit);
    const dp=t.depositType==='payment', refund=dp?0:Math.min(deposit,money(t.depositReturned));
    const rentPaid=Math.min(revenue,money(t.paidAmount)+(dp?deposit:0));
    return { margin:revenue-rtr, rentPaid, rentBalance:revenue-rentPaid,
      securityDeposit:dp?0:deposit, securityDepositOutstanding:dp?0:deposit-refund,
      depositReturned:refund, downPayment:dp?deposit:0,
      totalCashReceived:money(t.paidAmount)+deposit-refund };
  };
  const report=(data,date)=>{
    const trips=data.trips||[], cash=data.cash||[], capital=data.capital||[];
    const capitalIn=total(capital.filter(c=>c.type==='contribution'),x=>money(x.amount));
    const capitalOut=total(capital.filter(c=>c.type==='withdrawal'),x=>money(x.amount));
    const cashIn=total(cash.filter(c=>c.type==='income'),x=>money(x.amount));
    const cashOut=total(cash.filter(c=>c.type==='expense'),x=>money(x.amount));
    const onDate=x=>String(x.date||'')===date;
    const dailyTrips=trips.filter(onDate),dailyCash=cash.filter(onDate),dailyCapital=capital.filter(onDate);
    const margin=total(dailyTrips,x=>trip(x).margin);
    const operatingExpense=total(dailyCash.filter(isProfitExpense),x=>money(x.amount));
    const grossMonth=total(trips.filter(t=>String(t.date||'').slice(0,7)===date.slice(0,7)),x=>trip(x).margin);
    const monthExpense=total(cash.filter(c=>String(c.date||'').slice(0,7)===date.slice(0,7) && isProfitExpense(c)),x=>money(x.amount));
    return { capitalIn,capitalOut,capitalNet:capitalIn-capitalOut,cashIn,cashOut,
      cashBalance:capitalIn-capitalOut+cashIn-cashOut,
      dailyCapitalIn:total(dailyCapital.filter(x=>x.type==='contribution'),x=>money(x.amount)),
      dailyCapitalOut:total(dailyCapital.filter(x=>x.type==='withdrawal'),x=>money(x.amount)),
      dailyCashIn:total(dailyCash.filter(x=>x.type==='income'),x=>money(x.amount)),
      dailyCashOut:total(dailyCash.filter(x=>x.type==='expense'),x=>money(x.amount)),
      dailyMargin:margin,dailyExpense:operatingExpense,dailyProfit:margin-operatingExpense,
      monthlyMargin:grossMonth,monthlyExpense:monthExpense,monthlyProfit:grossMonth-monthExpense,
      securityDepositOutstanding:total(trips,x=>trip(x).securityDepositOutstanding),
      dailyTrips:dailyTrips.length};
  };
  return {trip,report,isProfitExpense};
});
