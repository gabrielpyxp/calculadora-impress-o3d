const qs = sel => document.querySelector(sel);
const fmt = num => Number(num).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});

function calculate(){
  const filamentPrice=parseFloat(qs('#filamentPrice').value)||0;
  const tariff=parseFloat(qs('#tariff').value)||0;
  const powerW=parseFloat(qs('#powerW').value)||0;
  const weight=parseFloat(qs('#weight').value)||0;
  const hours=parseFloat(qs('#hours').value)||0;

  const filamentCost=filamentPrice*(weight/1000);
  const energyKwh=(powerW/1000)*hours;
  const energyCost=energyKwh*tariff;
  const total=filamentCost+energyCost;

  const price300pct=total*4;
  const price500pct=total*6;

  qs('#resFilament').textContent=`R$ ${fmt(filamentCost)}`;
  qs('#resEnergy').textContent=`R$ ${fmt(energyCost)}`;
  qs('#resTotal').textContent=`R$ ${fmt(total)}`;
  qs('#res300p').textContent=`R$ ${fmt(price300pct)}`;
  qs('#res500p').textContent=`R$ ${fmt(price500pct)}`;
  qs('#resKwh').textContent=`${energyKwh.toFixed(3)} kWh`;

  return{filamentCost,energyKwh,energyCost,total,price300pct,price500pct};
}

qs('#calcBtn').addEventListener('click',e=>{e.preventDefault();calculate();});
qs('#resetBtn').addEventListener('click',()=>{qs('#filamentPrice').value=100;qs('#tariff').value=0.725;qs('#powerW').value=350;qs('#weight').value=200;qs('#hours').value=5;calculate();});
qs('#copyBtn').addEventListener('click',async()=>{
  const r=calculate();
  const text=`Custo filamento: R$ ${fmt(r.filamentCost)}\nEnergia: ${r.energyKwh.toFixed(3)} kWh -> R$ ${fmt(r.energyCost)}\nCusto total: R$ ${fmt(r.total)}\nPreço 300%: R$ ${fmt(r.price300pct)}\nPreço 500%: R$ ${fmt(r.price500pct)}`;
  try{await navigator.clipboard.writeText(text);alert('Valores copiados!');}catch(err){prompt('Copie manualmente:',text);}
});
qs('#downloadCsv').addEventListener('click',()=>{
  const r=calculate();
  const rows=[
    ['filament_cost_R',r.filamentCost.toFixed(2)],
    ['energy_kWh',r.energyKwh.toFixed(3)],
    ['energy_cost_R',r.energyCost.toFixed(2)],
    ['total_cost_R',r.total.toFixed(2)],
    ['price_300pct_x4_R',r.price300pct.toFixed(2)],
    ['price_500pct_x6_R',r.price500pct.toFixed(2)]
  ];
  const csv=rows.map(r=>r.join(',')).join('\n');
  const blob=new Blob([csv],{type:'text/csv'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download='calculo_precos.csv';a.click();URL.revokeObjectURL(url);
});

window.addEventListener('load',()=>calculate());
