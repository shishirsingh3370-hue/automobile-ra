"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import CategorySelector from "@/components/CategorySelector";
import ProductSection from "@/components/ProductSection";
import ServiceSection from "@/components/ServiceSection";

export default function Home() {
    const [category, setCategory] = useState<'fuel' | 'ev'>('fuel');

    return (
        <main className="min-h-screen bg-black text-white selection:bg-red-500/30">
            <Header />
            <Hero />
            <CategorySelector active={category} onSelect={setCategory} />
            <ProductSection category={category} />
            <ServiceSection />
            <AboutUs />
        </main>
    );
}
