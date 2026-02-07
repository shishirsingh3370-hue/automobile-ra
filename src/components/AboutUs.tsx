
'use client';

import { motion } from 'framer-motion';

export default function AboutUs() {
    return (
        <section className="py-32 bg-secondary text-white relative">
            <div className="max-w-7xl mx-auto px-6 text-center space-y-16">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto space-y-6"
                >
                    <h2 className="text-sm font-bold text-tertiary tracking-[0.3em]">THE ORIGIN</h2>
                    <h3 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
                        BORN IN <br /> ZERO G.
                    </h3>
                    <p className="text-lg text-neutral/60 leading-relaxed">
                        We asked a simple question: What if a car wasn't built for the road, but for the space between it?
                        Raw Algo mimics the physics of flight, delivering a driving experience that feels less like rolling, and more like levitating.
                    </p>
                </motion.div>

                {/* Video Placeholder */}
                {/* Video Container */}
                <motion.div
                    id="video-container"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full h-[60vh] bg-neutral/10 border border-neutral/20 flex items-center justify-center relative overflow-hidden group"
                >
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover object-center absolute inset-0 z-0"
                    >
                        <source src="/assets/LIFT.webm" type="video/webm" />
                    </video>

                    {/* Overlay for depth */}
                    <div className="absolute inset-0 bg-secondary/20 pointer-events-none z-10" />

                    {/* Antigravity Float Animation for the container border/glow if desired */}
                    <div className="absolute inset-0 border border-transparent group-hover:border-tertiary/20 transition-all duration-700 pointer-events-none z-20" />
                </motion.div>

            </div>
        </section>
    );
}
