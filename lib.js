(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.VenturiLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function positive(raw,label){const v=num(raw,label);if(v<=0)throw Error(label+' يجب أن يكون أكبر من صفر.');return v;}
function pipes(d1Raw,d2Raw){
  const d1=positive(d1Raw,'قطر الأنبوب (mm)'),d2=positive(d2Raw,'قطر الحلق (mm)');
  if(d2>=d1)throw Error('قطر الحلق يجب أن يكون أصغر من قطر الأنبوب.');
  const a1=Math.PI*Math.pow(d1/1000,2)/4,a2=Math.PI*Math.pow(d2/1000,2)/4;
  const beta=d2/d1;
  return {d1,d2,a1,a2,beta,factor:1-Math.pow(beta,4)};
}
function flow(d1Raw,d2Raw,dpRaw,densityRaw){
  const P=pipes(d1Raw,d2Raw),dp=positive(dpRaw,'فرق الضغط (kPa)'),rho=positive(densityRaw,'كثافة السائل (kg/m³)');
  const drop=dp*1000;
  const q=P.a2*Math.sqrt(2*drop/(rho*P.factor));
  return {flow:q,litres:q*1000,velocity:P.a2>0?q/P.a2:0,pipeVelocity:q/P.a1,area:P.a2,beta:P.beta};
}
function pressureFor(d1Raw,d2Raw,flowRaw,densityRaw){
  const P=pipes(d1Raw,d2Raw),Q=positive(flowRaw,'التصريف (L/s)'),rho=positive(densityRaw,'كثافة السائل (kg/m³)');
  const q=Q/1000;
  const dp=rho*Math.pow(q/P.a2,2)*P.factor/2;
  return {drop:dp,kPa:dp/1000,velocity:q/P.a2,beta:P.beta};
}
function manometer(readingRaw,fluidRaw,manoRaw){
  const h=positive(readingRaw,'قراءة المانومتر (mm)'),rho=positive(fluidRaw,'كثافة السائل (kg/m³)'),rhoM=positive(manoRaw,'كثافة سائل المانومتر (kg/m³)');
  if(rhoM<=rho)throw Error('كثافة سائل المانومتر يجب أن تكون أكبر من كثافة السائل.');
  const dp=(rhoM-rho)*9.81*(h/1000);
  return {head:h/1000,drop:dp,kPa:dp/1000,difference:rhoM-rho};
}
return {flow,pressureFor,manometer,fmt};
}));