/* Local grid and optical character recognition, optimized for weekly staff rotas. */
(function(){
const D=window.OCR_DATA;
function trim(c){let minX=c.w,minY=c.h,maxX=-1,maxY=-1;for(let y=0;y<c.h;y++)for(let x=0;x<c.w;x++)if(c.a[y*c.w+x]){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y)}if(maxX<0)return null;return crop(c,minX,minY,maxX+1,maxY+1)}
function crop(c,x0,y0,x1,y1){x0=Math.max(0,Math.round(x0));y0=Math.max(0,Math.round(y0));x1=Math.min(c.w,Math.round(x1));y1=Math.min(c.h,Math.round(y1));let w=Math.max(0,x1-x0),h=Math.max(0,y1-y0);let a=new Uint8Array(w*h);for(let y=0;y<h;y++)a.set(c.a.subarray((y+y0)*c.w+x0,(y+y0)*c.w+x0+w),y*w);return {w,h,a}}
function norm(c,w,h){c=trim(c);if(!c)return '';let s='';for(let y=0;y<h;y++)for(let x=0;x<w;x++)s+=c.a[Math.floor((y+.5)*c.h/h)*c.w+Math.floor((x+.5)*c.w/w)];return s}
function match(s,templates){if(!s)return {label:'',score:1,margin:0};let best=[];for(let [label,variants] of Object.entries(templates)){let score=1;for(let t of variants){if(t.length!==s.length)continue;let d=0;for(let i=0;i<t.length;i++)d+=t[i]!==s[i];score=Math.min(score,d/t.length)}best.push({label,score})}best.sort((a,b)=>a.score-b.score);return {...best[0],margin:(best[1]?.score||1)-best[0].score}}
function split(c){let runs=[],start=-1;for(let x=0;x<=c.w;x++){let hit=false;if(x<c.w)for(let y=0;y<c.h;y++)if(c.a[y*c.w+x]){hit=true;break}if(hit&&start<0)start=x;if(!hit&&start>=0){runs.push(crop(c,start,0,x,c.h));start=-1}}return runs}
function time(c){let tr=trim(c);if(!tr)return {value:'',blank:true};let ink=tr.a.reduce((a,b)=>a+b,0);if(ink<5)return {value:'',blank:true};if(tr.w/tr.h<1.6||tr.w/tr.h>6)return {value:'',error:true};let mt=match(norm(tr,38,12),D.times);let groups=split(tr);let chars=groups.map(g=>match(norm(g,10,14),D.chars));let word=chars.map(m=>m.label).join('');let err=chars.reduce((a,m)=>a+m.score,0)/(chars.length||1);let valid=/^\d{1,2}:\d{2}$/.test(word)&&+word.split(':')[0]<24&&+word.split(':')[1]<60;let label=mt.label;
if(valid&&err<.16&& (mt.score>.09||mt.margin<.035))label=word;
else if(mt.score>.21||(mt.score>.1&&mt.margin<.014))return {value:'',error:true};
let [h,m]=label.split(':');return {value:h.padStart(2,'0')+':'+m,error:mt.score>.105&&(!valid||err>.13)}}
function peaks(arr,threshold){let runs=[],start=-1;for(let i=0;i<=arr.length;i++){if(i<arr.length&&arr[i]>=threshold){if(start<0)start=i}else if(start>=0){runs.push({lo:start,hi:i-1,mid:(start+i-1)/2});start=-1}}return runs}
function scan(c){let xs=new Uint32Array(c.w),ys=new Uint32Array(c.h);for(let y=0;y<c.h;y++)for(let x=0;x<c.w;x++)if(c.a[y*c.w+x]){xs[x]++;ys[y]++}
let cols=peaks(xs,c.h*.79),hr=peaks(ys,c.w*.83); // header + grid lines
if(cols.length<2||hr.length<24)throw Error('No se ha podido localizar la cuadrícula. Sube una captura recta, completa y sin márgenes grandes.');
let widths=cols.slice(1).map((v,i)=>v.mid-cols[i].mid);let typical=widths.sort((a,b)=>a-b)[Math.floor(widths.length/2)];cols=cols.filter((v,i)=>i===0||v.mid-cols[i-1].mid>typical*.65);
if(cols[0].mid<c.w*.055&&cols.length>2)cols.shift();
let last=cols.at(-1);if(c.w-1-last.mid>typical*.6)cols.push({lo:c.w-1,hi:c.w-1,mid:c.w-1});
let allx=cols;let row=hr.slice(4,26);if(row.length<22)throw Error('No se han localizado los siete días de la semana.');
let result=[];for(let i=0;i<allx.length-1;i++){let L=allx[i],R=allx[i+1];let mid=(L.mid+R.mid)/2;let name='Columna '+(i+1),header={x:Math.round(L.hi+1),y:Math.round(hr[0].hi+1),w:Math.max(1,Math.round(R.lo-L.hi-1)),h:Math.max(1,Math.round(hr[1].lo-hr[0].hi-1))};let days=[];
for(let d=0;d<7;d++){let shifts=[],warnings=[];for(let p=0;p<2;p++){let r=row[d*3+p],e=row[d*3+p+1];let left=time(crop(c,L.hi+1,r.hi+1,mid,e.lo)),right=time(crop(c,mid,r.hi+1,R.lo,e.lo));if(left.value||right.value||left.error||right.error){shifts.push({start:left.value,end:right.value,morning:p===0,holiday:false});if(left.error||right.error||!left.value||!right.value)warnings.push(p===0?'Turno de mañana':'Turno de tarde')}}days.push({shifts,warnings})}
result.push({name,days,header})}
let date=match(norm(crop(c,3,row[0].mid+22*(typical/76),allx[0].lo-20*(typical/76),row[3].lo-2),48,14),D.dates);
return {employees:result,date:date.score<.21&&date.margin>.014?date.label:null}
}
window.rotaOCR={scan,fromImage(img){let canvas=document.createElement('canvas'),s=Math.min(1,1500/img.naturalWidth);canvas.width=Math.round(img.naturalWidth*s);canvas.height=Math.round(img.naturalHeight*s);let ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0,canvas.width,canvas.height);let d=ctx.getImageData(0,0,canvas.width,canvas.height).data,a=new Uint8Array(canvas.width*canvas.height);for(let i=0;i<a.length;i++)a[i]=Math.max(d[i*4],d[i*4+1],d[i*4+2])<100?1:0;let result=scan({w:canvas.width,h:canvas.height,a});
for(let e of result.employees){const b=e.header,thumb=document.createElement('canvas'),scale=Math.min(3,240/b.w);thumb.width=Math.max(1,Math.round(b.w*scale));thumb.height=Math.max(1,Math.round(b.h*scale));let tc=thumb.getContext('2d');tc.imageSmoothingEnabled=false;tc.drawImage(canvas,b.x,b.y,b.w,b.h,0,0,thumb.width,thumb.height);e.headerImage=thumb.toDataURL('image/png')}
return result}}
})();
