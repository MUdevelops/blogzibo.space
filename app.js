const $=id=>document.getElementById(id)
if($('offset'))$('offset').oninput=()=>{
 const v=Number($('offset').value)
 $('value').textContent=(v>=0?'+':'')+(v/100).toFixed(2)+' s'
 document.querySelector('.track').style.transform='translateX('+v/10+'%)'
}
function fail(message){throw Error(message)}
function parse(text){
 if(!text.trim())fail('Paste subtitles or open an SRT or VTT file first.')
 if(new Blob([text]).size>2000000)fail('Please use a file under 2 MB.')
 const blocks=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').replace(/\n+$/,'').split(/\n(?:[ \t]*\n)+/)
 const vtt=/^WEBVTT[ \t]*$/.test(blocks[0])
 if(vtt)blocks.shift()
 if(!blocks.length)fail('No cues found after the WebVTT header.')
 const stamp=vtt?/^(?:(\d{2,}):)?([0-5]\d):([0-5]\d)\.(\d{3})$/:/^(\d{2,}):([0-5]\d):([0-5]\d),(\d{3})$/
 function read(s,n){
  const m=s.match(stamp)
  if(!m)fail('Cue '+n+': invalid timestamp or unsupported positioning. Use plain SRT or WebVTT.')
  const t=(+m[1]||0)*3600000+(+m[2])*60000+(+m[3])*1000+(+m[4])
  if(!Number.isSafeInteger(t)||t>=360000000)fail('Cue '+n+': time must be below 100 hours.')
  return t
 }
 const cues=blocks.map((block,i)=>{
  const lines=block.split('\n'),n=i+1
  if(/^\d+$/.test(lines[0]))lines.shift()
  const pair=lines.shift()?.trim().split(/[ \t]+-->[ \t]+/)
  if(pair.length!==2)fail('Block '+n+': expected start --> end. Use only plain cues with optional numeric IDs and a blank line between cues.')
  const start=read(pair[0],n),end=read(pair[1],n)
  if(end<=start)fail('Cue '+n+': end must be after start.')
  const body=lines.join('\n')
  if(!body.trim()||body.includes('-->'))fail('Cue '+n+': check missing text or a missing blank line.')
  if(/<[^>\n]+>|\{\\|&(?:\w+|#\w+);/.test(body))fail('Cue '+n+': markup or encoded text detected. Use plain text to avoid losing formatting.')
  return {start,end,lines,n}
 })
 return {vtt,cues}
}
function format(t,vtt){
 if(t<0||t>=360000000)fail('That shift puts a cue outside 00:00:00 to 99:59:59.999. Try a smaller shift.')
 const two=x=>String(Math.floor(x)).padStart(2,'0')
 return [two(t/3600000),two(t/60000%60),two(t/1000%60)].join(':')+(vtt?'.':',')+String(t%1000).padStart(3,'0')
}
function serialize(cues,vtt,delta){
 return (vtt?'WEBVTT\n\n':'')+cues.map(({start,end,lines,n})=>n+'\n'+format(start+delta,vtt)+' --> '+format(end+delta,vtt)+'\n'+lines.join('\n')).join('\n\n')+'\n'
}
function correctDrift(cues,points){
 if(points.some(v=>!Number.isFinite(v)||v<0))fail('Enter four nonnegative reference times in seconds.')
 const [a,b,c,d]=points.map(v=>Math.round(v*1000))
 if(c<=a||d<=b)fail('Last reference times must come after the first pair.')
 const ratio=(d-b)/(c-a)
 const move=v=>Math.round(b+(v-a)*ratio)
 return cues.map(cue=>{
  const start=move(cue.start),end=move(cue.end)
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||end<=start)fail('These reference points collapse a cue. Check both time pairs.')
  return {...cue,start,end}
 })
}
function report(cues,limit,width){
 if(!Number.isFinite(limit)||!Number.isInteger(width)||limit<=0||width<1)fail('Use a positive speed and a whole number for line length.')
 let maxEnd=0,previous=-1,count=0
 const body=cues.map(({start,end,lines,n})=>{
  const warnings=[],speed=Array.from(lines.join(' ')).length*1000/(end-start)
  if(start<previous)warnings.push('out of order')
  if(start<maxEnd&&start>=previous)warnings.push('overlap')
  if(speed>limit)warnings.push('fast')
  if(lines.some(line=>Array.from(line).length>width))warnings.push('long line')
  if(lines.length>2)warnings.push('more than two lines')
  previous=start;maxEnd=Math.max(maxEnd,end)
  if(warnings.length)count++
  return 'Cue '+n+' · '+format(start,true)+' · '+speed.toFixed(1)+' cps · '+(warnings.join(', ')||'OK')
 }).join('\n')
 return count+' of '+cues.length+' cues flagged\nLimits: '+limit+' cps, '+width+' characters per line\n\n'+body
}
if($('source')){
 let filename,revision=0
 function clear(message='Ready to process.',error=false){
  revision++;$('status').className=error?'error':'';$('status').textContent=message;$('result').value='';$('download').disabled=true
 }
 document.querySelectorAll('#source,.params input,select').forEach(el=>el.oninput=()=>clear())
 if($('scale'))$('scale').onchange=()=>{$('shift').disabled=$('scale').checked;clear()}
 $('sample').onclick=()=>{
  $('source').value='1\n00:00:01,000 --> 00:00:03,250\nListen closely.\n\n2\n00:00:03,200 --> 00:00:04,000\nHear that sound behind the door?'
  clear('Sample loaded. Try your settings.')
 }
 $('file').onchange=async e=>{
  const file=e.target.files[0]
  if(!file)return
  e.target.value='';clear('Reading file…');const id=revision
  try{
   if(file.size>2000000)fail('Please choose a file under 2 MB.')
   const text=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer())
   if(id!==revision)return
   $('source').value=text
   if($('format'))$('format').value=text.startsWith('WEBVTT')?'srt':'vtt'
   clear('Loaded '+file.name)
  }catch(err){if(id===revision)clear('Cannot read file. Choose UTF-8 text under 2 MB.',true)}
 }
 $('run').onclick=()=>{
  clear()
  try{
   const {cues,vtt}=parse($('source').value)
   if($('speed')){
    $('result').value=report(cues,+$('speed').value,+$('width').value);filename='caption-report.txt'
   }else{
    const target=$('format')?$('format').value==='vtt':vtt
    const scale=$('scale')?.checked
    if(!scale&&$('shift')&&!/^-?(?:\d+|\d*\.\d{1,3})$/.test($('shift').value))fail('Enter seconds with up to three decimal places.')
    if(cues.some((c,i)=>i&&c.start<cues[i-1].start))fail('Sort cues by start time before exporting.')
    const delta=!scale&&$('shift')?Math.round(Number($('shift').value)*1000):0
    const adjusted=scale?correctDrift(cues,['a1','b1','a2','b2'].map(id=>$(id).valueAsNumber)):cues
    $('result').value=serialize(adjusted,target,delta);filename='captions.'+(target?'vtt':'srt')
   }
   $('status').textContent=cues.length+' cues processed. '+($('speed')?'Review the flags below.':'Cue numbers regenerated. Preview before publishing.')
   $('download').disabled=false
  }catch(err){clear(err.message,true)}
 }
 $('download').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([$('result').value],{type:'text/plain;charset=utf-8'}))
  a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
}
