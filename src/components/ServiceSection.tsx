
'use client';

import { motion } from 'framer-motion';
import { Wrench, ShieldCheck, Clock } from 'lucide-react';

export default function ServiceSection() {
    const services = [
        { icon: Wrench, title: "PRECISION TUNING", desc: "Factory-grade calibration for zero-G handling." },
        { icon: ShieldCheck, title: "LIFETIME WARRANTY", desc: "Comprehensive coverage for every component." },
        { icon: Clock, title: "24/7 SUPPORT", desc: "Global rapid response team." },
    ];

    return (
        <section id="engineered-longevity" className="py-24 md:py-32 bg-[#F4F4F4] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                {/* Text Content */}
                <div className="space-y-12">
                    <motion.h2
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-6xl font-black text-[#000000] tracking-tighter leading-[0.9]"
                    >
                        ENGINEERED <br /> LONGEVITY<span className="text-[#FF0000]">.</span>
                    </motion.h2>

                    <div className="grid gap-8">
                        {services.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex items-start gap-6 group cursor-default"
                            >
                                <div className="p-3 bg-[#000000] text-white rounded-none shadow-[4px_4px_0px_#FF0000] group-hover:translate-y-[-2px] group-hover:translate-x-[-2px] group-hover:shadow-[6px_6px_0px_#FF0000] transition-all">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-black text-[#000000] tracking-tight">{item.title}</h4>
                                    <p className="text-[#000000]/60 text-sm font-medium tracking-wide">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Visuals */}
                {/* Right Column: Image Frame */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative h-[600px] w-full"
                >
                    {/* Main Image */}
                    <div className="absolute inset-0 bg-[#000000]/5 z-10" /> {/* Overlay for slight contrast */}
                    <img
                        src="/assets/workshop.jpeg"
                        alt="RAW ALGO Workshop Interior"
                        className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700 ease-out"
                    />

                    {/* Corner Accents */}
                    <div className="absolute -top-4 -left-4 w-16 h-16 border-t-[2px] border-l-[2px] border-[#FF0000] z-20" />
                    <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-[2px] border-r-[2px] border-[#FF0000] z-20" />

                    {/* Decorative Tech Elements */}
                    <div className="absolute bottom-8 left-8 z-20 bg-black/80 backdrop-blur-md px-4 py-2 border-l-2 border-[#FF0000]">
                        <span className="text-white text-xs font-mono tracking-widest">
                            SERVICE_CENTER_V2 // STATUS: ONLINE
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
