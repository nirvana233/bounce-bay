import * as T from 'three'

// The depth pass sees nearby moving toys and obstacles. Environment geometry,
// decals and the receiver surfaces stay on the regular camera layer.
export function casts(root) {
  root.traverse(m=>{ if(m.isMesh) m.layers.enable(4) })
}

const blue = new T.Vector3(.25,.23,.12)
const dusk = new T.Vector3(.28,.26,.15)
const moon = new T.Vector3(.20,.19,.14)
export class Sunlight {
  constructor(stage) {
    const size=1024
    const depth=new T.DepthTexture(size,size,T.UnsignedIntType)
    depth.minFilter=depth.magFilter=T.LinearFilter
    depth.compareFunction=T.LessEqualCompare
    this.target=new T.WebGLRenderTarget(size,size,{depthTexture:depth,generateMipmaps:false})
    this.depth=new T.MeshDepthMaterial({side:T.DoubleSide})
    this.depth.colorWrite=false
    this.cam=new T.OrthographicCamera(-16,16,15,-15,.3,72)
    this.cam.layers.set(4)
    this.dir=new T.Vector3(...[[-.52,1,-.71],[-.59,.87,-.91],[.63,1,-.5]][stage]).normalize()
    this.stage=stage
    this.focus=new T.Vector3()
    this.lightSpace=new T.Matrix4()
    this.lightSpaceBias=new T.Matrix4().set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1)
    this.uniforms={
      bbSunDepth:{value:depth},
      bbSunSpace:{value:this.lightSpace},
      bbShadeTint:{value:[blue,dusk,moon][stage]},
      bbSunBlur:{value:(stage===1?1.5:1.21)/size}
    }
  }
  capture(renderer,scene,hero) {
    const {cam,focus,target}=this
    if(this.stage===2)focus.set(0,0,0)
    else focus.set(hero.x*.42,1,-hero.s-9)
    cam.position.copy(focus).addScaledVector(this.dir,32)
    cam.lookAt(focus)
    cam.updateMatrixWorld()
    // Match camera translation to the shadow texel grid so the edges do not
    // shimmer during a slow approach to a gate or a moving platform.
    const local=cam.matrixWorldInverse.elements
    local[12]=Math.round(local[12]*target.width/32)*32/target.width
    local[13]=Math.round(local[13]*target.height/30)*30/target.height
    cam.matrixAutoUpdate=false
    cam.matrixWorldAutoUpdate=false
    cam.matrixWorld.copy(cam.matrixWorldInverse).invert()
    this.lightSpace.copy(this.lightSpaceBias).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse)
    const oldTarget=renderer.getRenderTarget(),bg=scene.background,old=scene.overrideMaterial
    scene.background=null
    scene.overrideMaterial=this.depth
    try{
      renderer.setRenderTarget(target)
      renderer.render(scene,cam)
    } finally {
      renderer.setRenderTarget(oldTarget)
      scene.overrideMaterial=old
      scene.background=bg
      cam.matrixAutoUpdate=true
      cam.matrixWorldAutoUpdate=true
    }
  }
  dispose(){
    this.target.dispose()
    this.depth.dispose()
  }
}

// A rotated four-tap filter over the hardware depth compare. A second, wider
// ring smooths the transition on the closest surfaces.
export const receiverVertex=`
#ifdef BB_CAST
  uniform mat4 bbSunSpace;
  varying vec3 bbLightCoord;
  void bbLightPosition(){
    bbLightCoord=(bbSunSpace*modelMatrix*vec4(position,1.)).xyz;
  }
#else
  void bbLightPosition(){}
#endif
`
export const receiverFragment=`
#ifdef BB_CAST
  uniform highp sampler2DShadow bbSunDepth;
  uniform vec3 bbShadeTint;
  uniform float bbSunBlur;
  varying vec3 bbLightCoord;
  vec3 sunFilter(vec3 color){
    vec3 q=bbLightCoord;
    float mask=min(min(q.x,1.-q.x),min(q.y,1.-q.y));
    if(mask<=0.)return color;
    q.z-=.00105;
    vec2 r=vec2(.92388,.38268)*bbSunBlur;
    vec2 v=vec2(r.y,-r.x);
    float light=texture(bbSunDepth,q+vec3(r,0.))+texture(bbSunDepth,q-vec3(r,0.))+
                texture(bbSunDepth,q+vec3(v,0.))+texture(bbSunDepth,q-vec3(v,0.));
    vec2 a=1.29*(r+v),b=1.29*(r-v);
    light+=texture(bbSunDepth,q+vec3(a,0.))+texture(bbSunDepth,q-vec3(a,0.))+
           texture(bbSunDepth,q+vec3(b,0.))+texture(bbSunDepth,q-vec3(b,0.));
    float coverage=(1.-light*.125)*smoothstep(.0,.105,mask);
    return color*(1.-bbShadeTint*coverage);
  }
#else
  vec3 sunFilter(vec3 color){return color;}
#endif
`
