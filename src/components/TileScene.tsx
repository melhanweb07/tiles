import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'

function TileStack() {
  const group = useRef<Group>(null)
  useFrame(({ pointer, clock }) => {
    if (!group.current) return
    group.current.rotation.y += (pointer.x * 0.12 - group.current.rotation.y) * 0.025
    group.current.rotation.x += (-pointer.y * 0.06 - group.current.rotation.x) * 0.025
    group.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.12
  })

  return (
      <group ref={group} rotation={[0.08, -0.22, -0.04]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.9, 3.65, 0.16]} />
          <meshStandardMaterial color="#e8e0d3" roughness={0.28} metalness={0.08} />
        </mesh>
        <mesh position={[0.06, -0.08, 0.105]}>
          <boxGeometry args={[2.73, 3.48, 0.025]} />
          <meshStandardMaterial color="#cfc1ad" roughness={0.43} />
        </mesh>
        <mesh position={[0.03, -0.12, 0.122]}>
          <boxGeometry args={[2.72, 3.46, 0.015]} />
          <meshStandardMaterial color="#eee8dd" roughness={0.34} metalness={0.03} />
        </mesh>
      </group>
  )
}

export default function TileScene() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 34 }} dpr={[1, 1.4]} shadows>
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 5, 6]} intensity={3} castShadow />
      <pointLight position={[-3, -2, 2]} intensity={0.65} color="#d3b88f" />
      <TileStack />
    </Canvas>
  )
}
