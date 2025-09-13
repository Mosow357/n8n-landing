import React, { useState } from 'react';
import { Fade } from 'react-awesome-reveal';


interface ContactFormProps {
    isOpen: boolean;
    onClose: () => void;
}

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

export const ContactForm: React.FC<ContactFormProps> = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    if (!isOpen) {
        return null;
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form data submitted:", formData);
        // Here you would typically send the data to a server
        alert("¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.");
        onClose();
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div 
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
            <Fade triggerOnce duration={300} className="fixed inset-0">
                <div 
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    onClick={onClose}
                    aria-hidden="true"
                />
            </Fade>
            <Fade triggerOnce direction="up" delay={100} className="relative z-10 w-full max-w-lg">
                <div 
                    className="bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-2xl shadow-2xl shadow-cyan-900/20"
                >
                    <div className="p-6 md:p-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-white">Hablemos de tu proyecto</h2>
                            <button 
                                onClick={onClose}
                                className="text-slate-500 hover:text-white transition-colors duration-300"
                                aria-label="Cerrar modal"
                            >
                                <CloseIcon />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="sr-only">Nombre</label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    placeholder="Tu nombre"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-shadow duration-300"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="sr-only">Correo electrónico</label>
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    placeholder="Tu correo de trabajo"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-shadow duration-300"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="sr-only">Mensaje</label>
                                <textarea
                                    name="message"
                                    id="message"
                                    placeholder="Cuéntanos sobre tu idea o necesidad..."
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-shadow duration-300 resize-none"
                                />
                            </div>
                             <div className="pt-2">
                                
                                <button type="submit" className="w-full bg-cyan-400 text-slate-900 font-bold py-3 px-8 rounded-2xl hover:bg-cyan-300 transition-all duration-300 transform hover:scale-105">
                                        Enviar Mensaje
                                </button>
                                
                             </div>
                        </form>
                    </div>
                </div>
            </Fade>
        </div>
    );
};