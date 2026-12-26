const fs=require('fs');
const {JSDOM,VirtualConsole}=require('jsdom');
const html=fs.readFileSync('index-final.html','utf8');
const vc=new VirtualConsole(); const errs=[];
vc.on('jsdomError',e=>{ if(!/scrollTo|fetch is not defined/.test(e.message)) errs.push(e.message.slice(0,120)); });
const dom=new JSDOM(html,{runScripts:'dangerously',virtualConsole:vc,url:'https://example.test/x/'});
const w=dom.window;
setTimeout(()=>{
  const S=w.DC_STATE,D=w.__DOSE_DATA__,host=w.document.getElementById('viewDetail');
  const states=[
    ['adult',{patientType:'regular',age:'30',ageUnit:'y',weight:'70',egfr:'',childPugh:''}],
    ['child5kg',{patientType:'regular',age:'60',ageUnit:'m',weight:'5',egfr:'',childPugh:''}],
    ['infant',{patientType:'regular',age:'6',ageUnit:'m',weight:'7',egfr:'',childPugh:''}],
    ['renal20',{patientType:'renal',age:'30',ageUnit:'y',weight:'70',egfr:'20',childPugh:''}],
    ['hepaticC',{patientType:'hepatic',age:'30',ageUnit:'y',weight:'70',egfr:'',childPugh:'C'}],
    ['preterm',{patientType:'preterm',age:'1',ageUnit:'m',weight:'2',ga:'32',egfr:'',childPugh:''}],
  ];
  const bad=[]; let n=0;
  for(const [label,st] of states){
    Object.assign(S,st);
    for(const p of D.products){
      try{ w.DC_OPEN(p[0]); }catch(e){ bad.push('THROW '+label+' '+p[1]+': '+e.message); continue; }
      n++;
      const t=(host.textContent||'');
      if(t.indexOf('JS error')>=0) bad.push(label+' | '+p[1]+' | '+t.replace(/\s+/g,' ').slice(0,90));
    }
  }
  console.log(JSON.stringify({cards:n,jsErrorCards:bad.length,sample:bad.slice(0,4),domErrors:errs.slice(0,3)},null,1));
},1500);
