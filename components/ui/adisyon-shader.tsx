"use client"

import { useEffect, useRef } from "react"

const vertexSource = `attribute vec2 a_position;void main(){gl_Position=vec4(a_position,0.0,1.0);}`

const fragmentSource = `precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
float hash(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(17.,9.2);a*=.5;}return v;}
vec3 palette(float x){vec3 a=vec3(.012,.11,.149),b=vec3(.055,.25,.41),c=vec3(.15,.54,.73),d=vec3(.62,.88,.96);x=clamp(x,0.,1.);return x<.333?mix(a,b,x*3.):x<.666?mix(b,c,(x-.333)*3.):mix(c,d,(x-.666)*3.);}
void main(){vec2 uv=gl_FragCoord.xy/u_resolution.xy;vec2 p=(gl_FragCoord.xy-.5*u_resolution.xy)/min(u_resolution.x,u_resolution.y);float t=u_time*-.34;p*=2.;float r=5.6549,c=cos(r),s=sin(r);p=mat2(c,-s,s,c)*p+vec2(.11,-.19)+.07*vec2(sin(t*.31),cos(t*.23));p+=.038*(vec2(fbm(p*1.536+12.),fbm(p*1.536+vec2(5.2,1.3)))-.5);float field=fbm(p*2.+t*.1);float y=uv.y+sin(uv.x*7.86+t*.8)*.055+(field-.5)*.255;vec3 col=palette(y);float contour=smoothstep(.965,.99,fract(field*7.));col=mix(col,vec3(.64,.9,1.),contour*.14);float focus=1.-smoothstep(.12,.92,length(uv-vec2(.26,.46)));col+=vec3(.04,.13,.18)*focus;col=(col-.5)*1.08+.5;float vd=length(uv-.5)*1.414;col*=1.-.29*smoothstep(.32,1.,vd);col+=(hash(gl_FragCoord.xy+vec2(17.,31.))-.5)*.045;gl_FragColor=vec4(clamp(col,0.,1.),1.);}`

export function ShaderBackground({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const connection = (navigator as Navigator & {
      connection?: { effectiveType?: string; saveData?: boolean }
      deviceMemory?: number
    }).connection
    const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const constrainedConnection = connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? "")
    const constrainedDevice = (deviceMemory !== undefined && deviceMemory <= 2) ||
      (deviceMemory !== undefined && deviceMemory <= 4 && navigator.hardwareConcurrency <= 2)
    if (reducedMotion || constrainedConnection || constrainedDevice) {
      canvas.dataset.renderMode = "static"
      return
    }
    canvas.dataset.renderMode = "dynamic"
    const gl = canvas.getContext("webgl", { antialias: false })
    if (!gl) return
    const shader = (type: number, source: string) => {
      const value = gl.createShader(type)!
      gl.shaderSource(value, source)
      gl.compileShader(value)
      return value
    }
    const program = gl.createProgram()!
    const vertex = shader(gl.VERTEX_SHADER, vertexSource)
    const fragment = shader(gl.FRAGMENT_SHADER, fragmentSource)
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    gl.useProgram(program)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, "a_position")
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    const resolution = gl.getUniformLocation(program, "u_resolution")
    const time = gl.getUniformLocation(program, "u_time")
    let frame = 0
    let active = true
    let visible = true
    let lastFrame = 0
    const started = performance.now()
    const frameInterval = 1000 / 12
    const render = (now: number) => {
      frame = 0
      if (!active) return
      if (!visible) return
      // A brief entrance gives the hero presence; a static field thereafter keeps the page responsive.
      const shouldAnimate = now - started < 450
      if (lastFrame && now - lastFrame < frameInterval) {
        if (shouldAnimate) frame = requestAnimationFrame(render)
        return
      }
      lastFrame = now
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(devicePixelRatio || 1, 2)
      const width = Math.max(1, Math.round(rect.width * dpr))
      const height = Math.max(1, Math.round(rect.height * dpr))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
      }
      gl.uniform2f(resolution, width, height)
      gl.uniform1f(time, (now - started) / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (shouldAnimate) frame = requestAnimationFrame(render)
    }
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true
      if (visible && frame === 0 && performance.now() - started < 450) frame = requestAnimationFrame(render)
    })
    visibilityObserver.observe(canvas)
    frame = requestAnimationFrame(render)
    return () => {
      active = false
      cancelAnimationFrame(frame)
      visibilityObserver.disconnect()
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)
      gl.getExtension("WEBGL_lose_context")?.loseContext()
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" style={{ display: "block", width: "100%", height: "100%" }} />
}
