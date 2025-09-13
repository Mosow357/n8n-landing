import React from 'react';
import { AnimatedSection } from './AnimatedSection';

const Logo = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 30C23.732 30 30 23.732 30 16C30 8.26801 23.732 2 16 2C8.26801 2 2 8.26801 2 16C2 23.732 8.26801 30 16 30Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 22L22 16L16 10" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 16H22" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


export const Footer: React.FC = () => {
    return (
        <footer className="border-t border-slate-800">
            <AnimatedSection>
                <div className="container mx-auto px-6 py-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="flex items-center gap-4 mb-6 md:mb-0">
                            <Logo />
                            <span className="text-white font-bold text-lg">N8N Agents</span>
                        </div>
                        <div className="flex items-center gap-6">
                             <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors duration-300">Servicios</a>
                             <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors duration-300">Blog</a>
                             <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors duration-300">Contacto</a>
                        </div>
                    </div>
                    <div className="text-center text-slate-500 mt-8 pt-8 border-t border-slate-800">
                        <p>&copy; {new Date().getFullYear()} N8N Automation Agents. Todos los derechos reservados.</p>
                    </div>
                </div>
            </AnimatedSection>
        </footer>
    );
};