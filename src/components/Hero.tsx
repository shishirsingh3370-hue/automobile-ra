
'use client';

import { motion } from 'framer-motion';
import { MoveRight } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center bg-primary">
            {/* Background Video Container */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
                className="absolute inset-0 z-0 bg-[#E5E7EB]"
                style={{
                    maskImage: "linear-gradient(to bottom, black 80%, transparent 100%), radial-gradient(circle at center, black 60%, transparent 100%)",
                    WebkitMaskImage: "linear-gradient(to bottom, black 80%, transparent 100%), radial-gradient(circle at center, black 60%, transparent 100%)",
                    maskComposite: "intersect",
                    WebkitMaskComposite: "source-in"
                }}
            >
                <video
                    autoPlay
                    muted
                    playsInline
                    preload="auto"
                    poster="/Whisk_car_split_view.png"
                    className="w-full h-full object-cover object-center min-h-[100vh]"
                    style={{
                        imageRendering: 'optimizeQuality' as any,
                        transform: 'translateZ(0)',
                        willChange: 'transform'
                    }}
                    onEnded={() => {
                        document.getElementById('product-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                >
                    <source src="/car_split.webm" type="video/webm" />
                </video>
                <div className="hero-overlay" />
                {/* Fallback/Overlay if video background is pure white to blend */}
                <div className="absolute inset-0 mix-blend-multiply bg-[#E5E7EB]/10 pointer-events-none" />
            </motion.div>

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-20">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="space-y-2"
                >
                    <h1 className="text-[12vw] leading-[0.85] font-black tracking-tighter text-secondary mix-blend-multiply">
                        DEFY <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-neutral to-transparent">
                            GRAVITY.
                        </span>
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="mt-8 ml-2 max-w-lg secondary-text-container"
                    style={{
                        background: "rgba(229, 231, 235, 0.6)",
                        backdropFilter: "blur(12px)",
                        padding: "1.5rem",
                        borderRadius: "8px",
                        borderLeft: "4px solid #DC2626",
                        boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)"
                    }}
                >
                    <p className="text-xl text-secondary font-bold tracking-wide">
                        Where engineering meets weightlessness. Experience the future of high-performance driving.
                    </p>

                    <button className="group mt-6 px-8 py-4 bg-tertiary text-white font-bold tracking-widest flex items-center gap-4 hover:bg-tertiary/90 transition-all hover:scale-105 hover:shadow-[0_20px_40px_-10px_rgba(220,38,38,0.5)]">
                        DISCOVER MORE
                        <MoveRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </button>
                </motion.div>
            </div>

            {/* Decorative / Antigravity Elements */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 right-[10%] w-64 h-64 border border-neutral/20 rounded-full blur-3xl bg-neutral/10 z-0 pointer-events-none"
            />
        </section>
    );
}
