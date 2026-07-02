import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, OrbitControls, Stars } from '@react-three/drei';
import { useRef } from 'react';

function AnimatedSphere({ position, color, speed = 1 }) {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.x = state.clock.elapsedTime * 0.2 * speed;
    ref.current.rotation.y = state.clock.elapsedTime * 0.3 * speed;
  });
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={ref} args={[1, 64, 64]} position={position}>
        <MeshDistortMaterial color={color} distort={0.4} speed={2} roughness={0.2} metalness={0.8} />
      </Sphere>
    </Float>
  );
}

function AnimatedTorus({ position }) {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.x = state.clock.elapsedTime * 0.5;
    ref.current.rotation.y = state.clock.elapsedTime * 0.3;
  });
  return (
    <Torus ref={ref} args={[1.5, 0.3, 16, 100]} position={position}>
      <meshStandardMaterial color="#a855f7" metalness={0.9} roughness={0.1} emissive="#a855f7" emissiveIntensity={0.3} />
    </Torus>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 60 }} dpr={[1, 2]}>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#3b82f6" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#a855f7" />
      <Stars radius={100} depth={50} count={3000} factor={4} fade speed={1} />
      <AnimatedSphere position={[-2.5, 0, 0]} color="#3b82f6" />
      <AnimatedSphere position={[2.5, 0, 0]} color="#a855f7" speed={1.5} />
      <AnimatedTorus position={[0, 0, -2]} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  );
}