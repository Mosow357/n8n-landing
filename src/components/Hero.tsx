import React from 'react';
import { AnimatedSection } from './AnimatedSection';


const UserAvatar: React.FC<{ src: string; alt: string; className?: string }> = ({ src, alt, className = '' }) => (
    <img
        className={`w-10 h-10 rounded-full border-2 border-slate-900 -ml-3 ${className}`}
        src={src}
        alt={alt}
    />
);

export const Hero: React.FC = () => {
    return (
        <section className="relative lg:min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16">
            <div className="container mx-auto px-6 text-center z-10">
                <AnimatedSection delay={100} className="w-fit mx-auto">
                    <div className="flex justify-center items-center gap-3 mb-6 bg-slate-800/50 border border-slate-700/50 rounded-full px-4 py-2 transition-all duration-300 hover:border-slate-600">
                        <div className="flex">
                            <UserAvatar src="https://picsum.photos/id/1005/40/40" alt="User 1" className="ml-0"/>
                            <UserAvatar src="https://picsum.photos/id/1011/40/40" alt="User 2" />
                            <UserAvatar src="https://picsum.photos/id/1025/40/40" alt="User 3" />
                            <UserAvatar src="https://picsum.photos/id/1027/40/40" alt="User 4" />
                        </div>
                        <span className="text-slate-300 text-sm font-medium">Con la confianza de +100 clientes</span>
                    </div>
                </AnimatedSection>

                <AnimatedSection delay={300}>
                    <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-4">
                        Automatiza tu negocio con
                        <br />
                        <span className="text-cyan-400">Agentes N8N Inteligentes</span>
                    </h1>
                </AnimatedSection>
                
                <AnimatedSection delay={500}>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10">
                        Simplifica procesos, mejora la atención al cliente y optimiza tus operaciones con nuestras soluciones de automatización a medida.
                    </p>
                </AnimatedSection>

                <AnimatedSection delay={700}>
                    <form className="flex flex-col sm:flex-row gap-2 max-w-lg mx-auto bg-slate-800/60 backdrop-blur-sm border border-slate-700 rounded-2xl p-2">
                        <input 
                            type="email" 
                            placeholder="Ingresa tu correo de trabajo"
                            className="flex-grow bg-transparent text-white px-4 py-2 focus:outline-none placeholder-slate-500 text-center sm:text-left rounded-2xl"
                        />
                        
                            <button type="submit" className="w-full bg-cyan-400 text-slate-900 font-bold py-3 px-8 rounded-2xl hover:bg-cyan-300 transition-all duration-300 transform hover:scale-105">
                                Comenzar
                            </button>
                        
                    </form>
                </AnimatedSection>
            </div>
        </section>
    );
};