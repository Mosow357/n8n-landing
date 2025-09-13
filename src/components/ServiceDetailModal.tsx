import React from 'react';
import { Fade } from 'react-awesome-reveal';
import { type Service } from './Services';
import { ProgressChart } from './ProgressChart';

interface ServiceDetailModalProps {
    service: Service | null;
    onClose: () => void;
}

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ service, onClose }) => {
    if (!service) {
        return null;
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-detail-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
            <Fade triggerOnce duration={300} className="fixed inset-0">
                <div
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    onClick={onClose}
                    aria-hidden="true"
                />
            </Fade>
            <Fade triggerOnce direction="up" delay={100} className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                <div
                    className="bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-2xl shadow-2xl shadow-cyan-900/20"
                >
                    <div className="p-6 md:p-8">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h2 id="service-detail-title" className="text-2xl md:text-3xl font-bold text-white mb-2">{service.title}</h2>
                                <p className="text-slate-400 max-w-2xl">{service.detailedDescription}</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="text-slate-500 hover:text-white transition-colors duration-300 flex-shrink-0 ml-4"
                                aria-label="Cerrar modal"
                            >
                                <CloseIcon />
                            </button>
                        </div>

                        <div className="border-t border-slate-700/50 my-6" />
                        
                        <h3 className="text-xl font-bold text-white mb-4">Métricas de Éxito y Progresión</h3>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                            {service.metrics.map((metric, index) => (
                                <div key={index} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                                     <ProgressChart
                                        title={metric.title}
                                        data={metric.data}
                                        color="#22d3ee"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Fade>
        </div>
    );
};