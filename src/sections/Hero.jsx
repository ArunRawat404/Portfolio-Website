import { Suspense, lazy } from "react";
import { useMediaQuery } from 'react-responsive';
import { calculateSizes } from '../constants/index';
import Button from "../components/Button";
import SafeBoundary from "../components/SafeBoundary";

const HeroScene = lazy(() => import("../components/HeroScene"));

const Hero = () => {
    // Use media queries to determine screen size
    const isSmall = useMediaQuery({ maxWidth: 440 });
    const isMobile = useMediaQuery({ maxWidth: 768 });
    const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

    const sizes = calculateSizes(isSmall, isMobile, isTablet);

    return (
        <section className="relative flex flex-col w-full min-h-screen" id="home">
            <div className="flex flex-col w-full gap-3 mx-auto mt-20 sm:mt-36 c-space">
                <h1 className="text-xl font-medium text-center text-white sm:text-3xl font-generalsans">
                    Hi, I am Arun Rawat <span className="waving-hand" aria-hidden="true">👋</span>
                </h1>
                <h2 className="hero_tag text-gray_gradient">a Software Engineer</h2>
            </div>

            <div className="absolute inset-0 w-full h-full">
                <SafeBoundary>
                    <Suspense fallback={null}>
                        <HeroScene sizes={sizes} isMobile={isMobile} />
                    </Suspense>
                </SafeBoundary>
            </div>

            <div className="absolute left-0 right-0 z-10 w-full bottom-7 c-space">
                <a href="#about" className="w-fit">
                    <Button name="Let's work together" isBeam containerClass="sm:w-fit w-full sm:min-w-96" />
                </a>
            </div>
        </section>
    );
};

export default Hero;