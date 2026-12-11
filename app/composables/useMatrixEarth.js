import * as THREE from 'three'

/** Full-viewport matrix Earth background (content layers stay on top). */
export function useMatrixEarth(hostRef) {
  let renderer = null
  let scene = null
  let camera = null
  let earthGroup = null
  let animationId = null
  let reducedMotion = false
  let time = 0

  const dispose = () => {
    if (animationId) cancelAnimationFrame(animationId)
    animationId = null
    window.removeEventListener('resize', onResize)

    if (renderer) {
      renderer.dispose()
      const canvas = renderer.domElement
      if (canvas?.parentNode) canvas.parentNode.removeChild(canvas)
    }

    earthGroup?.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose()
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
        else obj.material.dispose()
      }
    })

    renderer = null
    scene = null
    camera = null
    earthGroup = null
  }

  const assetUrl = (path) => {
    const base = useRuntimeConfig().app.baseURL || '/'
    const normalized = base.endsWith('/') ? base : `${base}/`
    return `${normalized}${path.replace(/^\//, '')}`
  }

  const layoutEarth = () => {
    if (!earthGroup || !camera || !renderer) return

    const w = window.innerWidth
    const compact = w < 768
    const desktop = w >= 1024

    const scale = compact ? 0.46 : desktop ? 0.54 : 0.5
    earthGroup.scale.setScalar(scale)

    if (desktop) {
      earthGroup.position.set(1.45, 0.05, 0)
      camera.position.set(0.65, 0.12, 6.1)
    } else if (compact) {
      earthGroup.position.set(0.35, -0.55, 0)
      camera.position.set(0.1, -0.15, 6.4)
    } else {
      earthGroup.position.set(0.85, -0.15, 0)
      camera.position.set(0.35, 0, 6.2)
    }

    camera.lookAt(earthGroup.position)
  }

  const onResize = () => {
    if (!renderer || !camera) return
    const w = window.innerWidth
    const h = window.innerHeight
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
    layoutEarth()
  }

  const buildLandPoints = (image, radius) => {
    const canvas = document.createElement('canvas')
    const tw = 640
    const th = 320
    canvas.width = tw
    canvas.height = th
    const ctx = canvas.getContext('2d')
    if (!ctx) return null
    ctx.drawImage(image, 0, 0, tw, th)
    const data = ctx.getImageData(0, 0, tw, th).data
    const positions = []
    const step = 4

    for (let y = 0; y < th; y += step) {
      for (let x = 0; x < tw; x += step) {
        const i = (y * tw + x) * 4
        const r = data[i]
        const g = data[i + 1]
        const b = data[i + 2]
        if (b > r + 18 && b > 95) continue
        const lum = 0.299 * r + 0.587 * g + 0.114 * b
        if (lum < 30) continue

        const u = x / tw
        const v = y / th
        const lon = u * Math.PI * 2 - Math.PI
        const lat = (0.5 - v) * Math.PI
        const shell = radius * 1.012
        positions.push(
          shell * Math.cos(lat) * Math.cos(lon),
          shell * Math.sin(lat),
          shell * Math.cos(lat) * Math.sin(lon),
        )
      }
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    return new THREE.Points(
      geometry,
      new THREE.PointsMaterial({
        color: 0x00ff41,
        size: window.innerWidth < 768 ? 0.012 : 0.014,
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      }),
    )
  }

  const loadTextures = () =>
    new Promise((resolve, reject) => {
      const loader = new THREE.TextureLoader()
      let day = null
      let normal = null
      let pending = 2

      const done = () => {
        pending -= 1
        if (pending === 0) resolve({ day, normal })
      }

      loader.load(assetUrl('textures/earth-day.jpg'), (tex) => {
        day = tex
        done()
      }, undefined, reject)

      loader.load(assetUrl('textures/earth-normal.jpg'), (tex) => {
        normal = tex
        done()
      }, undefined, reject)
    })

  const init = async () => {
    const host = hostRef.value
    if (!host || typeof window === 'undefined') return

    reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const w = window.innerWidth
    const h = window.innerHeight

    scene = new THREE.Scene()
    camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100)

    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(w, h)
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)

    earthGroup = new THREE.Group()
    const radius = 1.6

    const { day, normal } = await loadTextures()

    earthGroup.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(radius, 72, 72),
        new THREE.MeshPhongMaterial({
          map: day,
          bumpMap: normal,
          bumpScale: 0.05,
          color: 0x4ade80,
          emissive: 0x022210,
          emissiveIntensity: 0.55,
          specular: new THREE.Color(0x00ff41),
          shininess: 18,
        }),
      ),
    )

    const landPoints = buildLandPoints(day.image, radius)
    if (landPoints) earthGroup.add(landPoints)

    earthGroup.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(radius * 1.04, 48, 48),
        new THREE.MeshBasicMaterial({
          color: 0x00ff41,
          transparent: true,
          opacity: 0.08,
          side: THREE.BackSide,
          depthWrite: false,
        }),
      ),
    )

    const light = new THREE.DirectionalLight(0x86efac, 1.35)
    light.position.set(4, 2, 5)
    scene.add(light)
    scene.add(new THREE.AmbientLight(0x052010, 0.85))
    scene.add(earthGroup)

    layoutEarth()
    renderer.render(scene, camera)
  }

  const tick = () => {
    if (!renderer || !scene || !camera) return
    time += reducedMotion ? 0 : 0.01

    if (earthGroup) {
      earthGroup.rotation.y = time * 0.18
      earthGroup.rotation.x = -0.12
    }

    renderer.render(scene, camera)
    animationId = requestAnimationFrame(tick)
  }

  const start = async () => {
    if (typeof window === 'undefined') return
    dispose()
    await init()
    if (!renderer) return
    window.addEventListener('resize', onResize)
    if (reducedMotion) {
      renderer.render(scene, camera)
      return
    }
    animationId = requestAnimationFrame(tick)
  }

  const stop = () => dispose()

  return { start, stop }
}