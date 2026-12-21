import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { Suspense } from 'react';
import HackerRoom from './HackerRoom';
import CanvasLoader from './CanvasLoader';
import ReactLogo from './ReactLogo';
import Cube from './Cube';
import Rings from './Rings';
import HeroCamera from './HeroCamera';

// Loaded lazily from Hero so the 3D libraries don't block the first paint.
const HeroScene = ({ sizes, isMobile }) => (
    <Canvas className="w-full h-full">
        <Suspense fallback={<CanvasLoader />}>
            <PerspectiveCamera makeDefault position={[0, 0, 30]} />

            <HeroCamera isMobile={isMobile}>
                <HackerRoom scale={sizes.deskScale} position={sizes.deskPosition} rotation={[0.1, -Math.PI, 0]} />
            </HeroCamera>

            <group>
                {/* <Target position={sizes.targetPosition} /> */}
                <Cube position={sizes.targetPosition} />
                <ReactLogo position={sizes.reactLogoPosition} />
                <Rings position={sizes.ringPosition} />
                <Cube position={sizes.cubePosition} />
            </group>

            <ambientLight intensity={1} />
            <directionalLight position={[10, 10, 10]} intensity={0.5} />
        </Suspense>
    </Canvas>
);

export default HeroScene;
