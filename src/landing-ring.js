import * as T from 'three'
import {landing} from './landing.js'

// One quad per local player. The ring contracts as the character approaches.
export function landingRing(root,index){
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{phase:{value:0},alpha:{value:1},tint:{value:new T.Vector3()}},
    vertexShader:`
      varying vec2 p;
      void main(){
        p=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 p;
      uniform float alpha,phase;
      uniform vec3 tint;
      void main(){
        float r=length(p);
        float aa=clamp(fwidth(r),.01,.087);
        float a=atan(p.y,p.x);
        float cut=smoothstep(.04,.26,abs(sin(a*2.+phase)));
        float band=(1.-smoothstep(.055,.055+aa,abs(r-.67)))*cut;
        float rim=1.-smoothstep(.011,.011+aa,abs(r-.505));
        float spark=1.-smoothstep(.106,.11+aa,abs(p.y)+abs(p.x));
        float halo=max(0.,1.-abs(r-.64)*3.16);
        vec3 col=mix(vec3(.026,.163,.41),tint,smoothstep(.0,.5,band+spark+rim));
        col=mix(col,vec3(1.),clamp(rim+spark+band*.193,0.,1.));
        float opacity=max(halo*.54,max(spark,max(rim*.87,band)));
        gl_FragColor=vec4(col,alpha*opacity);
      }`
  })
  const mesh=new T.Mesh(new T.PlaneGeometry(2.62,2.62),material)
  mesh.rotation.x=-Math.PI/2;mesh.renderOrder=7;mesh.visible=false
  root.add(mesh)
  return (sim,p,show)=>{
    const spot=show&&landing(sim,p)
    mesh.visible=!!spot
    if(!spot)return
    const {x,y,s,turn,alpha,edge}=spot
    if(y< -2){mesh.visible=false;return}
    mesh.position.set(x,y,-s)
    mesh.scale.setScalar(.84+Math.min(.33,spot.time*.45))
    const u=material.uniforms
    u.phase.value=turn
    u.alpha.value=alpha
    if(edge<.57)u.tint.value.set(1,.32,.08)
    else if(index===1)u.tint.value.set(1,.31,.81)
    else u.tint.value.set(1,.91,.12)
  }
}
