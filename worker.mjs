import { party } from './server.mjs'
import lobby from './dist/client/index.html'

// Static assets are built into dist/client. Some Workers environments invoke
// this handler only for paths that do not have a matching static file.
export default {
  async fetch(request, env) {
    const {pathname}=new URL(request.url)
    if(pathname==='/api/party') {
      return await party(request,env.DB)
    }
    if(request.method!=='GET' && request.method!=='HEAD') {
      return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}})
    }
    if(pathname==='/' || pathname==='/index.html') {
      return new Response(request.method==='HEAD'?null:lobby,{
        headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}
      })
    }
    if(env.ASSETS?.fetch)return env.ASSETS.fetch(request)
    return new Response('Not found',{status:404})
  }
}
