// All palette values in this file are display-referred, matching the toy shader in art.js.
import * as T from 'three'

const themes = [
  {
    fog: [0xace8ff, 34, 116],
    sun: [-.48, .195, -1],
    sky: 0x176be9, middle: 0x0aa9ff, horizon: 0xc6f4ff, bloom: 0xffe199,
    cloud: 0xbac9f7, cloudTop: 0xfffcfe, shade: 0x91b5f1, key: 0xfffbed,
    water: 0x05dcca, deep: 0x039fe7, shallows: 0x7dffde, glitter: 0xe5ffff
  },
  {
    fog: [0xffbaca, 32, 110],
    sun: [-.39, .098, -1],
    sky: 0x5547db, middle: 0xff659f, horizon: 0xffd99c, bloom: 0xffb054,
    cloud: 0xa574c3, cloudTop: 0xffcfb7, shade: 0x9a7bdc, key: 0xffddad,
    water: 0x695edb, deep: 0xff8cbd, shallows: 0xffb8cf, glitter: 0xffe4aa
  },
  {
    fog: [0x6b66c1, 38, 125],
    sun: [.49, .28, -1],
    sky: 0x0e144e, middle: 0x4044bb, horizon: 0xf383e4, bloom: 0x82ffe8,
    cloud: 0x2d317b, cloudTop: 0x9777db, shade: 0x5152b4, key: 0x7addff,
    water: 0x0d1a6e, deep: 0x471987, shallows: 0x24a8ea, glitter: 0x6affde
  }
]
export const worldFog = stage => new T.Fog(...themes[stage].fog)

export function worldUniforms(stage) {
  const t = themes[stage]
  const uniforms = {
    uTime: {value: 0}, uSun: {value: new T.Vector3(...t.sun).normalize()},
    uStage: {value: stage}, uFog: {value: new T.Color(t.fog[0]).convertLinearToSRGB()}
  }
  for (const [name, hex] of Object.entries(t)) {
    if (typeof hex === 'number') uniforms['u'+name] = {value:new T.Color(hex).convertLinearToSRGB()}
  }
  return uniforms
}

// The sky sits exactly on the far plane. Opaque foreground blocks the expensive lighting.
const environment = `
uniform float uTime;
uniform int uStage;
uniform vec3 uSun, uFog, usky, umiddle, uhorizon, ubloom;
uniform vec3 ucloud, ucloudTop, ushade, ukey;
uniform vec3 uwater, udeep, ushallows, uglitter;
float saturateBB(float v){ return clamp(v,0.,1.); }
float sqBB(float v){ return v*v; }
float twinkleBB(vec2 p){
  // A four-point glint, with broad glow and a bright pin centre.
  p=abs(p);
  return pow(max(0.,1.-length(p)),2.) + .8*max(0.,1.-max(p.x,p.y))*
    max(0.,1.-min(p.x,p.y)*16.);
}
vec3 auroraBB(vec2 q) {
  float t=uTime*.17;
  float bend = sin(4.6*q.x+t)*.11 + sin(8.*q.x-t*.6)*.041;
  float a = q.y - (.32+bend);
  float b = q.y - (.44 - .1*sin(4.9*q.x-t));
  float w = .77+.17*sin(94.*q.x+15.*a+t)+.06*cos(264.*q.x-8.*a);
  vec3 c = vec3(.04,.93,.84)*exp(-abs(a)*9.)*smoothstep(-.015,.024,a);
  c += vec3(.65,.24,1.)*exp(-abs(b)*7.)*smoothstep(-.014,.031,b);
  return w*c;
}
`
export const skyVertex = `
varying vec3 vRay;
void main(){
  vRay = vec3((position.x+projectionMatrix[2][0])/projectionMatrix[0][0],
              (position.y+projectionMatrix[2][1])/projectionMatrix[1][1],-1.) * mat3(viewMatrix);
  gl_Position=vec4(position.xy,1.,1.);
}`

export const skyFragment = environment+`
varying vec3 vRay;
void main(){
  vec3 d=normalize(vRay);
  float h=max(0.,d.y);
  vec3 c=mix(uhorizon,umiddle,1.-exp(-h*8.));
  c=mix(c,usky,smoothstep(.085,.68,h));
  vec2 p=(d-uSun).xy;
  float radius=length(d-uSun);
  float angle=atan(p.y,p.x+.00001);
  if(uStage==2){
    c+=auroraBB(vec2(d.x,h))*.76;
    vec2 st=vec2(atan(d.x,d.z),asin(d.y))*46.;
    vec2 g=floor(st);
    vec2 r=fract(sin(vec2(dot(g,vec2(92.7,13.4)),dot(g,vec2(41.4,73.5))))*785.47);
    float glint=twinkleBB((fract(st)-r*.67-.165)*5.8)*r.y;
    c += (.6+.4*sin(uTime*2.1+g.x))*glint*smoothstep(.01,.17,h);
  }
  float rays=uStage==2?.25:.17+.088*sin(14.*angle)+.055*sin(37.*angle)+.036*sin(61.*angle);
  float disk=uStage==1?.048:.036;
  c+=ubloom*(.31+rays)*exp(-4.*radius);
  c+=ubloom*.45*exp(-19.*radius);
  c=mix(c,vec3(1.,1.,uStage==1?.83:1.),1.-smoothstep(disk-.001,disk+.001,radius));
  gl_FragColor=vec4(c,1.);
}`

export const oceanVertex = `
varying vec3 vWorld;
void main(){
  vWorld = vec3(position.x + cameraPosition.x,-4.,position.y + cameraPosition.z);
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld,1.);
}`
export const oceanFragment = environment+`
varying vec3 vWorld;
uniform sampler2D uWave;
uniform sampler2D uShore;
uniform vec2 uMapScale;
void main(){
  vec3 viewDir = normalize(cameraPosition-vWorld);
  float t = uTime;
  vec2 w = vWorld.xz;
  vec2 uv = w*vec2(.027,.040);
  vec4 n1 = texture2D(uWave,uv+vec2(.007*t,-.012*t));
  vec4 n2 = texture2D(uWave,uv.yx*vec2(.61,.9) + vec2(-.012*t,.009*t)+.026*(n1.rg-.5));
  vec2 ripple = n1.rg+n2.gr-1.;
  float caustic = max(n1.b,n2.b);
  float d = distance(cameraPosition,vWorld);
  float fresnel = pow(max(0.,1.-viewDir.y+.061*ripple.y),2.);
  vec2 lookup = (w + ripple*vec2(1.,1.6))*uMapScale + vec2(.5,.25);
  vec4 shore = texture2D(uShore,lookup);
  float surf = smoothstep(.42,.93,shore.r);
  vec3 c = mix(uwater,udeep,saturateBB(fresnel*1.31+.08*ripple.y));
  c = mix(c,ushallows,.64*shore.r);
  c *= 1.-shore.g*.27;
  c += (.039*ripple.x + .062*ripple.y)*vec3(.56,1.,1.);
  c += uglitter*caustic*(.13+.18*surf)*(1.-smoothstep(11.,45.,d));
  // A reflected sky glow above the far water, dappled by the travelling normal field.
  vec3 refl=reflect(-viewDir,normalize(vec3(ripple.x*.115,1.,ripple.y*.081)));
  float glimmer = pow(saturateBB(dot(refl,uSun)),30.);
  c = mix(c,uhorizon,smoothstep(69.,165.,d)*.62);
  c += ubloom*(.27*glimmer+.78*pow(glimmer,11.));
  float streak = smoothstep(.31,.82,n1.a+n2.a-.72);
  c += uglitter * (.16+.64*glimmer) * streak;
  #if BB_REFLECT
    // Follow the reflected ray across the same shoreline texture. No second scene render.
    vec2 stride=(refl.xz/max(.19,viewDir.y+.054*ripple.y))*uMapScale;
    float nearBank=texture2D(uShore,lookup+stride*.72).b;
    float midBank=texture2D(uShore,lookup+stride*2.1).b;
    float crown=texture2D(uShore,lookup+stride*(5.9+.73*ripple.x)).a;
    float cover=.59*nearBank+.41*midBank;
    vec3 mirror=uStage==0?vec3(.04,.52,.61):uStage==1?vec3(.51,.23,.49):vec3(.08,.09,.31);
    float mask=1.-smoothstep(66.,150.,d);
    c=mix(c,mirror,mask*(.49*cover+.27*crown)*(.7+.48*fresnel));
    c+=.11*vec3(.54,.73,.64)*streak*(cover+crown);
  #endif
  // Two bands of white surf run around the waterline of each beach.
  float foam = smoothstep(.78,.91,shore.r+.042*sin(66.*shore.r+2.8*t)+.071*ripple.x);
  foam += max(0.,1.-abs(shore.r-.675-.05*sin(2.6*t+3.*ripple.y))*39.)*.63;
  c=mix(c,mix(uglitter,vec3(1.),.46),saturateBB(foam));
  if(uStage==2){
    vec2 a = vec2(viewDir.x+ripple.x*.08,viewDir.y+ripple.y*.078);
    c+=auroraBB(a)*.36;
    c+=vec3(.06,.075,.23)*(1.-pow(abs(viewDir.y),1.45));
  }
  gl_FragColor=vec4(mix(c,uhorizon,smoothstep(135.,204.,d)),1.);
}`

// vSurface distinguishes scenery, cloud, aerostat, cascade, spray, luminous coral,
// palm leaf, beach float and gull. Per-vertex animation lets entire islands batch together.
export const islesVertex = environment+`
attribute vec3 tint;
attribute vec2 effect;
varying vec3 vTint;
varying vec3 vNormalBB;
varying vec3 vWorld;
varying vec2 vEffect;
void main(){
  vec3 p=(modelMatrix*vec4(position,1.)).xyz;
  float phase=effect.y;
  float kind=effect.x;
  if(kind==1.){
    p.x+=1.5*sin(uTime*.11+phase*.37);
  } else if(kind==2.){
    p.x+=1.1*sin(uTime*.26+phase);
    p.y+=.59*cos(uTime*.51+phase);
    p.z+=.29*cos(uTime*.28+phase);
  } else if(kind==4.){
    p.y+=.12*sin(uTime*5.+phase);
  } else if(kind==6.){
    p.x+=.18*phase*sin(uTime*1.5+p.x*.49+p.z*.8);
    p.y+=.09*phase*sin(uTime*1.1+p.x*.9+p.z*.8);
  } else if(kind==7.){
    p.y+=.16*sin(uTime*2.+phase);
    p.x+=.19*sin(uTime+phase);
  } else if(kind==8.){
    p.x+=18.*sin(uTime*.081);
    p.y+=.7*sin(uTime*.52+p.z)+phase*(.39*sin(uTime*3.6+p.z*.7)+.15);
  }
  vWorld=p;
  vTint=tint;
  vNormalBB=normal;
  vEffect=effect;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`

export const islesFragment = environment+`
varying vec3 vTint;
varying vec3 vNormalBB;
varying vec3 vWorld;
varying vec2 vEffect;
void main(){
  vec3 n=normalize(vNormalBB);
  vec3 view=normalize(cameraPosition-vWorld);
  float d=distance(cameraPosition,vWorld);
  vec3 light=normalize(vec3(uSun.x*1.7,.89,.32));
  float nl=dot(n,light);
  float wrap=smoothstep(-.63,1.,nl);
  float rim=pow(saturateBB(1.-abs(dot(n,view))),2.6);
  float skyLight=.5+.5*n.y;
  float shine=dot(n,normalize(view+light));
  float back=saturateBB(dot(n,uSun)*.79+.36);
  float spec=pow(saturateBB(shine),34.);
  float kind=floor(vEffect.x+.5);
  vec3 fog=uFog;
  vec3 tint=vTint;
  float haze=smoothstep(27.,150.,d)*.49+.44*smoothstep(88.,157.,d);
  vec3 c;
  if(kind==1.){
    // The flattened bases are cool, with broad peach-coloured tops and a translucent edge.
    float body=smoothstep(-.36,1.16,nl*.47+n.y*.54+tint.r*.84-.24);
    c=mix(ucloud,ucloudTop,body);
    c+=.19*ubloom*rim*back+.08*ubloom*spec;
    c+=.076*vec3(.81,.72,1.)*rim;
    haze=.08+.19*smoothstep(77.,218.,d);
    fog=mix(uhorizon,umiddle,.23);
  }else if(kind==3.){
    // Falling threads of light, wrapping around a rounded rock lip.
    float v=vEffect.y;
    float streak=sin(vWorld.y*1.74+uTime*13.+v*8.);
    float ribbon=.55*sin(v*23.)+.29*cos(v*55.)+.16*cos(v*91.);
    c=mix(tint,uglitter,.65+.21*ribbon+.12*streak);
    c+=.32*vec3(1.)*pow(abs(ribbon),3.);
  } else if(kind==5.){
    c=tint*(.85+.23*cos(vEffect.y+uTime*2.))+.34*uglitter*rim;
  } else {
    vec3 ambient=ushade*(.52+.23*skyLight)+.058;
    vec3 bounce=vec3(.057,.065,.14)*(1.-skyLight)*(.96-.65*wrap);
    vec3 direct=ukey*vec3(1.12,1.09,1.06)+vec3(.08,.052,.04);
    float diff=smoothstep(-.52,1.,nl);
    float gloss=.13;
    if(kind==9.){
      // Weathered slate, with damp ledges below mossy caps.
      vec2 q=vWorld.xz;
      float r=sin(q.x*1.8+q.y*.75+vWorld.y*.095)+.55*cos(q.y*2.3+q.x*.9);
      float cap=smoothstep(.68,.88,vEffect.y+.033*r);
      tint*=.93+.124*r;
      tint=mix(tint,vec3(.23,.63,.29),cap*.63);
      tint*=1.-.26*smoothstep(.69,.81,vEffect.y);
      bounce+=vec3(.02,.12,.16)*(1.-smoothstep(-4.,.5,vWorld.y));
      gloss=.08;
    }else if(kind==2.||kind==7.){
      // Pearlescent fabric. The sky forms a soft second reflection in the rim.
      float band=smoothstep(.48,.88,shine);
      gloss=.29;
      bounce+=vec3(.11,.06,.04)*pow(1.-skyLight,2.);
      bounce+=.135*band*ubloom;
      bounce+=.17*rim*vec3(.41,.78,1.);
      bounce+=.35*pow(saturateBB(shine),131.)*ukey;
      haze*=.94;
    }else if(kind==10.||kind==6.){
      bounce+=.18*back*vec3(1.,1.,.06)*skyLight;
      gloss=.16;
    }
    c=tint*mix(ambient,direct,diff)+bounce;
    c+=(.24*ubloom*back+.1*vec3(.43,.76,1.))*rim;
    c+=spec*ukey*gloss;
    if(kind==4.)c=mix(c,uglitter,.4);
    if(uStage==2)c+=.29*rim*uglitter;
  }
  float mist=(1.-smoothstep(-5.,2.6,vWorld.y))*smoothstep(34.,98.,d);
  c=mix(c,fog,clamp(haze+.24*mist,0.,.96));
  gl_FragColor=vec4(c,1.);
}`

export const glintsVertex = environment+`
attribute vec2 info;
varying float vFade;
void main(){
  vec3 p=position;
  float pulse=sin(uTime*info.x+info.y)*.5+.5;
  vFade=pulse*pulse*pulse;
  vec4 eye=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*eye;
  gl_PointSize=clamp((6.+vFade*11.)*22./max(13.,-eye.z),1.,27.);
}`
export const glintsFragment = environment+`
varying float vFade;
void main(){
  vec2 uv=gl_PointCoord*2.-1.;
  float k=twinkleBB(uv);
  gl_FragColor=vec4(mix(vec3(1.),uglitter,.39),vFade*k);
}`
