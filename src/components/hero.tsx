import { useEffect, useState } from "react";


export default function Hero() {

    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);


    return (
        <section id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
            style={{ backgroundColor: 'var(--color-cream)' }}>


            <div
                className="absolute rounded-full"
                style={{
                    width: '600px',
                    height: '600px',
                    background: 'radial-gradient(circle, #F0E6D8 0%, transparent 70%)',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    opacity: 0.8,
                }}
            />
            <div
                className="absolute left-8 top-1/2 hidden lg:block"
                style={{
                    width: '1px',
                    height: visible ? '180px' : '0px',
                    backgroundColor: 'var(--color-mocha)',
                    transform: 'translateY(-50%)',
                    transition: 'height 1.2s ease',
                    transitionDelay: '0.8s',
                }}
            />

            {/* Linha decorativa direita */}
            <div
                className="absolute right-8 top-1/2 hidden lg:block"
                style={{
                    width: '1px',
                    height: visible ? '180px' : '0px',
                    backgroundColor: 'var(--color-mocha)',
                    transform: 'translateY(-50%)',
                    transition: 'height 1.2s ease',
                    transitionDelay: '0.8s',
                }}
            />
        </section>
    )
}