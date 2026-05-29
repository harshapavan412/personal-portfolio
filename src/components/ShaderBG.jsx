import { useEffect, useRef } from 'react'

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`

const FRAG = `
precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;
vec2 hash(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return -1.+2.*fract(sin(p)*43758.5453);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(dot(hash(i+vec2(0,0)),f-vec2(0,0)),dot(hash(i+vec2(1,0)),f-vec2(1,0)),u.x),
             mix(dot(hash(i+vec2(0,1)),f-vec2(0,1)),dot(hash(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y);
}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.;a*=.5;}return v;}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*r)/r.y;
  vec2 mo=(m-.5)*1.2;
  float tt=t*.06;
  vec2 q=uv*1.6;
  q.x+=fbm(q+vec2(tt,0.))*.6;
  q.y+=fbm(q+vec2(0.,tt*1.3))*.6;
  float n=fbm(q*1.4+mo+tt*.4);
  float n2=fbm(q*2.6-mo-tt*.6);
  vec3 base=vec3(0.027,0.031,0.035);
  vec3 lime=vec3(0.80,1.0,0.29);
  vec3 warm=vec3(1.0,0.42,0.24);
  float glowA=smoothstep(.35,.95,n)*.5;
  float glowB=smoothstep(.45,.95,n2)*.22;
  vec3 col=base+lime*glowA+warm*glowB;
  float d=length(uv-mo*1.1);
  col+=lime*smoothstep(.7,0.,d)*.10;
  col*=1.-.5*length(uv*vec2(.6,1.));
  gl_FragColor=vec4(col,1.);
}`

export default function ShaderBG() {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const gl = cv.getContext('webgl', { antialias: false, alpha: false })
    if (!gl) {
      cv.style.display = 'none'
      return
    }
    const sh = (type, src) => {
      const s = gl.createShader(type)
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const pl = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(pl)
    gl.vertexAttribPointer(pl, 2, gl.FLOAT, false, 0, 0)

    const uR = gl.getUniformLocation(prog, 'r')
    const uT = gl.getUniformLocation(prog, 't')
    const uM = gl.getUniformLocation(prog, 'm')

    let mx = 0.5, my = 0.5, tmx = 0.5, tmy = 0.5, raf
    const onMove = (e) => {
      tmx = e.clientX / window.innerWidth
      tmy = 1 - e.clientY / window.innerHeight
    }
    window.addEventListener('mousemove', onMove)

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      cv.width = window.innerWidth * dpr
      cv.height = window.innerHeight * dpr
      gl.viewport(0, 0, cv.width, cv.height)
    }
    window.addEventListener('resize', resize)
    resize()

    const start = performance.now()
    const loop = () => {
      mx += (tmx - mx) * 0.05
      my += (tmy - my) * 0.05
      gl.uniform2f(uR, cv.width, cv.height)
      gl.uniform1f(uT, (performance.now() - start) / 1000)
      gl.uniform2f(uM, mx, my)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      raf = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <>
      <canvas id="gl" ref={ref} />
      <div className="veil" />
      <div className="grain" />
    </>
  )
}
