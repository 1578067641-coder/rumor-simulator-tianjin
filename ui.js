const icons={
sound:'M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14',
mute:'M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6',
help:'M7 8a5 5 0 1 1 8 4q-3 1-3 4m0 4h.01',
go:'M5 6l6 6-6 6M14 6l6 6-6 6',
time:'M12 7v5l3 2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
back:'M15 5l-7 7 7 7',
close:'M5 5l14 14M19 5 5 19',
search:'M16 16l6 6M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
reply:'M10 7V3L2 11l8 7v-5q7 0 12 7Q21 7 10 7Z',
send:'M2 10 22 3l-7 19-4-9-9-3Zm9 3L22 3',
check:'M3 12l6 6L21 5',flag:'M5 22V3q4-3 8 0t8 0v11q-4 3-8 0t-8 0',
chat:'M4 4H20q2 0 2 2v10q0 2-2 2h-9l-6 4v-4H4q-2 0-2-2V6q0-2 2-2M7 11h.1m5 0h.1m5 0h.1',
play:'M6 4l14 8-14 8Z',again:'M3 5v6h6M4 10a9 9 0 1 1 1 8',
download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
next:'M4 12h16m-6-6 6 6-6 6',
book:'M5 3h14v18H5ZM9 8h6M9 12h6M9 16h3',map:'M4 5l6-2 4 2 6-2v16l-6 2-4-2-6 2Z M10 3v16M14 5v16'
}
function icon(name){return svg('0 0 24 24','<path d="'+icons[name]+'"/>','icon')}
const logo=svg('0 0 48 48','<g stroke-width="4"><path d="M30 30l12 12" stroke-width="9"/><circle cx="20" cy="20" r="16" fill="#fffef4"/><circle cx="20" cy="20" r="12.5" fill="#7ae6fb" stroke="none"/><path d="M12 20l6 6L29 14"/></g>')
const app=document.getElementById('app'),panel=document.getElementById('panel')
const note='情节纯属虚构 · 本内容经AI技术辅助生成'
let sound=false,ctx
function tone(freq=650){
if(!sound)return
try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume()
const o=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime
o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(freq*1.45,t+.09);v.gain.setValueAtTime(.09,t);v.gain.exponentialRampToValueAtTime(.0001,t+.18);o.connect(v);v.connect(ctx.destination);o.start();o.stop(t+.19)}catch(e){sound=false}}
function topbar(home){
return `<header class="top">${home?'<div class="brand">'+logo+'津门鉴真社</div>':'<button class="back" data-do="back">'+icon('back')+'返回首页</button>'}
<div class="tools"><button class="round" data-do="sound" aria-label="${sound?'关闭':'开启'}音效">${icon(sound?'sound':'mute')}</button><button class="round" data-do="help" aria-label="玩法说明">${icon('help')}</button></div></header>`
}
function titleArt(){
const letters=Array.from('谣言模拟器').map((ch,i)=>`<text x="${81+137*i}" y="${[148,144,151,146,151][i]}" text-anchor="middle" transform="rotate(${[-5,3,-2,2,5][i]} ${81+137*i} 88)" fill="${i<2?'#fa4235':'#fffdf1'}">${ch}</text>`).join('')
return svg('0 0 710 195',`<g stroke-width="6">${star(689,35,.95)}<path d="M15 39L6 16l22 14m5-11L34 3l8 14" fill="#ff593a"/>
<g font-weight="1000" font-size="136" transform="translate(2 0)">
<g stroke="white" stroke-width="29" transform="translate(0 6)">${letters}</g>
<g stroke-width="19" transform="translate(0 11)">${letters}</g>
<g stroke-width="15">${letters}</g>
<g stroke-width="2" stroke="none">${letters}</g>
</g></g>`,'title')
}
function home(){
app.className='home'
app.innerHTML=topbar(true)+`<div class="river">${city()}</div>
<main class="stage"><div class="copy">
<h1 aria-label="谣言模拟器">${titleArt()}</h1>
<div class="ribbon"><b>★</b>你能守住真相吗？<b>★</b></div>

<div class="start"><button class="cta" data-do="start">开始挑战 ${icon('go')}</button>
<div class="row duration">${icon('chat')}5 条消息 · ${icon('time')}约 3 分钟</div></div></div>${detective()}</main><footer class="foot">${note}</footer>`
window.scrollTo(0,0)
}
home()
