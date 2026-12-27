const ink='#142746'
function svg(view, shapes,cls=''){
return '<svg aria-hidden="true" class="'+cls+'" viewBox="'+view+'" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round">'+shapes+'</svg>'
}
const many=(n,cb)=>Array.from({length:n},(_,i)=>cb(i)).join('')
const star=(x,y,s,c='#fff')=>'<path transform="translate('+x+' '+y+') scale('+s+')" fill="'+c+'" stroke-width="3.6" d="M0-22Q4-3 19 0Q3 3 0 23Q-3 4-19 0Q-3-3 0-22Z"/>'
function rumor(x,y,a,s){
return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><g class="hover">
<path d="M-64-13h-36m8 25h-30m43 2h-4" stroke-width="5"/>
<path d="M-43-29h80q13 0 13 14v39q0 14-13 14H12L-8 52l2-14h-37Q-56 38-56 24v-39q0-14 13-14Z" fill="#d82c37" stroke-width="5"/>
<path d="M-43-29h80q13 0 13 14v28q0 14-13 14h-80q-13 0-13-14v-28q0-14 13-14Z" fill="#ff584c" stroke-width="4"/>
<path d="M-47-11q-1-10 10-10h13" stroke="#ffaf8d" stroke-width="5"/>
<path d="M-31-9L-9 0Q-28 12-31-9M29-9L9 0Q26 11 29-9" fill="#142746" stroke-width="4"/>
<path d="M-19 10q18 9 36 0l-8 10-9-4-10 5Z" fill="white" stroke-width="3"/></g></g>`
}
function detective(){return svg('0 0 640 560',`
<g stroke-width="7">
${rumor(135,58,-15,.78)}${rumor(565,387,16,.78)}
<path d="M87 298l-38 7m51 15-26 12m52 115-38 22m70-1-55 38m394-377 37-29m-25 51 56-25" stroke-width="6"/>
${star(56,227,1.1)}${star(490,69,.98)}${star(560,220,.67,'#ff584c')}${star(90,388,.7)}${star(427,491,1.2)}
<g class="float">
<!-- scarf tails and back foot -->
<path fill="#ff5047" d="M355 332C444 291 470 359 519 293L505 234Q553 278 608 257Q535 386 389 371L369 382Q467 344 489 403l-40-4-1 34Q408 375 354 399Z"/>
<path d="M380 344Q501 350 545 305M373 368Q414 369 444 385" stroke="#b82634" stroke-width="6"/>
<path fill="#fff9e9" d="M359 417Q381 410 406 435L423 411Q444 389 462 409Q485 433 444 471Q414 506 353 464Z"/>
<path d="M449 418q-14 7-17 21" stroke="#ffbf91" stroke-width="6"/>
<path fill="#2d73cf" d="M232 424l127-30 41 40-37 48-55-21-25 29-68-29Z"/>
<path fill="#fff8e5" d="M218 448Q267 442 274 477Q284 520 237 533Q197 543 184 506Q169 468 218 448Z"/>
<path d="M191 494q-2 33 35 30 16-1 28-19-37 14-63-11" fill="#ffcf95" stroke="none"/>
<!-- coat -->
<path fill="#1989d9" d="M245 335Q207 359 194 431Q276 483 333 441L345 427 351 446Q400 443 419 414L373 331Z"/>
<path fill="#4ed2f2" stroke="none" d="M241 350L225 429Q272 455 322 431L329 354Z"/>
<path fill="#1260b7" d="M332 355l7 69m-60-72 19 39 17-33m51-1-6 33-19-33" stroke-width="5"/>
<circle cx="317" cy="400" r="6" fill="#ffe056" stroke-width="4"/><circle cx="318" cy="423" r="6" fill="#ffe056" stroke-width="4"/>
<path fill="#38beee" d="M366 345Q402 319 433 353Q459 377 425 399Q412 411 391 395L367 382"/>
<path fill="#fff7e1" d="M418 356Q420 339 434 341Q464 329 476 357Q487 391 450 394Q422 398 417 378Q414 370 426 366" stroke-width="6"/>
<path fill="#ff5742" d="M214 306Q306 350 382 303L393 342Q305 391 214 341Q201 326 214 306Z"/>
<path d="M244 334q63 26 129-2" stroke="#b52631" stroke-width="5"/>
<!-- dumpling head -->
<path fill="#fff6d9" d="M152 197Q176 107 311 107Q441 98 475 212Q514 331 356 345Q206 361 153 295Q119 255 152 197Z"/>
<path fill="#ffcf98" stroke="none" d="M148 224Q135 307 267 325Q412 343 467 275Q436 350 288 341Q123 332 148 224"/>
<path fill="#fff" stroke="none" d="M219 236Q216 131 350 135Q451 133 465 237Q459 300 319 306Q224 294 219 236"/>
<g fill="#ff997b" stroke="none"><ellipse cx="410" cy="268" rx="23" ry="13"/><ellipse cx="264" cy="274" rx="21" ry="13"/></g>
<path d="M401 265l-3 6m15-7-3 6m15-6-3 6" stroke-width="3" stroke="#d95245"/>
<path fill="#142746" d="M374 215q22-5 20 22-1 21-15 18-13-3-13-21 0-14 8-19" stroke-width="3"/>
<circle fill="white" stroke="none" cx="376" cy="226" r="6"/>
<path d="M358 218l36-18" stroke-width="10"/>
<path fill="#732a3d" d="M303 271Q329 278 350 265Q348 302 327 303Q312 302 303 271Z" stroke-width="5"/>
<path fill="#ff7566" d="M315 292q10-14 28-6-14 25-28 6" stroke="none"/>
<!-- detective cap -->
<g transform="rotate(-10 290 128)">
<ellipse cx="271" cy="44" rx="24" ry="17" fill="#ff6143"/>
<path d="M142 119Q119 118 107 83Q85 108 109 151L153 181Z" fill="#177ad2"/>
<path d="M126 161Q144 41 272 43Q395 38 429 146Q247 135 162 198L125 193Z" fill="#35bff2"/>
<path fill="#1465c0" stroke="none" d="M130 158Q166 56 253 49Q186 87 197 165L166 191L130 188Z"/>
<path d="M281 46Q230 67 238 161M305 48Q346 73 357 136" stroke-width="5"/>
<path d="M175 113l14-13m-7 27 14-12m-3 26 11-10m39-58q38-26 87 3" stroke="#9cf4ff" stroke-width="8"/>
<path fill="#1461b7" d="M123 154L154 141Q223 146 238 177L185 229Q106 230 123 154Z"/>
<path fill="#299df0" d="M205 162Q268 123 421 129Q460 134 467 155Q482 204 392 183Q305 161 218 189Z"/>
<path d="M233 168Q321 141 421 155Q452 159 452 175" stroke="#94edff" stroke-width="7"/>
<circle cx="299" cy="103" r="30" fill="#ffb827" stroke-width="6"/>
<circle cx="295" cy="99" r="24" fill="#ffe766" stroke="none"/>
<path d="M285 102l9 9 18-21" stroke-width="7"/>
</g>
<!-- magnifying glass and hand -->
<path d="M175 303l-66 87" stroke-width="41"/><path d="M175 303l-66 87" stroke="#ff6947" stroke-width="27"/>
<path d="M186 295l-23 31" stroke-width="46"/><path d="M186 295l-22 29" stroke="#ffce48" stroke-width="32"/>
<circle cx="216" cy="239" r="103" fill="#3286da"/><circle cx="222" cy="234" r="101" fill="#fff"/>
<circle cx="222" cy="234" r="88" fill="#a6eeff" stroke-width="6"/>
<circle cx="230" cy="241" r="77" fill="#d3f9fb" stroke="none"/>
<ellipse cx="239" cy="240" rx="37" ry="45" fill="#142746"/>
<circle cx="224" cy="224" r="15" fill="white" stroke="none"/><circle cx="254" cy="256" r="7" fill="#fff" stroke="none"/>
<path d="M191 188l76 19" stroke-width="13"/>
<path d="M150 239q0-40 30-60m-26 83 3 9m108 22 14-13" stroke="white" stroke-width="12"/>
<path fill="#2e9ee9" d="M232 344Q216 324 192 336L154 358L174 401Q219 409 248 375"/>
<path fill="#fff5db" d="M134 339Q128 321 151 323Q188 330 190 359Q191 390 158 392Q121 393 116 369Q106 361 118 350Q116 339 134 339Z" stroke-width="6"/>
<path d="M121 351l14 3m-12 12 12 2" stroke-width="5"/>
</g>
</g>`,'detective')}
function city(){
const wheel=many(28,i=>`<g transform="rotate(${i*360/28})"><path d="M0 0L-18-151M0 0L18-151" stroke-width="1.6"/><circle cy="-161" r="7.2" fill="#ff7b50" stroke-width="3"/></g>`)
let front=many(23,i=>{
const h=[96,64,104,76,51,100,86][i%7]
return `<g transform="translate(${i*80-11} ${395-h})"><rect width="80" height="${h}" fill="${['#fff3cc','#ffbc71','#ffe09b'][i%3]}"/><path fill="#fa7451" d="M-3 3L12-18H68L83 3Z"/>${many(i%7===4?1:2,j=>many(4,k=>`<path d="M${10+17*k} ${15+30*j}v12" stroke-width="7"/>`))}<path d="M0 ${h-12}h80"/></g>`
})
return svg('0 0 1800 460',`
<g stroke-width="4" stroke="#285275">
<g fill="#fffbe4" stroke="none"><path d="M0 219Q43 195 60 203Q71 126 148 162Q201 67 272 159Q325 152 325 198Q370 180 413 216Q529 221 558 287H0ZM1188 281Q1234 208 1347 207Q1359 144 1427 157Q1513 57 1588 173Q1655 133 1681 188Q1785 162 1800 117V345Z"/></g>
<g fill="#a4dfeb" stroke="#518da4" stroke-width="2">${many(42,i=>{let h=65+Math.floor((Math.sin(i*124)+1)*47);return `<path d="M${44*i} 357v-${h}h53v${h}Z"/>`})}</g>
<g transform="translate(298 202)" fill="none">
<circle r="155" fill="#fffbea" fill-opacity=".52"/><circle r="144"/>${wheel}
<path fill="#f9faf3" d="M-95 199L-9-9L7-9L96 199L75 199L0 23L-75 199Z"/><circle r="15" fill="#ffb932"/></g>
<g fill="#81d1ee"><path d="M524 342V181L570 123L585 342ZM609 352V228L658 180V342ZM1460 360V128L1508 63L1525 360Z"/><path d="M550 171v152m933-190v167m18-203v207" stroke="#f6ffff" stroke-width="7"/></g>
${front}
<g transform="translate(1617 207)" fill="#ffda88">
<path d="M-42 180V10h84v170M-52 14L-37-4Q-33-43 0-55Q33-43 37-4L52 14Z" fill="#ff9561"/>
<path d="M0-83v28M-48 84h96M-49 105h98M-48 25h96"/><circle cy="54" r="21" fill="#fff9ed"/><path d="M0 42v12l11 4m-32 67v28m20-28v28m20-28v28" stroke-width="6"/></g>
<path fill="#55caed" d="M0 385h1800v100H0Z"/><path fill="#fff5d7" d="M0 370h1800v14H0z"/>
<path d="M0 397H1800M0 427h113m44 0h199m68 15h77m25-28h121m457-6h195m98 29h222m57-22h124" stroke="#e2faff" stroke-width="6"/>
</g>`,'city')}
