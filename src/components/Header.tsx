import React from 'react';


const Logo = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 30C23.732 30 30 23.732 30 16C30 8.26801 23.732 2 16 2C8.26801 2 2 8.26801 2 16C2 23.732 8.26801 30 16 30Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 22L22 16L16 10" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 16H22" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

interface HeaderProps {
    onContactClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onContactClick }) => {
    const navLinks = ["Servicios", "Cómo funciona", "Nosotros"];

    return (
        <header className="fixed top-0 left-0 right-0 z-50">
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                {/* Left Section */}
                <div className="flex items-center gap-4 bg-slate-900/50 backdrop-blur-md rounded-2xl px-4 py-2 border border-slate-700/50">
                    <Logo />
                    <div className="hidden md:flex items-center gap-4">
                        {navLinks.map((link) => (
                            <a key={link} href="#" className="text-slate-300 hover:text-white transition-colors duration-300 text-sm font-medium">{link}</a>
                        ))}
                    </div>
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-4 bg-slate-900/50 backdrop-blur-md rounded-2xl px-3 py-2 border border-slate-700/50">
                     <a href="#" className="text-slate-300 hover:text-white transition-colors duration-300 text-sm font-medium hidden sm:block">Blog</a>
                     <a href="#" className="text-slate-300 hover:text-white transition-colors duration-300 text-sm font-medium hidden sm:block">Docs</a>
                     
                     <button onClick={onContactClick} className="block bg-cyan-400 text-slate-900 font-bold py-2 px-4 rounded-2xl text-sm hover:bg-cyan-300 transition-all duration-300 transform hover:scale-105">
                            Contactar
                     </button>
                     
                </div>
            </nav>
        </header>
    );
};