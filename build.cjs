const fs=require('fs')
const read=n=>fs.readFileSync(__dirname+'/'+n,'utf8')
const load=n=>fs.existsSync(__dirname+'/'+n)?read(n):''
const html=read('base.html').replace('/*STYLE*/',()=>read('design.css')+load('game.css')).replace('/*CODE*/',()=>read('art.js')+'\n'+read('ui.js')+'\n'+read('story.js')+'\n'+load('game.js'))
fs.writeFileSync(__dirname+'/index.html',html)
new Function(html.split('<script>')[1].split('</script>')[0])
