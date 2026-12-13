// Build a self-contained H5 for the offline edition and the recording studio.
// All media is embedded at build time, no network or filesystem access at runtime.
import {readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import path from 'node:path'
const dir=fileURLToPath(new URL('./dist/client/',import.meta.url))
const mime={webp:'image/webp',woff2:'font/woff2',mp4:'video/mp4',mp3:'audio/mpeg',ogg:'audio/ogg',m4a:'audio/mp4',png:'image/png',jpg:'image/jpeg'}
export function single(){
 const files={}
 for(const f of ['assets','lib','audio']){
   if(!existsSync(path.join(dir,f)))continue
   for(const entry of readdirSync(path.join(dir,f),{withFileTypes:true})){
     const filename=f+'/'+entry.name
     const type=mime[filename.split('.').pop()]
     if(!entry.isFile()||!type||entry.name==='share.jpg')continue
     files[filename]='data:'+type+';base64,'+readFileSync(path.join(dir,filename)).toString('base64')
   }
 }
 const stringFor=name=>readFileSync(path.join(dir,name),'utf8')
 const html=stringFor('index.html').replace('data-rooms="yes"','data-rooms="no"').replace(/<meta property="og:image[^>]*>/g,'').replace(/<link rel="preload"[^>]*>/g,'').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+stringFor('style.css')+'</style>')
 .replace('<script defer src="game.js"></script>','')
 .replace(/(?:assets|lib)\/[a-z0-9.-]+/gi,match=>files[match]||match)
 for(const key of Object.keys(files))if(key.startsWith("lib/"))delete files[key]
 const attribution=readdirSync(path.join(dir,'licenses')).map(f=>stringFor('licenses/'+f)).join('\n\n')
 const js='/*!\n'+attribution.replaceAll('*/','* /')+'\n*/\nwindow.BB_FILES='+JSON.stringify(files)+';\n'+stringFor('game.js')
 return html.replace('</body>',()=>'<script>'+js.replaceAll('</script','<\\/script')+'</script></body>')
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 writeFileSync(process.argv[2]||'BounceBay.html',single())
}
