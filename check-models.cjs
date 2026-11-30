const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync(require('path').join(__dirname,'..','app.js'),'utf8');
let fields={},result={innerHTML:''}; const make=(v)=>({value:String(v),checkValidity:()=>true});
const document={querySelector:s=>s==='#results'?result:s==='#view'?{querySelectorAll:()=>[]}:fields[s.slice(1)]};
const ctx=vm.createContext({document,console,structuredClone,TextEncoder,Blob,Date,Math,Number,Intl,alert:()=>{}});
const pre=src.slice(0,src.indexOf("$('#view').addEventListener('click'"));vm.runInContext(pre,ctx);
function test(module,params,func,expected){fields=Object.fromEntries(Object.entries(params).map(([k,v])=>[k,make(v)]));vm.runInContext(`current='${module}';${func}()`,ctx);const rows=vm.runInContext('last.rows',ctx);for(let [key,val] of expected){let x=rows.find(r=>r[0]===key);assert(x, key);assert.equal(x[1],val,key)}console.log(module,JSON.stringify(rows));}
test('flow',{mass:1000,temp:25,solute:.2,pressure:1},'runFlow',[['Salida','957 kg/h'],['Cierre de masa','0 kg/h']]);
test('water',{q:10000,cod:500,primary:30,bio:85,yield:.35,primaryYield:.6,bmp:.32,eff:70,chp:35,limit:125},'runWater',[['DQO efluente','52,5 mg/L']]);
test('economy',{capex:100,revenue:60,opex:10,years:2,rate:0,salvage:0},'runEconomy',[['VAN','0 €'],['TIR','0 %'],['Payback simple','2 años']]);
test('quality',{planned:100,runtime:80,cycle:60,units:80,good:72,lsl:9,usl:11,measure:'10 10.1 9.9 10.2'},'runQuality',[['OEE','72 %']]);
test('stats',{dataset:'x,y\n1,2\n2,4\n3,6',predict:4,zlimit:2.5},'runStats',[['Predicción','8'],['R² de ajuste','1']]);
test('safety',{hazard:'Ejemplo',likelihood:3,severity:4,electric:1000,factor:.2,fuel:1000,fuelFactor:.3},'runSafety',[['Total parcial','0,5 t CO₂e/año']]);
console.log('Seis pruebas numéricas superadas.');
