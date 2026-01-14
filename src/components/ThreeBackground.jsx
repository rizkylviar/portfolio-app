import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function GeometricShape({ geometry, position, rotationSpeed, floatSpeed, floatOffset }) {
    const meshRef = useRef()

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += rotationSpeed.x
            meshRef.current.rotation.y += rotationSpeed.y
            meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * floatSpeed + floatOffset) * 0.5
        }
    })

    return (
        <mesh ref={meshRef} position={position} geometry={geometry}>
            <meshBasicMaterial color="black" wireframe transparent opacity={0.8} />
        </mesh>
    )
}

function Scene() {
    const shapes = useMemo(() => {
        const geometries = [
            new THREE.BoxGeometry(2, 2, 2),
            new THREE.TorusGeometry(1, 0.4, 8, 16),
            new THREE.OctahedronGeometry(1.5),
            new THREE.TetrahedronGeometry(1.5),
            new THREE.IcosahedronGeometry(1.2),
        ]

        return Array.from({ length: 20 }, (_, i) => ({
            id: i,
            geometry: geometries[Math.floor(Math.random() * geometries.length)],
            position: [
                (Math.random() - 0.5) * 50,
                (Math.random() - 0.5) * 50,
                (Math.random() - 0.5) * 30 - 10,
            ],
            rotationSpeed: {
                x: (Math.random() - 0.5) * 0.02,
                y: (Math.random() - 0.5) * 0.02,
            },
            floatSpeed: Math.random() * 0.5 + 0.5,
            floatOffset: Math.random() * Math.PI * 2,
        }))
    }, [])

    return (
        <>
            {shapes.map((shape) => (
                <GeometricShape key={shape.id} {...shape} />
            ))}
        </>
    )
}

export default function ThreeBackground() {
    return (
        <div className="fixed inset-0 z-[-1] opacity-15">
            <Canvas camera={{ position: [0, 0, 20], fov: 75 }}>
                <Scene />
            </Canvas>
        </div>
    )
}
