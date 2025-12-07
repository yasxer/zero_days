'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Environment, ContactShadows, PresentationControls, RoundedBox } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

interface Department3DProps {
  domain: string;
}

/**
 * Department3D Component
 * 
 * Renders a domain-specific 3D visual using React Three Fiber.
 * 
 * Domains:
 * - web-mobile: Abstract wireframe sphere/cube.
 * - cyber-security: Rotating shield/core with orbits.
 * - design: Stacked floating cards.
 * - hardware: Chip/Block with circuit-like details.
 */

// --- Domain Specific Meshes ---

const WebMobileMesh = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Wireframe Sphere */}
      <mesh>
        <icosahedronGeometry args={[2, 2]} />
        <meshStandardMaterial color="#F4B000" wireframe transparent opacity={0.3} />
      </mesh>
      {/* Inner Cube */}
      <mesh rotation={[0.5, 0.5, 0]}>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshStandardMaterial color="#ffffff" wireframe transparent opacity={0.5} />
      </mesh>
      {/* Floating Particles */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh position={[1.5, 1.5, 0]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshBasicMaterial color="#F4B000" />
        </mesh>
        <mesh position={[-1.5, -1, 0.5]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshBasicMaterial color="#F4B000" />
        </mesh>
      </Float>
    </group>
  );
};

const CyberSecurityMesh = () => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) groupRef.current.rotation.y = t * 0.1;
    if (ringRef.current) {
      ringRef.current.rotation.x = t * 0.5;
      ringRef.current.rotation.y = t * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -t * 0.3;
      ring2Ref.current.rotation.z = t * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Core (Shield-like) */}
      <mesh>
        <octahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial color="#F4B000" roughness={0.2} metalness={0.8} />
      </mesh>
      
      {/* Glowing Inner Core */}
      <mesh scale={[0.8, 0.8, 0.8]}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#D72638" wireframe />
      </mesh>

      {/* Orbiting Rings */}
      <mesh ref={ringRef}>
        <torusGeometry args={[2.2, 0.05, 16, 100]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.4} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[1.8, 0.05, 16, 100]} />
        <meshStandardMaterial color="#F4B000" transparent opacity={0.6} />
      </mesh>
    </group>
  );
};

const DesignMesh = () => {
  // Stacked cards with parallax feel
  return (
    <group rotation={[0.2, -0.3, 0]}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        {/* Back Card */}
        <RoundedBox args={[2, 2.8, 0.1]} radius={0.1} smoothness={4} position={[0.5, 0.5, -0.5]} rotation={[0, 0, -0.1]}>
          <meshStandardMaterial color="#333333" roughness={0.5} />
        </RoundedBox>
        {/* Middle Card */}
        <RoundedBox args={[2, 2.8, 0.1]} radius={0.1} smoothness={4} position={[0, 0, 0]} rotation={[0, 0, 0.05]}>
          <meshStandardMaterial color="#F4B000" roughness={0.5} />
        </RoundedBox>
        {/* Front Card */}
        <RoundedBox args={[2, 2.8, 0.1]} radius={0.1} smoothness={4} position={[-0.5, -0.5, 0.5]} rotation={[0, 0, -0.05]}>
          <meshStandardMaterial color="#ffffff" roughness={0.5} />
        </RoundedBox>
      </Float>
    </group>
  );
};

const HardwareMesh = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.3;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.4, 0.4, 0]}>
      {/* Main Chip Body */}
      <mesh>
        <boxGeometry args={[2.5, 2.5, 0.4]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.3} metalness={0.8} />
      </mesh>
      
      {/* Gold Pins/Traces */}
      <mesh position={[0, 0, 0.21]}>
        <planeGeometry args={[2.2, 2.2]} />
        <meshStandardMaterial color="#F4B000" wireframe />
      </mesh>

      {/* Central Processor */}
      <mesh position={[0, 0, 0.25]}>
        <boxGeometry args={[1, 1, 0.1]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      
      {/* Animated Circuit Lines (Simulated with floating bits) */}
      <Float speed={5} rotationIntensity={0} floatIntensity={0}>
        <mesh position={[0.8, 0.8, 0.3]}>
          <boxGeometry args={[0.2, 0.2, 0.2]} />
          <meshStandardMaterial color="#F4B000" emissive="#F4B000" emissiveIntensity={2} />
        </mesh>
      </Float>
    </group>
  );
};

const Department3D = ({ domain }: Department3DProps) => {
  const MeshComponent = useMemo(() => {
    switch (domain) {
      case 'web-mobile': return WebMobileMesh;
      case 'cyber-security': return CyberSecurityMesh;
      case 'design': return DesignMesh;
      case 'hardware': return HardwareMesh;
      default: return WebMobileMesh;
    }
  }, [domain]);

  return (
    <div className="w-full h-[300px] md:h-[500px] relative">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 6]} />
        <Environment preset="city" />
        
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#F4B000" />
        <pointLight position={[-10, -5, -10]} intensity={0.8} color="#D72638" />
        <spotLight position={[0, 10, 0]} angle={0.5} penumbra={1} intensity={1} color="#ffffff" />

        {/* The 3D Object */}
        <PresentationControls
          global={false} // Spin globally or only when hovering the canvas
          cursor={true} // Whether to toggle cursor style on drag
          snap={true} // Snap-back to center (can also be a spring config)
          speed={1} // Speed factor
          zoom={1} // Zoom factor when half-pressed
          rotation={[0, 0, 0]} // Default rotation
          polar={[-Math.PI / 4, Math.PI / 4]} // Vertical limits
          azimuth={[-Math.PI / 4, Math.PI / 4]} // Horizontal limits
          config={{ mass: 1, tension: 170, friction: 26 }} // Spring config
        >
          <Float speed={2} rotationIntensity={0.4} floatIntensity={0.4} floatingRange={[-0.1, 0.1]}>
            <MeshComponent />
          </Float>
        </PresentationControls>

        <ContactShadows position={[0, -3, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
      </Canvas>
    </div>
  );
};

export default Department3D;
