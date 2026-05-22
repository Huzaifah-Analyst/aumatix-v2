import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function Globe3D() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // ── Scene ──────────────────────────────────────────────────────────────
    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.set(0, 0, 6)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // ── Stars ──────────────────────────────────────────────────────────────
    const starGeo = new THREE.BufferGeometry()
    const starCount = 2500
    const starPos = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount * 3; i++) {
      starPos[i] = (Math.random() - 0.5) * 400
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.18, transparent: true, opacity: 0.75 })
    scene.add(new THREE.Points(starGeo, starMat))

    // ── Earth Core ────────────────────────────────────────────────────────
    const earthGeo = new THREE.SphereGeometry(2, 80, 80)
    const earthMat = new THREE.MeshPhongMaterial({
      color: 0x0d2a52,
      emissive: 0x061428,
      specular: new THREE.Color(0x4a90e2),
      shininess: 20,
    })
    const earth = new THREE.Mesh(earthGeo, earthMat)
    scene.add(earth)

    // ── Continents (displacement bump patches) ────────────────────────────
    // Green/brown patches on the sphere using small meshes
    const patchData = [
      { lat: 45, lon: 10, r: 0.35, color: 0x1a3a20 },   // Europe
      { lat: 5, lon: 20, r: 0.45, color: 0x1c3d1a },    // Africa
      { lat: 40, lon: 95, r: 0.5, color: 0x1a3520 },    // Asia
      { lat: 38, lon: -98, r: 0.45, color: 0x1d3a1a },  // N. America
      { lat: -15, lon: -55, r: 0.35, color: 0x1a3820 }, // S. America
      { lat: -25, lon: 135, r: 0.3, color: 0x2a3a18 },  // Australia
      { lat: 60, lon: -100, r: 0.25, color: 0x1e3a22 }, // Canada
      { lat: 55, lon: 40, r: 0.3, color: 0x1a3522 },    // Russia west
    ]

    for (const p of patchData) {
      const phi = (90 - p.lat) * (Math.PI / 180)
      const theta = (p.lon + 180) * (Math.PI / 180)
      const patchGeo = new THREE.SphereGeometry(p.r, 16, 16)
      const patchMat = new THREE.MeshPhongMaterial({ color: p.color, emissive: 0x040e08 })
      const patch = new THREE.Mesh(patchGeo, patchMat)
      patch.position.setFromSphericalCoords(2, phi, theta)
      earth.add(patch)
    }

    // ── Lat/Lon Grid Lines ────────────────────────────────────────────────
    const gridGeo = new THREE.SphereGeometry(2.02, 24, 24)
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: 0.06,
    })
    const grid = new THREE.Mesh(gridGeo, gridMat)
    scene.add(grid)

    // ── Data Connection Arcs ──────────────────────────────────────────────
    const cityCoords = [
      { lat: 33.7, lon: 73.1 },   // Islamabad
      { lat: 51.5, lon: -0.1 },   // London
      { lat: 40.7, lon: -74.0 },  // New York
      { lat: 25.2, lon: 55.3 },   // Dubai
      { lat: 35.7, lon: 139.7 },  // Tokyo
      { lat: -33.9, lon: 151.2 }, // Sydney
      { lat: 48.8, lon: 2.4 },    // Paris
      { lat: 37.8, lon: -122.4 }, // San Francisco
    ]

    const latLonToVec3 = (lat: number, lon: number, r: number) => {
      const phi = (90 - lat) * (Math.PI / 180)
      const theta = (lon + 180) * (Math.PI / 180)
      return new THREE.Vector3(
        -r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      )
    }

    // Glowing dots at each city
    const dotGeo = new THREE.SphereGeometry(0.035, 8, 8)
    for (const city of cityCoords) {
      const dotMat = new THREE.MeshBasicMaterial({ color: city.lat === 33.7 ? 0x2563eb : 0x93c5fd })
      const dot = new THREE.Mesh(dotGeo, dotMat)
      dot.position.copy(latLonToVec3(city.lat, city.lon, 2.04))
      earth.add(dot)
    }

    // Curved arcs between cities
    const arcMat = new THREE.LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.35 })
    const connections = [
      [0, 1], [0, 3], [0, 2], [0, 4], [1, 2], [1, 6], [3, 4], [2, 7]
    ]
    for (const [a, b] of connections) {
      const start = latLonToVec3(cityCoords[a].lat, cityCoords[a].lon, 2.04)
      const end = latLonToVec3(cityCoords[b].lat, cityCoords[b].lon, 2.04)
      const mid = start.clone().add(end).multiplyScalar(0.5)
      mid.normalize().multiplyScalar(2.04 + 0.6 + Math.random() * 0.4)
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end)
      const points = curve.getPoints(40)
      const arcGeo = new THREE.BufferGeometry().setFromPoints(points)
      earth.add(new THREE.Line(arcGeo, arcMat))
    }

    // ── Atmosphere ────────────────────────────────────────────────────────
    const atmGeo = new THREE.SphereGeometry(2.18, 64, 64)
    const atmMat = new THREE.MeshPhongMaterial({
      color: 0x1d6fd4,
      transparent: true,
      opacity: 0.07,
      side: THREE.FrontSide,
    })
    scene.add(new THREE.Mesh(atmGeo, atmMat))

    // Outer halo (backside glow)
    const haloGeo = new THREE.SphereGeometry(2.35, 64, 64)
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.04,
      side: THREE.BackSide,
    })
    scene.add(new THREE.Mesh(haloGeo, haloMat))

    // ── Orbiting ring of particles ────────────────────────────────────────
    const orbitGeo = new THREE.BufferGeometry()
    const orbitCount = 300
    const orbitPos = new Float32Array(orbitCount * 3)
    for (let i = 0; i < orbitCount; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 2.5 + Math.random() * 1.2
      orbitPos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      orbitPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      orbitPos[i * 3 + 2] = r * Math.cos(phi)
    }
    orbitGeo.setAttribute('position', new THREE.BufferAttribute(orbitPos, 3))
    const orbitMat = new THREE.PointsMaterial({ color: 0x93c5fd, size: 0.03, transparent: true, opacity: 0.6 })
    const orbit = new THREE.Points(orbitGeo, orbitMat)
    scene.add(orbit)

    // ── Lights ────────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0x1a2a4a, 1.2))

    const sun = new THREE.DirectionalLight(0x6699ff, 3)
    sun.position.set(6, 3, 4)
    scene.add(sun)

    const rim = new THREE.DirectionalLight(0x7c3aed, 0.8)
    rim.position.set(-5, -2, -3)
    scene.add(rim)

    // ── Position globe to the right ───────────────────────────────────────
    const globeGroup = new THREE.Group()
    globeGroup.add(earth)
    globeGroup.add(grid)
    globeGroup.position.x = 1.6
    scene.add(globeGroup)

    orbit.position.x = 1.6

    // ── Mouse parallax ────────────────────────────────────────────────────
    let mx = 0, my = 0
    const onMouse = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2
      my = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouse)

    // ── Scroll: camera z-zoom ─────────────────────────────────────────────
    let scrollY = 0
    const onScroll = () => { scrollY = window.scrollY }
    window.addEventListener('scroll', onScroll, { passive: true })

    // ── Resize ────────────────────────────────────────────────────────────
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    // ── Animate ───────────────────────────────────────────────────────────
    let frame = 0
    let animId: number

    const animate = () => {
      animId = requestAnimationFrame(animate)
      frame++
      const t = frame * 0.005

      // Rotate globe
      earth.rotation.y = t * 0.12
      grid.rotation.y = t * 0.12
      orbit.rotation.y = -t * 0.04
      orbit.rotation.x = t * 0.02

      // Scroll: globe shrinks slightly and moves up as you scroll
      const scrollFrac = Math.min(scrollY / (window.innerHeight * 2), 1)
      globeGroup.position.y = -scrollFrac * 1.5
      globeGroup.scale.setScalar(1 - scrollFrac * 0.25)
      orbit.position.y = -scrollFrac * 1.5

      // Mouse parallax on camera
      camera.position.x += (mx * 0.4 - camera.position.x) * 0.04
      camera.position.y += (-my * 0.3 - camera.position.y) * 0.04
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        background: 'radial-gradient(ellipse at 70% 40%, #05102a 0%, #020510 40%, #000005 100%)',
      }}
    />
  )
}
