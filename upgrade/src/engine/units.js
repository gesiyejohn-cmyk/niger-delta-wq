export const UNIT_OPTIONS={
 concentration_mgL:{canonical:'mg/L',options:{'mg/L':1,'µg/L':.001,'g/L':1000,'ppm':1,'ppb':.001}},
 nitrate:{canonical:'mg/L as NO3',options:{'mg/L as NO3':1,'mg/L as NO3-N':4.427,'µg/L as NO3':.001}},
 nitrite:{canonical:'mg/L as NO2',options:{'mg/L as NO2':1,'mg/L as NO2-N':3.284}},
 ec:{canonical:'µS/cm',options:{'µS/cm':1,'mS/cm':1000,'dS/m':1000}},
 temp:{canonical:'°C',options:{'°C':1,'°F':'fahrenheit'}},
 turbidity:{canonical:'NTU',options:{NTU:1,FTU:1,JTU:1}},
 plain:{canonical:'',options:{'':1}},
 microbiology:{canonical:'reported count/100 mL',options:{'CFU/100 mL':'reported-count','MPN/100 mL':'reported-count'}}
};
export const PARAMETER_UNIT_SET={ph:'plain',temp:'temp',ec:'ec',tds:'concentration_mgL',turbidity:'turbidity',do:'concentration_mgL',na:'concentration_mgL',k:'concentration_mgL',ca:'concentration_mgL',mg:'concentration_mgL',cl:'concentration_mgL',so4:'concentration_mgL',hco3:'concentration_mgL',co3:'concentration_mgL',no3:'nitrate',no2:'nitrite',f:'concentration_mgL',po4:'concentration_mgL',fe:'concentration_mgL',mn:'concentration_mgL',zn:'concentration_mgL',cu:'concentration_mgL',pb:'concentration_mgL',cd:'concentration_mgL',cr:'concentration_mgL',ni:'concentration_mgL',as:'concentration_mgL',hg:'concentration_mgL',co:'concentration_mgL',ecoli:'microbiology'};
const round=(n,d=5)=>Math.round(n*10**d)/10**d;
export function toCanonical(id,raw,unit){
 if(raw===''||raw==null)return{canonical:null,unit:null};
 const n=Number(raw);
 if(!Number.isFinite(n))throw Error(`Invalid numeric value for ${id}`);
 if(id==='ph'&&(n<0||n>14))throw Error('pH must be between 0 and 14.');
 if(id!=='temp'&&n<0)throw Error(`${id} cannot be negative.`);
 const set=UNIT_OPTIONS[PARAMETER_UNIT_SET[id]];
 if(!set||!Object.prototype.hasOwnProperty.call(set.options,unit))throw Error(`Unsupported unit ${unit} for ${id}`);
 const factor=set.options[unit];
 if(factor==='reported-count')return{canonical:round(n),unit,enteredUnit:unit};
 const value=factor==='fahrenheit'?(n-32)*5/9:n*factor;
 return{canonical:round(value),unit:set.canonical,enteredUnit:unit};
}
export const availableUnits=id=>Object.keys(UNIT_OPTIONS[PARAMETER_UNIT_SET[id]].options);
export const canonicalUnit=id=>UNIT_OPTIONS[PARAMETER_UNIT_SET[id]].canonical;
