
'use client';

import { motion } from 'framer-motion';
import { Fuel, Zap } from 'lucide-react';
import { clsx } from 'clsx';
import { floatShadow } from '@/lib/utils';

interface CategorySelectorProps {
    active: 'fuel' | 'ev';
    onSelect: (category: 'fuel' | 'ev') => void;
}

export default function CategorySelector({ active, onSelect }: CategorySelectorProps) {
    return (
        <div className="relative z-30 -mt-12 flex justify-center">
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className={clsx(
                    "bg-white/5 backdrop-filter backdrop-blur-xl border border-neutral/40 p-2 rounded-2xl flex items-center gap-2",
                    floatShadow
                )}
            >
                <button
                    onClick={() => onSelect('fuel')}
                    className={clsx(
                        "relative px-8 py-4 rounded-xl flex items-center gap-3 transition-all duration-300",
                        active === 'fuel' ? "bg-secondary text-white shadow-lg" : "text-secondary hover:bg-neutral/10"
                    )}
                >
                    <Fuel className="w-5 h-5" />
                    <span className="font-bold tracking-widest text-sm">COMBUSTION</span>
                    {active === 'fuel' && (
                        <motion.div
                            layoutId="activeGlow"
                            className="absolute inset-0 rounded-xl bg-secondary -z-10"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                    )}
                </button>

                <button
                    onClick={() => onSelect('ev')}
                    className={clsx(
                        "relative px-8 py-4 rounded-xl flex items-center gap-3 transition-all duration-300",
                        active === 'ev' ? "bg-secondary text-white shadow-lg" : "text-secondary hover:bg-neutral/10"
                    )}
                >
                    <Zap className="w-5 h-5" />
                    <span className="font-bold tracking-widest text-sm">ELECTRIC</span>
                    {active === 'ev' && (
                        <motion.div
                            layoutId="activeGlow"
                            className="absolute inset-0 rounded-xl bg-secondary -z-10"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                    )}
                </button>
            </motion.div>
        </div>
    );
}
