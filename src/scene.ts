import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { CONFIG } from './config'

export type SceneApi = {
  setScroll: (progress: number) => void
  setTier: (tier: 'high' | 'medium' | 'low') => void
  dispose: () => void
  renderer: THREE.WebGLRenderer
}

export function createScene(canvas: HTMLCanvasElement): SceneApi | null {
  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
  } catch {
    canvas.hidden = true
    return null
  }
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
  camera.position.set(0, 0.2, 8)
  scene.add(new THREE.HemisphereLight(0x9fe5ef, 0x04263a, 2.2))
  const key = new THREE.DirectionalLight(0xd5fff7, 3.4)
  key.position.set(3, 5, 7)
  scene.add(key)
  const rim = new THREE.DirectionalLight(0x41c7d7, 2)
  rim.position.set(-5, 1, -4)
  scene.add(rim)

  const fishSpecs: Array<{
    file: string
    size: number
    x: number
    y: number
    mobileY?: number
    z: number
    phase: number
    speed: number
  }> = [
    { file: 'world-fish/common-carp.glb', size: 2.8, x: 0.27, y: 0.1, mobileY: 0.7, z: 0, phase: 0, speed: 0.7 },
    { file: 'world-fish/freshwater-angelfish.glb', size: 1.35, x: 0.3, y: -1.15, z: -1.4, phase: 2, speed: 0.9 },
    { file: 'world-fish/neon-tetra.glb', size: 0.95, x: 0.4, y: 0.9, mobileY: 1.55, z: -1.8, phase: 4, speed: 1.1 },
  ]
  const fishRigs: Array<{
    rig: THREE.Group
    x: number
    baseY: number
    mobileY: number
    z: number
    phase: number
    speed: number
    mixer?: THREE.AnimationMixer
  }> = []
  const gltfLoader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  fishSpecs.forEach((spec) => {
    void gltfLoader.loadAsync(`/assets/${spec.file}`)
      .then((gltf) => {
        const model = gltf.scene
        const bounds = new THREE.Box3().setFromObject(model)
        const center = bounds.getCenter(new THREE.Vector3())
        const size = bounds.getSize(new THREE.Vector3())
        const scale = spec.size / Math.max(size.x, size.y, size.z)
        model.scale.setScalar(scale)
        model.position.set(-center.x * scale, -center.y * scale, -center.z * scale)

        const rig = new THREE.Group()
        rig.add(model)
        scene.add(rig)
        const mixer = new THREE.AnimationMixer(model)
        gltf.animations.forEach((clip) => mixer.clipAction(clip).play())
        fishRigs.push({ rig, x: spec.x, baseY: spec.y, mobileY: spec.mobileY ?? spec.y, z: spec.z, phase: spec.phase, speed: spec.speed, mixer })
        layoutFish()
      })
      .catch((error: unknown) => {
        console.error(`Não foi possível carregar o modelo 3D ${spec.file}.`, error)
      })
  })

  const particleCount = CONFIG.tier.high.particles
  const particleGeometry = new THREE.BufferGeometry()
  const positions = new Float32Array(particleCount * 3)
  for (let i = 0; i < particleCount; i += 1) {
    const radius = 2.4 + (Math.random() - 0.5) * 2
    const angle = Math.random() * Math.PI * 2
    positions[i * 3] = Math.cos(angle) * radius
    positions[i * 3 + 1] = (Math.random() - 0.5) * 5
    positions[i * 3 + 2] = Math.sin(angle) * radius - 1
  }
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({ color: 0xd4fff1, size: 0.014, transparent: true, opacity: 0.36 }),
  )
  scene.add(particles)

  let progress = 0
  let tier: 'high' | 'medium' | 'low' = 'high'
  let frame = 0
  const timer = new THREE.Timer()
  timer.connect(document)
  const layoutFish = () => {
    const visibleWidth = camera.aspect * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z
    fishRigs.forEach((fish) => {
      const mobile = camera.aspect < 0.8
      fish.rig.scale.setScalar(mobile ? camera.aspect / 0.9 : 1)
      const x = mobile ? 0.34 + fish.x * 0.08 : fish.x
      fish.rig.position.set(visibleWidth * x, mobile ? fish.mobileY : fish.baseY, fish.z)
    })
  }
  const resize = () => {
    const rect = canvas.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio, CONFIG.tier[tier].dprMax)
    renderer.setPixelRatio(dpr)
    renderer.setSize(rect.width, rect.height, false)
    camera.aspect = rect.width / Math.max(rect.height, 1)
    camera.updateProjectionMatrix()
    layoutFish()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  let isInView = false
  let isRendering = false
  const render = () => {
    if (!isRendering) return
    frame = requestAnimationFrame(render)
    timer.update()
    const delta = timer.getDelta()
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const elapsed = timer.getElapsed()
      fishRigs.forEach((fish) => {
        fish.mixer?.update(delta)
        const baseY = camera.aspect < 0.8 ? fish.mobileY : fish.baseY
        fish.rig.position.y = baseY + Math.sin(elapsed * fish.speed + fish.phase) * 0.08
        fish.rig.rotation.z = Math.sin(elapsed * fish.speed + fish.phase) * 0.045
      })
      particles.rotation.y += 0.00045
    }
    camera.position.y = 0.2 - progress * 0.32
    renderer.render(scene, camera)
  }
  const startRendering = () => {
    if (isRendering || document.hidden) return
    isRendering = true
    timer.reset()
    frame = requestAnimationFrame(render)
  }
  const stopRendering = () => {
    isRendering = false
    cancelAnimationFrame(frame)
  }
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    isInView = entry.isIntersecting
    if (isInView) startRendering()
    else stopRendering()
  })
  const handleVisibilityChange = () => {
    if (document.hidden) stopRendering()
    else if (isInView) startRendering()
  }
  visibilityObserver.observe(canvas)
  document.addEventListener('visibilitychange', handleVisibilityChange)

  return {
    setScroll(value) { progress = THREE.MathUtils.clamp(value, 0, 1) },
    setTier(value) {
      tier = value
      particles.geometry.setDrawRange(0, CONFIG.tier[tier].particles)
      resize()
    },
    renderer,
    dispose() {
      cancelAnimationFrame(frame)
      observer.disconnect()
      visibilityObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      timer.dispose()
      fishRigs.forEach((fish) => fish.mixer?.stopAllAction())
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose()
          const materials = Array.isArray(object.material) ? object.material : [object.material]
          materials.forEach((material) => material.dispose())
        }
      })
      renderer.dispose()
    },
  }
}
