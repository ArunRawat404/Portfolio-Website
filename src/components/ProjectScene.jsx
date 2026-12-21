import { Canvas } from '@react-three/fiber';
import { Center, OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';
import CanvasLoader from './CanvasLoader';
import DemoComputer from './DemoComputer';

// Loaded lazily from Projects so the 3D libraries don't block the first paint.
const ProjectScene = ({ texture }) => (
    <Canvas>
        <ambientLight intensity={Math.PI} />
        <directionalLight position={[10, 10, 5]} />
        <Center >
            <Suspense fallback={<CanvasLoader />}>
                <group scale={2} position={[0, -3, 0]} rotation={[0, -0.1, 0]}>
                    <DemoComputer texture={texture} />
                </group>
            </Suspense>
        </Center>
        <OrbitControls maxPolarAngle={Math.PI / 2} enableZoom={false} enablePan={false} />
    </Canvas>
);

export default ProjectScene;
