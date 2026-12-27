// Depth-aware water composite. The mirrored view has its own depth buffer,
// so open water reflects the procedural sky instead of a static picture.
export const vertex = `
varying vec2 coord;
void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
`
export const fragment = `
precision highp float;
varying vec2 coord;
uniform sampler2D viewMap,viewDepth,mirrorMap,mirrorDepth;
uniform mat4 invProjection,orientation;
uniform float t,night,dusk,nearZ,farZ,exposure;
uniform vec3 eye,sunDir;
float hash(vec2 p){
  vec3 a=fract(p.xyx*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float cloudy(vec2 p){
  float n=0.;float amp=.51;
  for(int i=0;i<5;i++){n+=amp*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p+4.1;amp*=.51;}
  return n;
}
vec3 palette(vec3 day,vec3 amber,vec3 blue){return mix(mix(day,amber,dusk),blue,night);}
vec3 sky(vec3 d) {
  float y=max(d.y,0.);
  float facing=max(dot(d,sunDir),0.);
  vec3 hor=palette(vec3(.43,.81,1.32),vec3(.85,.46,.245),vec3(.15,.17,.41));
  vec3 zen=palette(vec3(.015,.145,.49),vec3(.052,.13,.29),vec3(.005,.012,.071));
  vec3 sky=mix(hor,zen,smoothstep(.0,.44,y));
  vec2 p=d.xz*1.7/(y+.07)+t*.018;
  float clouds=smoothstep(.48,.79,cloudy(p))*smoothstep(.006,.12,y);
  vec3 cloud=palette(vec3(2.1,2.24,2.48),vec3(1.75,.79,.46),vec3(.24,.23,.52));
  sky=mix(sky,cloud,clouds*.77);
  sky+=palette(vec3(.53,.47,.34),vec3(2.4,1.04,.32),vec3(.09,.10,.24))*pow(facing,18.);
  sky+=vec3(4.,3.36,2.15)*smoothstep(.9995,.99975,facing);
  return sky;
}
float water(vec2 p){
  p*=vec2(1.4,2.9);
  float v=noise(p+vec2(t*.37,t*.52));
  v+=.46*noise(mat2(1.81,.76,-.76,1.81)*p-vec2(t*.53,t*.71));
  v+=.18*noise(4.21*p+vec2(t*1.22,-t*.67));
  v+=.066*noise(8.13*p-t*1.28);
  return v;
}
float depth(float z){return nearZ*farZ/(farZ-z*(farZ-nearZ));}
vec3 ocean(vec3 ray,vec3 pos,float z,float dist){
  vec2 p=pos.xz;
  float h=water(p);
  vec2 slope=(vec2(water(p+vec2(.029,0)),water(p+vec2(0,.029)))-h)*.56;
  // Fade subpixel waves at the horizon to suppress sparkling while moving.
  slope*=1.-.96*smoothstep(36.,102.,dist);
  vec3 n=normalize(vec3(slope.x,1.,slope.y));
  vec3 r=reflect(ray,n);
  float delta=max(depth(texture2D(viewDepth,coord).x)-z,0.);
  vec2 uv=clamp(coord+slope*.17*min(delta,1.),.001,.999);
  float floorZ=texture2D(viewDepth,uv).x;
  if(depth(floorZ)<z) {uv=coord;floorZ=texture2D(viewDepth,uv).x;}
  float thickness=floorZ>=.99999 ? 100. : max(0.,depth(floorZ)-z);
  vec3 bed=texture2D(viewMap,uv).rgb;
  vec2 c=p+vec2(.14,-.085)*t;
  float caustic=pow(1.-abs(noise(c*3.+noise(c*1.7))-.5),19.);
  bed*=vec3(.79,1.04,1.07)*(1.+caustic*.62);
  vec3 deep=palette(vec3(.004,.135,.32),vec3(.004,.051,.074),vec3(.003,.014,.066));
  vec3 shoal=palette(vec3(.008,.45,.48),vec3(.018,.16,.145),vec3(.013,.072,.106));
  vec3 tint=mix(deep,shoal,exp(-.30*thickness));
  vec3 sea=mix(tint,bed,exp(-vec3(.64,.24,.18)*thickness));
  vec2 m=clamp(vec2(coord.x,1.-coord.y)+slope*vec2(.27,.46),.001,.999);
  vec3 reflected=texture2D(mirrorDepth,m).x<.99999 ? texture2D(mirrorMap,m).rgb : sky(r);
  float fresnel=.047+.69*pow(1.-clamp(-dot(n,ray),0.,1.),5.);
  fresnel*=mix(1.,.35,smoothstep(35.,92.,dist));
  sea=mix(sea,reflected,fresnel);
  vec3 gleam=palette(vec3(9.,8.,6.7),vec3(12.,5.8,1.8),vec3(2.,2.4,4.));
  float spec=max(dot(r,sunDir),0.);
  sea+=gleam*(pow(spec,1200.)+.024*pow(spec,80.));
  return mix(sea,sky(ray),smoothstep(230.,1600.,dist));
}
void main(){
  vec3 localRay=(invProjection*vec4(coord*2.-1.,1.,1.)).xyz;
  vec3 ray=normalize(mat3(orientation)*localRay);
  float dist=(eye.y-.89)/max(.00001,-ray.y);
  float z=dist/length(localRay);
  float raw=texture2D(viewDepth,coord).x;
  vec3 col;
  if(ray.y<0. && (raw>=.99999 || depth(raw)>z)) col=ocean(ray,eye+dist*ray,z,dist);
  else if(raw>=.99999) col=sky(ray);
  else col=texture2D(viewMap,coord).rgb;
  col*=exposure;
  vec3 mapped=clamp((col*(2.51*col+.03))/(col*(2.43*col+.59)+.14),0.,1.);
  gl_FragColor=vec4(pow(mapped,vec3(.4545)),1.);
}
`
