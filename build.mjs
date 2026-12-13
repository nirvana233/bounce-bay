import {createRequire} from 'node:module'
import {resolve} from 'node:path'
import {mkdir,cp,stat} from 'node:fs/promises'
const search=process.env.BB_TOOLS || process.cwd()
const req=createRequire(resolve(search, 'package.json'))
const esbuild=req('esbuild')
const common={bundle:true,platform:'browser',nodePaths:[resolve(search,'node_modules')],logLevel:'info'}
await esbuild.build({...common,
  entryPoints:['src/main.js'], outfile:'dist/client/game.js',
  target:'es2020', minify:true, legalComments:'inline',format:'iife'
})
await esbuild.build({...common,
  entryPoints:['worker.mjs'], outfile:'dist/server/index.js',
  loader:{'.html':'text'},target:'es2022',format:'esm'
})
await cp('drizzle','dist/drizzle',{recursive:true})
const manifest='.openai/hosting.json'
if(await stat(manifest).catch(()=>false)){
  await mkdir('dist/.openai',{recursive:true})
  await cp(manifest,'dist/'+manifest)
}
