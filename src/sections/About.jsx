import { useState, Suspense, lazy } from 'react'
import Button from "../components/Button";
import SafeBoundary from "../components/SafeBoundary";

const GlobeView = lazy(() => import("../components/GlobeView"));

const About = () => {
    const myEmail = "arunrawatar404@gmail.com"
    const [hasCopied, setHasCopied] = useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText(myEmail)

        setHasCopied(true);

        setTimeout(() => {
            setHasCopied(false)
        }, 2000)
    }

    return (
        <section className="my-20 c-space" id="about">
            <div className="grid h-full grid-cols-1 gap-5 xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2">
                <div className="col-span-1 xl:row-span-3">
                    <div className="grid-container">
                        <img src="/assets/grid1.png" alt="Arun Rawat" className="w-full sm:h-[276px] h-fit object-contain" />
                        <div>
                            <h3 className="grid-headtext">Hello, I am Arun Rawat</h3>
                            <p className="grid-subtext">I’m a Software Engineer at Cumulations Technologies. Through my current role, freelancing, startup work and internships, I’ve worked on both backend and frontend development. I’m quick to learn, adapt to new technologies, and good at solving problems.</p>
                        </div>
                    </div>
                </div>
                <div className="col-span-1 xl:row-span-3">
                    <div className="grid-container">
                        <img src="/assets/mern.avif" alt="MERN stack: MongoDB, Express, React, Node.js" className="w-full sm:h-[276px] h-fit object-contain" />
                        <div>
                            <h3 className="grid-headtext">Skills</h3>
                            <p className="grid-subtext">I work with Python and JavaScript, specializing in the backend with MERN stack.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-span-1 xl:row-span-4">
                    <div className="grid-container">
                        <div className="w-full rounded-3xl sm:h-[326px] h-fit flex justify-center items-center">
                            <SafeBoundary>
                                <Suspense fallback={<div style={{ width: 326, height: 326 }} />}>
                                    <GlobeView />
                                </Suspense>
                            </SafeBoundary>
                        </div>
                        <div>
                            <h3 className="grid-headtext">I work remotely across most timezones</h3>
                            <p className="grid-subtext">I'm based in India, with remote work available</p>
                            <a href="#contact" className="w-fit">
                                <Button name="Contact me" isBeam containerClass="w-full mt-10" />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="xl:col-span-2 xl:row-span-3">
                    <div className="grid-container">
                        <img src="/assets/grid3.png" alt="Coding and technology" className="w-full sm:h-[276px] h-fit object-contain" />
                        <div>
                            <h3 className="grid-headtext">My Passion for Coding/technology</h3>
                            <p className="grid-subtext">I love building and breaking things. I love solving problems and building things through code. I learn things fast and have a knack for figuring things out.</p>
                        </div>
                    </div>
                </div>
                <div className="xl:col-span-1 xl:row-span-2">
                    <div className="grid-container">
                        <img
                            src="assets/grid4.png"
                            alt="Contact Arun Rawat"
                            className="w-full md:h-[126px] sm:h-[276px] h-fit object-cover sm:object-top"
                        />

                        <div className="space-y-2">
                            <h3 className="text-center grid-headtext">Contact me</h3>
                            <div className="copy-container" onClick={handleCopy}>
                                <img src={hasCopied ? "assets/tick.svg" : "assets/copy.svg"} alt={hasCopied ? "Copied" : "Copy email"} />
                                <p className="font-medium text-white lg:text-2xl md:text-xl text-gray_gradient">{myEmail}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About;