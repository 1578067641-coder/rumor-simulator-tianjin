let game={i:0,score:0,points:[],reach:0,logs:[],lastGain:null,lastChoice:'',route:null,route2:null,impact:0,peakRound:0,corrections:0}
const routeInfo={
source:{name:'证据线',mark:'✓',title:'你把证据带进了群聊',text:'群友开始等你贴出处，后面的消息会更关注来源和限定条件。',ending:'你把查证方法也一起传了下去。'},
pause:{name:'谨慎线',mark:'△',title:'你让群聊先停了一下',text:'大家还在等一个完整答案，后面的消息会考验你能否把“不确定”说清楚。',ending:'你没有急着下结论，给真相留出了时间。'},
spread:{name:'扩散线',mark:'×',title:'未经核验的说法已经进了下一群',text:'新的消息会带着前一条的误解继续变形，后面需要更费力地追回来源。',ending:'你看见了一条消息怎样越传越像“大家都知道”。'}
}
function route(){return routeInfo[game.route]||routeInfo.pause}
function routeMessage(c){
if(!game.route)return c.msg
if(game.i===1){
if(game.route==='source')return '上一条你把主办方公告贴进了群。现在有人发来一段烟花视频，问这次有没有原始拍摄时间。'
if(game.route==='spread')return '上一条海报已经在几个群里转开。有人顺手发来一段烟花视频，说“这下总是真的了”。'
return '上一条你选择先等等。群友没有继续转海报，却开始问这段烟花视频能不能证明今晚有活动。'
}
if(game.i===2){
if(game.route==='source')return '你们开始把来源写在消息下面。小津发来集合通知，提醒大家注意“志愿者”和“游客”是两种人。'
if(game.route==='spread')return '烟花视频的旧标题已经被改了好几版。小津又发来集合通知，大家只看见了“蓝棚”两个字。'
return '大家还在等完整证据。小津发来集合通知，问你能不能把适用对象和入口一起说清楚。'
}
if(game.i===3){
if(game.route2==='context')return '你上一关把志愿者和游客分开说明了。大刘发来一张河边照片，问完整画面是不是关键。'
if(game.route2==='noise')return '上一关的“蓝棚”被传成了所有人的入口。大刘发来一张裁切照片，群里已经有人准备回家。'
return '上一关大家终于停下来等条件。大刘发来一张河边照片，问你能不能先确认它拍的是哪一个市集。'
}
if(game.i===4){
if(game.route2==='context')return '前面几次你都把出处和条件一起写清楚。二姨这次先问：主办方的正式公告出来了吗？'
if(game.route==='spread')return '隔壁群已经把“明晚可能加开”传成了定论！二姨问：摊主都接到通知了，明儿再约一回？'
return '大家记得你上次说要等公告。二姨问：隔壁群说小满夜市明晚加开一场，这个消息现在能确定吗？'
}
return c.msg
}
function routeReply(c){
if(!game.route)return Array.isArray(c.reply)?c.reply[game.i%3]:c.reply
if(game.i===1){
if(game.route==='source')return '二姨：我找到了原视频标题，先别把它当成今晚的安排。'
if(game.route==='spread')return '小津：我已经把视频转到两个群了，大家都在问最佳机位。'
return '小夏：这段画面是真的，可时间和地点还得再对一下。'
}
if(game.i===2){
if(game.route==='source')return '小津：收到，我把“志愿者”和“游客”分别标出来了。'
if(game.route==='spread')return '小夏：我只看到蓝棚，游客也要去那里吗？'
return '二姨：我看不懂这张通知，谁能说说到底谁去蓝棚？'
}
if(game.i===3){
if(game.route2==='context')return '大刘：多亏你提醒，我把整张原图补上了。'
if(game.route2==='noise')return '小津：我已经到蓝棚了，可这里不像夜市入口。'
return '小夏：照片时间没错，地点还不能只看这一角。'
}
if(game.i===4){
if(game.route2==='context')return '小津：先把主办方公告发来，再决定要不要约人。'
if(game.route==='spread')return '小夏：我已经转到两个群了，大家都在问集合时间。'
return '小津：先别急着订车，明早十点前应该会有正式说法。'
}
return Array.isArray(c.reply)?c.reply[game.i%3]:c.reply
}
function avatar(type=0,small=false){
const fills=['#ff8d65','#55cdea','#ffce49','#98d9a8']
return svg('0 0 80 80',`<circle cx="40" cy="40" r="37" fill="#fff9dd" stroke-width="4"/><path fill="${fills[type%4]}" d="M7 48Q9 12 40 9Q71 13 73 48v17H7Z" stroke-width="3"/><circle cx="30" cy="39" r="4" fill="#142746" stroke="none"/><circle cx="51" cy="39" r="4" fill="#142746" stroke="none"/><path d="M29 53q11 10 22 0" stroke-width="3"/>`,'avatar')
}
function videoStill(){
return svg('0 0 640 300',`<defs><linearGradient id="stillSky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#78d6ed"/><stop offset="1" stop-color="#d8f4ef"/></linearGradient><linearGradient id="stillWater" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#4bbbd9"/><stop offset=".5" stop-color="#8be0e6"/><stop offset="1" stop-color="#43afd2"/></linearGradient></defs>
<rect width="640" height="300" fill="url(#stillSky)" stroke="none"/><circle cx="500" cy="58" r="30" fill="#fff5b0" stroke="none"/>
<path d="M0 145Q55 116 112 143T226 137T340 143T454 136T640 142V191H0Z" fill="#fff7dd" stroke="none"/>
<g fill="#82b9ca" stroke="#285275" stroke-width="3"><path d="M18 178v-59h35v59M66 178v-83h43v83M120 178v-48h33v48M165 178v-67h44v67M218 178v-42h38v42M270 178v-75h50v75M332 178v-49h34v49M380 178v-88h50v88M444 178v-54h37v54M492 178v-72h42v72M548 178v-43h34v43M592 178v-64h34v64"/></g>
<path d="M0 181H640V211H0Z" fill="#dc604f"/><path d="M0 211H640" stroke="#ffcf70" stroke-width="10"/><path d="M0 219H640" stroke="#142746" stroke-width="4"/>
<g fill="#ef6b55" stroke="#142746" stroke-width="4"><path d="M42 211v42h14v-42M584 211v42h14v-42"/><path d="M122 211v33q0 42 42 42t42-42v-33M314 211v33q0 42 42 42t42-42v-33M506 211v33q0 42 42 42t42-42v-33"/></g>
<g fill="#e94741" stroke="#142746" stroke-width="3"><path d="M110 102v35M178 102v35M246 102v35M314 102v35M382 102v35M450 102v35"/><path d="M98 128q12-13 24 0v18q-12 12-24 0Z"/><path d="M166 128q12-13 24 0v18q-12 12-24 0Z"/><path d="M234 128q12-13 24 0v18q-12 12-24 0Z"/><path d="M302 128q12-13 24 0v18q-12 12-24 0Z"/><path d="M370 128q12-13 24 0v18q-12 12-24 0Z"/><path d="M438 128q12-13 24 0v18q-12 12-24 0Z"/></g>
<path d="M80 92Q280 59 480 92" stroke="#142746" stroke-width="5"/>
<g transform="rotate(-4 318 105)"><rect x="220" y="82" width="196" height="46" rx="5" fill="#ffd45e" stroke="#142746" stroke-width="5"/><text x="318" y="112" text-anchor="middle" font-size="22" font-weight="900" fill="#142746" stroke="none" font-family="Microsoft YaHei, sans-serif">北湾迎春灯会</text></g>
<path d="M0 269q60-16 120 0t120 0t120 0t120 0t160 0V300H0Z" fill="url(#stillWater)" stroke="none"/><path d="M32 282h92m36 0h74m42 0h128m28 0h98" stroke="#d5fbfa" stroke-width="5"/>
<path d="M530 48l8 18 19 2-14 12 4 19-17-10-17 10 4-19-14-12 19-2Z" fill="#fff4a0" stroke="#fff" stroke-width="2"/>`,'evidence-art')
}
function evidenceVisual(c,j){
const cl=c.clues[j],kind=cl[0]
if(kind==='reply')return `<div class="evidence evidence-chat"><div class="evidence-bar"><span class="online-dot"></span>群聊原消息</div><div class="evidence-bubble"><b>${c.who}</b><br>${c.msg.slice(0,34)}…</div><div class="evidence-bubble reply-bubble"><b>二姨 · 16:12</b><br>我也是从别人那里看到的，还没找到最早发布者。</div><span class="evidence-stamp">来源未核实</span></div>`
if(kind==='search')return `<div class="evidence evidence-official"><div class="official-top"><span class="seal">津</span><span><b>小满夜市筹备组</b><small>官方公告 · 今日 15:40</small></span><span class="verified">✓ 已认证</span></div><div class="official-line"></div><h3>活动信息核验说明</h3><p>请以本账号发布的活动安排为准。网传截图缺少原始出处，转发前请先核对活动时间、地点和奖品条件。</p><div class="official-sign">主办方信息 · 可追溯</div></div>`
if(kind==='play')return `<div class="evidence evidence-video"><div class="video-frame">${videoStill()}</div><span class="frame-time">00:03.2</span><span class="frame-label">暂停画面 · 桥体、灯笼和招牌</span></div>`
if(kind==='book')return `<div class="evidence evidence-doc"><div class="doc-head"><span>志愿者群 · 置顶公告</span><small>17:15</small></div><p>今日 18:00 到 <mark>蓝棚签到</mark>。游客入口不变，仍从 <mark>老钟楼</mark> 进入。</p><div class="doc-note">注意适用对象：志愿者 ≠ 游客</div></div>`
return `<div class="evidence evidence-photo"><div class="photo-sign">白天旧书市集</div><div class="photo-arrow">→ 小满夜市</div><span class="frame-label">完整原图 · 今日 18:16</span></div>`
}
function branchNote(){
if(game.i===0||game.lastGain===null)return ''
const note=game.lastGain>=10?'你把证据发回群里，新的消息先问起了来源。':game.lastGain>0?'你暂缓了转发，群里少了一个放大器，但疑问还在继续。':'上一条消息已经扩散，新的群友带着未经核验的说法追问。'
return `<div class="branch-note"><span>${game.lastGain>=10?'✓':game.lastGain>0?'△':'×'}</span>${note}</div>`
}
function routePanel(){
if(game.i===0||!game.route)return ''
const r=route()
const second=game.i>=3&&game.route2?({context:{mark:'✓',name:'条件线',text:'你把适用对象说完整了。'},pause:{mark:'△',name:'等待线',text:'你还在补齐证据。'},noise:{mark:'×',name:'误传线',text:'前一条消息留下了新的误解。'}}[game.route2]):null
return `<div class="route-panel route-${game.route}"><span class="route-mark">${r.mark}</span><div><b>${r.name}</b><small>${r.title}</small></div>${second?`<span class="route-split">${second.mark} ${second.name}</span>`:''}</div>`
}
function choicesFor(c){
if(game.i===3){
if(game.route==='source')return [['补发完整原图和地点说明',12,'你把完整画面和地点差异一起发出，群友找到了正确入口。'],['只发“照片是真的”',6,'你没有继续扩散地点判断，但群友还在等更完整的说明。'],['跟着原图继续转发，却不说明地点',0,'照片被继续当成夜市现场，更多人开始准备掉头。']]
if(game.route==='spread')return [['发纠正帖并标出两处市集',12,'你把旧书市集和小满夜市标在同一张图上，群里的误会开始收回来。'],['只撤回自己的消息',6,'你停止了继续扩散，可已经看到的人还不知道哪里错了。'],['继续转“夜市取消”',0,'“摊位全撤”的说法又进入了新的群。']]
return [['先问摊主，再回复群里',12,'摊主确认仍在营业，你把原图和回复一起发回群里。'],['提醒大家等现场确认',6,'大家暂时没有掉头，但也还没有一条完整结论。'],['把“可能撤摊”说成“已经撤了”',0,'一个猜测被写成了确定消息，群里开始催人回家。']]
}
if(game.i===4){
if(game.route==='source')return [['附上筹备组公告，说明尚未确定',12,'你把“提议”与“决定”分开写，二姨等到了正式安排。'],['告诉大家等十点更新',6,'群友没有立刻订车，大家把确认时间记了下来。'],['把“提议”写成“已经加场”',0,'有人的车票已经订好，主办方还没有发出加场通知。']]
if(game.route==='spread')return [['发“尚未确定”并附会议摘要',12,'你用原文追回了已经跑远的说法，群里开始撤回订车计划。'],['删掉原帖，但不解释原因',6,'你停止了继续扩散，可之前看到的人仍不知道消息为何被删。'],['继续催大家订车',0,'“明晚加开”被更多人当成定局，误传继续向外扩散。']]
return [['转发正式公告并保留条件',12,'你把等待时间和不确定性一起说清楚，大家决定等明早公告。'],['只说“消息待确认”',6,'群友暂时停下，但还不知道要等哪一条正式消息。'],['按传闻先约车',0,'有人先订了车，等主办方公告时已经来不及取消。']]
}
return c.choices
}
function spreadRound(){return Math.max(0,Math.min(5,1+game.impact))}
function endingScene(){
if(game.route==='source')return `<div class="ending-scene scene-proof"><span class="scene-stamp">✓ 来源已核验</span><div class="scene-chain"><b>原帖</b><i>→</i><b>公告</b><i>→</i><b>完整转述</b></div><p>群友转发前，先停一下找出处</p><div class="scene-stars">✦　✦　✦</div></div>`
if(game.route==='spread')return `<div class="ending-scene scene-echo"><span class="scene-stamp">× 误传已扩散</span><div class="scene-network"><i></i><i></i><i></i><i></i><i></i><i></i><b>消息跑远了</b></div><p>追回来源，要从最早一条开始</p><div class="scene-lines">╱╲　╱╲　╱╲</div></div>`
return `<div class="ending-scene scene-pause"><span class="scene-stamp">△ 等待正式公告</span><div class="scene-clock">10:00</div><div class="scene-note">暂不判断<br><small>把条件一起说完整</small></div><p>给真相留出确认的时间</p></div>`
}
function propagation(){
game.reach=Math.max(1,game.peakRound)
const reason=game.reach>=4?'你的多次转发让消息进入了更多群。':game.reach<=1?'你多次拦截或暂缓，传播停在较早阶段。':'你的选择让消息继续前进，也留下了查证的机会。'
return `<div class="spread"><div class="label"><span>传播演示</span><small>假设每人转给 10 个新朋友</small></div><div class="spread-metrics"><div><small>最大触达人数</small><b id="peakNum">1</b></div><div><small>最终纠正人数</small><b id="correctedNum">0</b></div></div><div class="spread-bars" id="spreadBars">${many(6,i=>`<div class="spread-bar"><span>第${i+1}轮</span><i style="width:${i===0?2:0}%"></i><b>${i===0?'1':'—'}</b></div>`)}</div><input id="spreadRange" type="range" min="0" max="5" step="1" value="${game.reach}" aria-label="传播轮次"><div class="spread-help">${reason}<br>拖动时间线，查看最大触达规模。纠正人数取决于你完成核验后有多少次把证据带回群聊。</div></div>`
}
function updateSpread(){
const input=document.getElementById('spreadRange');if(!input)return
const r=+input.value;game.reach=r
const count=10**r
const corrected=game.corrections?Math.min(count,10**Math.min(r,game.corrections)):0
const peak=document.getElementById('peakNum');if(peak)peak.textContent=count.toLocaleString('zh-CN')
const fixed=document.getElementById('correctedNum');if(fixed)fixed.textContent=corrected.toLocaleString('zh-CN')
const bars=document.querySelectorAll('.spread-bar');bars.forEach((bar,i)=>{const n=10**i;const active=i<=r;bar.classList.toggle('active',active);const fill=bar.querySelector('i'),value=bar.querySelector('b');if(fill)fill.style.width=active?Math.max(3,Math.min(100,10+i*17))+'%': '0%';if(value)value.textContent=active?n.toLocaleString('zh-CN'):'—'})
}
function attachment(c){
if(c.extra==='ticket')return `<div class="attachment">${icon('chat')}<span><b>转发领餐券</b>3群可换双人餐</span>${icon('next')}</div>`
if(c.extra==='video')return `<div class="video" data-do="video"><${city().replace('<svg','svg')}<div class="overlay">${icon('play')}</div><small>00:13</small></div>`
if(c.extra==='map')return `<div class="attachment">${icon('map')||icon('search')}<span><b>集合点更新</b>蓝棚签到 · 钟楼入口</span>${icon('next')}</div>`
if(c.extra==='tents')return `<div class="photo">${svg('0 0 120 72','<rect x="4" y="8" width="112" height="60" rx="4" fill="#b8e6f4"/><path d="M8 58l24-19 16 13 23-26 39 32" fill="#ffca5c" stroke-width="3"/><path d="M15 20h92M15 30h70" stroke="#fff" stroke-width="5"/>')}<span><b>现场照片</b>河边的棚子都空了</span></div>`
if(c.extra==='voice')return `<div class="attachment">${icon('play')}<span><b>语音 0:18</b>“摊主都接到通知了”</span><span class="pill">▶</span></div>`
return ''
}
function progress(){
return `<div class="status"><span class="number">${game.i+1}<small>/5</small></span><div class="steps">${many(5,i=>'<i class="'+(i<game.i?'done ':i===game.i?'now':'')+'"></i>')}</div><span class="row">${icon('check')}${game.score}<small>分</small></span></div>`
}
function play(){
const c=cases[game.i]
const choices=choicesFor(c)
app.className='play';app.innerHTML=topbar(false)+`<main class="wrap">${progress()}
<section class="sheet"><div class="head"><span class="row">${icon('chat')}${c.place}</span><small>${c.time} · 实时消息</small></div>
<div class="channel">${routePanel()}${branchNote()}<div class="msg"><div class="avatar">${avatar(c.person)}</div><div><div class="who">${c.who}</div><div class="bubble">${routeMessage(c)}${attachment(c)}</div></div></div>
<div class="incoming"><div class="avatar">${avatar((c.person+1)%4)}</div><span><b>${c.friend}</b>：${routeReply(c)}</span></div></div>
<div class="investigate"><div class="label"><span>你会怎么做？</span><small>先查两处，再决定</small></div>
<div class="clues">${c.clues.map((cl,j)=>`<button data-do="clue" data-clue="${j}">${icon(cl[0])}${cl[1]}</button>`).join('')}</div>
<div class="choices">${choices.map((ch,j)=>`<button class="choice" data-do="choice" data-choice="${j}"><strong>${String.fromCharCode(65+j)}</strong><span>${ch[0]}</span>${icon('next')}</button>`).join('')}</div></div></section>
<footer class="caption">${note}</footer></main>`
}
function showClue(j){
const c=cases[game.i],cl=c.clues[j]
panel.innerHTML=`<div class="dialogTop"><h2>${icon(cl[0])}${cl[1]}</h2><button data-do="close" aria-label="关闭">${icon('close')}</button></div>${evidenceVisual(c,j)}<div class="record"><strong>${cl[2]}</strong><p>${cl[3]}</p></div><p class="explain">${cl[4]}</p>`
panel.showModal();tone(590)
}
function showChoice(j){
const c=cases[game.i],ch=choicesFor(c)[j],gain=ch[1]
game.score+=gain;game.points.push(gain);game.logs.push({title:c.title,choice:ch[0],gain})
game.lastGain=gain;game.lastChoice=ch[0]
if(game.i===0)game.route=gain>=10?'source':gain>0?'pause':'spread'
if(game.i===2)game.route2=gain>=10?'context':gain>0?'pause':'noise'
game.impact+=gain>=10?-1:gain>0?0:1
game.peakRound=Math.max(0,Math.min(5,game.peakRound+(gain>=10?0:gain>0?1:2)))
if(gain>=10)game.corrections++
panel.innerHTML=`<div class="dialogTop"><h2>${gain>=10?icon('check')+ '拦住了！':gain>0?icon('search')+'稳住了':'<span style="color:#f94336">'+icon('flag')+'传开了</span>'}</h2><button data-do="close">${icon('close')}</button></div>
<div class="result"><span class="tag ${gain>=10?'good':gain?'':'bad'}">${gain>=10?'证据充分':gain?'谨慎一步':'扩散风险'}</span><h2>${ch[2]}</h2><div class="answer"><b>事实核验 · ${c.truth}</b>${c.proof}</div><div class="hint"><div class="avatar">${avatar((c.person+2)%4)}</div><span><b>${c.friend}</b>：${c.tip}</span></div>
<button class="action hot" data-do="continue">${game.i===4?'查看我的辨谣报告':'下一条消息'} ${icon('next')}</button></div>`
panel.showModal();tone(gain>=10?850:gain?610:350)
}
function endingData(){
const endings={
source:{
context:{tag:'证据传播者结局',title:'你把查证方法传下去了',desc:'你先贴出处，又把适用对象说完整。群友开始在转发前问来源和条件，消息的速度慢了下来。',class:'good'},
pause:{tag:'证据待补结局',title:'你把方向交给了下一条证据',desc:'你已经建立了查来源的习惯，但中途仍有一处条件没有说完。群友愿意等你把证据补齐。',class:''},
noise:{tag:'及时纠偏结局',title:'你在扩散前拉回了重点',desc:'你曾经把证据带进群聊，第三关却留下了误解。最后的核验让大家重新看见了完整条件。',class:''}},
pause:{
context:{tag:'谨慎校准结局',title:'你在中途校准了方向',desc:'你没有急着下结论，并在关键处补上了来源和限定条件，群聊重新找回了准确的说法。',class:'good'},
pause:{tag:'留白观察结局',title:'你给真相留出了时间',desc:'你保持了谨慎，也承认还有证据要等。群友没有马上扩散，正式公告成为下一步。',class:''},
noise:{tag:'误传追回结局',title:'你发现误解已经换了好几种说法',desc:'你看见了消息如何在转发中变形。最后的查证让一部分人停下来，但仍有版本已经离开了原群。',class:'bad'}},
spread:{
context:{tag:'迟到校准结局',title:'你追上了消息，却没忘记补条件',desc:'消息已经跑远，但你在中途补上了来源和适用对象。部分群友回到了准确的说法。',class:''},
pause:{tag:'扩散追踪结局',title:'你开始沿着转发链追回来源',desc:'你没有继续扩大误会，却要面对已经出现的多个版本。查证从原帖开始重新展开。',class:''},
noise:{tag:'扩散回声结局',title:'你追上了已经跑远的消息',desc:'一条未经核验的说法已经留下了许多版本。你最后开始补证据，但还要花更多力气把误解追回来。',class:'bad'}}
}
return (endings[game.route]||endings.pause)[game.route2]||endings.pause.pause
}
function report(){
const score=game.score,good=game.points.filter(x=>x>=10).length
const r=route(),ending=endingData()
app.className='end';app.innerHTML=topbar(true)+`<main class="wrap"><section class="sheet report"><span class="tag ${ending.class}">${ending.tag}</span><div class="ending-route">${r.mark} ${r.name}${game.route2?' → '+({context:'条件线',pause:'等待线',noise:'误传线'}[game.route2]):''}</div><h2>${ending.title}</h2>${endingScene()}<div class="detective">${detective()}</div><div class="score">${score}<small> / 60 分</small></div><p>${ending.desc}</p>
<div class="stats"><div><b>${good}</b>次拦截</div><div><b>${5-good}</b>次风险</div><div><b>${game.points.reduce((a,x)=>a+x,0)}</b>分</div></div>${propagation()}
<div class="review"><details open><summary>复盘这 5 次判断 <span>${icon('book')}</span></summary>${game.logs.map((l,i)=>`<p><b>${i+1}. ${l.title}</b><br>${l.choice}<br><span style="color:${l.gain>=10?'#08754a':l.gain?'#9a6b00':'#d32f28'}">${l.gain>=10?'✓ 证据优先':l.gain?'△ 暂缓扩散':'× 传播风险'}</span></p>`).join('')}</details></div>
<button class="action hot" data-do="restart">${icon('again')}再玩一次</button><button class="action" data-do="share">${icon('send')}生成我的挑战卡</button></section><footer class="caption">${note}</footer></main>`;updateSpread()
}
function help(){
panel.innerHTML=`<div class="dialogTop"><h2>${icon('help')}玩法说明</h2><button data-do="close">${icon('close')}</button></div><p>你会在天津小满夜市的群聊里遇到 5 条消息。每条消息都能先打开两条线索，再决定是否把它发给更多人。</p><p>结算会看你是否优先查找来源、时间、地点和限定条件。分数只是游戏反馈，不能代表真实的辨谣能力。</p><p><b>小提示</b> 看到“转发就有奖”、旧视频换新标题、被裁掉的照片和“明天一定有”的说法时，先停一下。</p>`
panel.showModal()
}
function handle(ev){
const b=ev.target.closest('[data-do]');if(!b)return
const a=b.dataset.do;tone()
if(a==='sound'){sound=!sound;home()}else if(a==='help')help();else if(a==='close')panel.close();else if(a==='back'||a==='restart'){game={i:0,score:0,points:[],reach:0,logs:[],lastGain:null,lastChoice:'',route:null,route2:null,impact:0,peakRound:0,corrections:0};home()}else if(a==='start'){game={i:0,score:0,points:[],reach:0,logs:[],lastGain:null,lastChoice:'',route:null,route2:null,impact:0,peakRound:0,corrections:0};play()}else if(a==='clue')showClue(+b.dataset.clue);else if(a==='choice')showChoice(+b.dataset.choice);else if(a==='continue'){panel.close();if(game.i===4)report();else{game.i++;play()}}else if(a==='video'){b.classList.add('active');tone(430)}else if(a==='share')share();else if(a==='copy-share')copyShare()}
document.addEventListener('click',handle)
document.addEventListener('input',ev=>{if(ev.target&&ev.target.id==='spreadRange')updateSpread()})
function shareText(){return '我在《谣言模拟器》里走了'+route().name+'，拿到 '+game.score+'/60 分。你能守住真相吗？'}
function posterData(){
const canvas=document.createElement('canvas');canvas.width=900;canvas.height=1200
const c=canvas.getContext('2d'),r=route(),ending=endingData()
c.fillStyle=game.route==='source'?'#d9f7e8':game.route==='spread'?'#ffd9d0':'#fff1ac';c.fillRect(0,0,900,1200)
c.fillStyle='#142746';c.fillRect(44,44,812,1110)
c.fillStyle='#ffdc48';c.font='900 34px "Microsoft YaHei","Noto Sans SC",sans-serif';c.fillText('津门鉴真社 · 挑战卡',82,118)
c.fillStyle='#fffdf1';c.font='900 54px "Microsoft YaHei","Noto Sans SC",sans-serif';c.fillText('谣言模拟器',82,215)
c.font='700 28px "Microsoft YaHei","Noto Sans SC",sans-serif';c.fillText('你能守住真相吗？',84,270)
c.fillStyle=game.route==='source'?'#62d5aa':game.route==='spread'?'#ff756d':'#ffd45d';c.beginPath();c.roundRect(82,330,736,190,22);c.fill()
c.fillStyle='#142746';c.font='900 32px "Microsoft YaHei","Noto Sans SC",sans-serif';c.fillText(ending.tag,118,395);c.font='900 46px "Microsoft YaHei","Noto Sans SC",sans-serif';c.fillText(game.score+'/60 分',118,470)
c.font='700 26px "Microsoft YaHei","Noto Sans SC",sans-serif';c.fillText(r.name+' → '+({context:'条件线',pause:'等待线',noise:'误传线'}[game.route2]||''),118,515)
c.fillStyle='#fffdf1';c.font='700 25px "Microsoft YaHei","Noto Sans SC",sans-serif';c.fillText('最大触达 '+(10**Math.max(1,game.peakRound)).toLocaleString('zh-CN')+' 人',82,650);c.fillText('最终纠正 '+(game.corrections?Math.min(10**Math.max(1,game.peakRound),10**Math.min(Math.max(1,game.peakRound),game.corrections)):0).toLocaleString('zh-CN')+' 人',82,710)
c.font='600 23px "Microsoft YaHei","Noto Sans SC",sans-serif';c.fillText('查来源 · 看时间 · 保留条件',82,820);c.fillText('情节纯属虚构 · AI 技术辅助生成',82,1080)
c.fillStyle='#ffdc48';c.font='800 24px "Microsoft YaHei","Noto Sans SC",sans-serif';c.fillText('邀请朋友一起挑战',82,1000)
return canvas.toDataURL('image/png')
}
function share(){
const data=posterData(),text=shareText()
panel.innerHTML=`<div class="dialogTop"><h2>${icon('send')}我的挑战海报</h2><button data-do="close">${icon('close')}</button></div><img class="poster-preview" src="${data}" alt="谣言模拟器挑战海报"><p class="poster-note">海报可以保存到手机，再发到群聊或朋友圈。</p><div class="poster-actions"><a class="action hot" download="谣言模拟器-挑战卡.png" href="${data}">${icon('download')}下载海报</a><button class="action" data-do="copy-share">${icon('book')}复制挑战文案</button></div>`
panel.showModal();panel.dataset.shareText=text
}
async function copyShare(){
const text=panel.dataset.shareText||shareText()
try{await navigator.clipboard.writeText(text)}catch(e){}
panel.innerHTML=`<div class="dialogTop"><h2>${icon('check')}挑战文案已复制</h2><button data-do="close">${icon('close')}</button></div><p>把这句话和刚才的海报一起发给朋友。</p><div class="record"><p>${text}</p></div>`;panel.showModal()
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.open)panel.close()})
