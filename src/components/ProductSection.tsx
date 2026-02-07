
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { floatShadow } from '@/lib/utils'; // Make sure this is imported correctly or redefined

interface ProductSectionProps {
    category: 'fuel' | 'ev';
}

const CAR_DATA = {
    combustion: [
        {
            id: "combustion-01",
            model_code: "RA-V",
            name: "VANTAGE",
            category: "combustion",
            price: "$185,000",
            tagline: "Mechanical Purity.",
            specs: {
                engine: "4.0L V8 Bi-Turbo",
                hp: "580 HP",
                "0_60": "3.2s",
                top_speed: "195 mph"
            },
            colors: { hex: "#0a0a0a", name: "Obsidian Black" },
            image: "/assets/ra_v_vantage_side_profile_1770288382134.png"
        },
        {
            id: "combustion-02",
            model_code: "RA-GT",
            name: "BLACK SERIES",
            category: "combustion",
            price: "$345,000",
            tagline: "Track Weapon.",
            specs: {
                engine: "5.2L V10 N/A",
                hp: "730 HP",
                "0_60": "2.8s",
                top_speed: "210 mph"
            },
            colors: { hex: "#262626", name: "Matte Carbon" },
            image: "/assets/ra_gt_black_series_front_3_4_1770288399552.png"
        },
        {
            id: "combustion-03",
            model_code: "RA-X",
            name: "ARMOR",
            category: "combustion",
            price: "$260,000",
            tagline: "Terrain Dominance.",
            specs: {
                engine: "6.0L W12 Twin-Turbo",
                hp: "850 HP",
                "0_60": "3.1s",
                top_speed: "190 mph"
            },
            colors: { hex: "#374151", name: "Gunmetal Grey" },
            image: "/assets/ra_x_armor_suv_side_profile_1770288418160.png"
        },
    ],
    electric: [
        {
            id: "electric-01",
            model_code: "RA-E",
            name: "ETHOS",
            category: "electric",
            price: "$2,200,000",
            tagline: "Silence is Violent.",
            specs: {
                engine: "Quad-Motor",
                hp: "1,900 HP",
                "0_60": "1.8s",
                range: "350 mi"
            },
            colors: { hex: "#E2E8F0", name: "Liquid Silver" },
            image: "/assets/ra_e_ethos_concept_side_1770288434937.png"
        },
        {
            id: "electric-02",
            model_code: "RA-I",
            name: "ION",
            category: "electric",
            price: "$140,000",
            tagline: "The Digital Standard.",
            specs: {
                engine: "Dual-Motor",
                hp: "950 HP",
                "0_60": "2.1s",
                range: "500 mi"
            },
            colors: { hex: "#F8FAFC", name: "Ceramic White" },
            image: "/assets/ra_i_ion_sedan_front_3_4_1770288454507.png"
        },
        {
            id: "electric-03",
            model_code: "RA-Z",
            name: "BLADE",
            category: "electric",
            price: "$300,000",
            tagline: "Open Air. Zero Noise.",
            specs: {
                engine: "RWD Performance",
                hp: "600 HP",
                "0_60": "2.5s",
                range: "300 mi"
            },
            colors: { hex: "#DC2626", name: "Racing Red" },
            image: "/assets/ra_z_blade_convertible_top_down_1770288471129.png"
        }
    ]
};

export default function ProductSection({ category }: ProductSectionProps) {

    // Internal mapping to handle 'fuel'/'ev' prop vs 'combustion'/'electric' data keys
    const dataCategory = category === 'fuel' ? 'combustion' : 'electric';
    const currentCars = CAR_DATA[dataCategory] || [];

    return (
        <section id="product-section" className="relative z-20 pb-40 bg-[#F4F4F4] pt-16">

            {/* Subsection A: USP Feature (Mechanical Purity vs Silent Torque) */}
            <div className="w-full h-[80vh] flex items-center justify-center overflow-hidden relative mb-20 isolate">
                {category === 'fuel' ? (
                    <motion.div
                        key="mechanical-purity"
                        initial={{ opacity: 0, scale: 1 }}
                        whileInView={{ opacity: 1, scale: 1.05 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.8,
                            ease: [0.4, 0, 0.2, 1],
                            scale: { duration: 1.2, ease: "linear" }
                        }}
                        className="w-full h-full relative"
                    >
                        {/* Video Layer (Base) */}
                        <video
                            id="raw-text-mask"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="auto"
                            className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125 opacity-80 z-0"
                            style={{
                                willChange: "transform, opacity",
                                backfaceVisibility: "hidden",
                                transform: "translateZ(0)"
                            }}
                        >
                            <source src="/assets/mechanical-gear-macro.webm" type="video/webm" />
                        </video>

                        {/* Mask Layer (Screen Blend Mode) - Creates the "Text Window" effect on #F4F4F4 */}
                        <div className="absolute inset-0 bg-[#F4F4F4] mix-blend-screen flex items-center justify-center z-10 select-none">
                            <span
                                className="font-black text-black tracking-tighter leading-none"
                                style={{ fontSize: 'clamp(12rem, 25vw, 35rem)' }}
                            >
                                RAW
                            </span>
                        </div>

                        {/* Foreground Overlay */}
                        <div className="relative z-20 text-center space-y-4 h-full flex flex-col items-center justify-center">
                            <h3 className="text-5xl md:text-7xl font-black text-[#000000] tracking-tighter leading-none">
                                MECHANICAL PURITY
                            </h3>
                            <p className="text-[#000000] tracking-widest font-mono text-sm max-w-md mx-auto font-bold opacity-80">
                                NO FILTERS. NO ASSIST. JUST DRIVING.
                            </p>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="silent-torque"
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        variants={{
                            initial: { opacity: 0, scale: 0.98, filter: "blur(4px)" },
                            animate: {
                                opacity: 1,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.6,
                                    ease: "circOut",
                                    staggerChildren: 0.1
                                }
                            }
                        }}
                        className="w-full h-full relative"
                    >
                        {/* Glitch Overlay Effect (Entry only) */}
                        <motion.div
                            variants={{
                                initial: { opacity: 1 },
                                animate: { opacity: 0, transition: { duration: 0.4, delay: 0.2 } }
                            }}
                            className="absolute inset-0 z-30 bg-[#F4F4F4] pointer-events-none mix-blend-difference"
                        />

                        {/* Video Layer (Base) */}
                        <video
                            id="volt-text-mask"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="auto"
                            className="absolute inset-0 w-full h-full object-cover z-0"
                            style={{
                                filter: "grayscale(100%) contrast(1.3) brightness(1.1)",
                                willChange: "transform, opacity",
                                backfaceVisibility: "hidden",
                                transform: "translateZ(0)"
                            }}
                        >
                            <source src="/assets/electric-arc-macro.webm" type="video/webm" />
                        </video>

                        {/* Mask Layer */}
                        <div className="absolute inset-0 bg-[#F4F4F4] mix-blend-screen flex items-center justify-center z-10 select-none">
                            <span
                                className="font-black text-black tracking-tighter leading-none"
                                style={{ fontSize: 'clamp(12rem, 25vw, 35rem)', letterSpacing: '-0.05em' }}
                            >
                                VOLT
                            </span>
                        </div>

                        {/* Foreground Overlay - Glitch Text Effect */}
                        <div className="relative z-20 text-center space-y-4 h-full flex flex-col items-center justify-center">
                            <motion.h3
                                variants={{
                                    initial: { x: -10, opacity: 0 },
                                    animate: {
                                        x: 0,
                                        opacity: 1,
                                        transition: { type: "spring", stiffness: 300, damping: 20 }
                                    }
                                }}
                                className="text-5xl md:text-7xl font-black text-[#000000] tracking-tighter leading-none"
                            >
                                SILENT TORQUE
                            </motion.h3>
                            <motion.p
                                variants={{
                                    initial: { x: 10, opacity: 0 },
                                    animate: {
                                        x: 0,
                                        opacity: 1,
                                        transition: { type: "spring", stiffness: 300, damping: 20 }
                                    }
                                }}
                                className="text-[#000000] tracking-widest font-mono text-sm max-w-md mx-auto font-bold opacity-80"
                            >
                                THE FUTURE IS HERE. AND IT IS FAST.
                            </motion.p>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Subsection B: Product Grid */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16" id="model-lineup">
                <div className="flex items-end justify-between mb-16 border-b border-secondary/10 pb-8">
                    <h2 className="text-5xl font-black text-secondary tracking-tighter">
                        MODEL LINEUP <span className="text-[#FF0000]">.</span>
                    </h2>
                    <span className="font-mono text-xs text-secondary/40 tracking-widest hidden md:block">
                        // SERIES: {dataCategory.toUpperCase()}
                    </span>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={category}
                        layout
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        variants={{
                            initial: { opacity: 0, y: 20 },
                            animate: {
                                opacity: 1,
                                y: 0,
                                transition: {
                                    duration: 0.3,
                                    staggerChildren: 0.15
                                }
                            },
                            exit: {
                                opacity: 0,
                                y: -20,
                                transition: { duration: 0.3 }
                            }
                        }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[500px]"
                    >
                        {currentCars.length > 0 ? (
                            currentCars.map((car, index) => (
                                <motion.div
                                    key={car.id}
                                    layout
                                    variants={{
                                        initial: { opacity: 0, y: 30 },
                                        animate: {
                                            opacity: 1,
                                            y: 0,
                                            transition: { duration: 0.5, ease: "easeOut" }
                                        }
                                    }}
                                    whileHover={{
                                        y: -8,
                                        boxShadow: "0 20px 40px -10px rgba(0,0,0,0.15)"
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className="group relative bg-[#FFFFFF] p-0 flex flex-col cursor-pointer overflow-hidden shadow-sm"
                                >
                                    {/* Image Container - Poster Style (2/3 Aspect Ratio) */}
                                    <div className="aspect-[2/3] w-full relative overflow-hidden bg-[#F0F0F0]">
                                        {car.image ? (
                                            <motion.img
                                                src={car.image}
                                                alt={car.name || "Vehicle"}
                                                loading={index === 0 ? "eager" : "lazy"}
                                                className="w-full h-full object-cover object-center"
                                                whileHover={{ scale: 1.05 }}
                                                transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <span className="font-mono text-xs text-secondary/20">[NO IMAGE ASSET]</span>
                                            </div>
                                        )}

                                        {/* Specs Overlay - Minimal */}
                                        <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <span className="bg-secondary text-white text-[10px] font-bold px-2 py-1 tracking-widest uppercase">
                                                configurator
                                            </span>
                                        </div>

                                        {/* Color Dot */}
                                        <div className="absolute bottom-4 left-4 z-10">
                                            <div
                                                className="w-4 h-4 rounded-full border border-white/20 shadow-sm"
                                                style={{ backgroundColor: car.colors.hex }}
                                                title={car.colors.name}
                                            />
                                        </div>
                                    </div>

                                    <div className="p-6 space-y-3 relative z-20 bg-white">
                                        <div className="flex flex-col">
                                            <div className="flex items-center justify-between">
                                                <span className="text-[10px] font-mono text-red-600 font-bold tracking-widest">{car.model_code}</span>
                                                <span className="text-[10px] font-mono text-gray-400 font-bold tracking-widest">{car.price}</span>
                                            </div>
                                            <h3 className="text-2xl font-black text-[#000000] italic group-hover:text-[#DC2626] transition-colors leading-none mt-1">
                                                {car.name}
                                            </h3>
                                        </div>

                                        <div className="min-h-[3rem] border-t border-secondary/10 pt-3">
                                            <p className="text-xs font-bold text-[#000000]/60 tracking-[0.1em] font-mono">
                                                {car.tagline}
                                            </p>
                                        </div>

                                        {/* Quick Specs Grid */}
                                        <div className="grid grid-cols-3 gap-2 pt-2 text-[10px] uppercase tracking-wider font-mono text-black/50">
                                            <div>
                                                <span className="block text-black font-bold">{car.specs.hp}</span>
                                                <span>Power</span>
                                            </div>
                                            <div>
                                                <span className="block text-black font-bold">{car.specs['0_60']}</span>
                                                <span>0-60</span>
                                            </div>
                                            <div>
                                                <span className="block text-black font-bold">{(car.specs as any).top_speed || (car.specs as any).range}</span>
                                                <span>{(car.specs as any).top_speed ? 'Top' : 'Rng'}</span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="col-span-full h-96 flex items-center justify-center border border-dashed border-secondary/20 bg-white/50"
                            >
                                <span className="font-mono text-secondary/40">NO MODELS FOUND IN CATEGORY</span>
                            </motion.div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section >
    );
}
