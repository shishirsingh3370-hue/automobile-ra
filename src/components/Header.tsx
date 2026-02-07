
'use client';

import Link from 'next/link';
import { User, Menu } from 'lucide-react';
import { motion } from 'framer-motion';
import { glassPanel } from '@/lib/utils';
import { clsx } from 'clsx';

export default function Header() {
    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between",
                glassPanel
            )}
        >
            {/* Left: Navigation */}
            <nav className="hidden md:flex space-x-8">
                {['MODELS', 'TECHNOLOGY', 'RACING'].map((item) => (
                    <Link key={item} href={`#${item.toLowerCase()}`} className="text-sm font-bold tracking-widest text-secondary/80 hover:text-tertiary transition-colors">
                        {item}
                    </Link>
                ))}
            </nav>
            <button className="md:hidden text-secondary">
                <Menu />
            </button>

            {/* Center: Brand Logo */}
            <div className="absolute left-1/2 transform -translate-x-1/2">
                <Link href="/" className="text-2xl font-black tracking-tighter italic text-secondary group">
                    RAW <span className="text-tertiary group-hover:scale-110 inline-block transition-transform duration-300">ALGO</span>
                </Link>
            </div>

            {/* Right: User Profile */}
            <div className="flex items-center space-x-4">
                <button className="text-sm font-bold text-secondary/60 hover:text-secondary uppercase tracking-wider hidden sm:block">
                    Account
                </button>
                <div className="p-2 rounded-full border border-neutral/30 hover:bg-neutral/10 cursor-pointer transition-colors">
                    <User className="w-5 h-5 text-secondary" />
                </div>
            </div>
        </motion.header>
    );
}
