import React from 'react';
import { AnimatedSection } from './AnimatedSection';

const ChatbotIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
);

const SocialIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const SupportIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const OrderIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
);

export interface Service {
    icon: React.ReactNode;
    title: string;
    description: string;
    detailedDescription: string;
    metrics: {
        title: string;
        data: number[];
    }[];
}

interface ServiceCardProps {
    service: Service;
    onClick: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onClick }) => {
    return (
        <button 
            onClick={onClick}
            className="text-left bg-slate-800/50 p-6 mb-6 rounded-2xl border border-slate-700/50 group hover:border-cyan-400/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10 w-full"
        >
            <div className="mb-4 w-14 h-14 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-700 group-hover:bg-cyan-900/50 group-hover:border-cyan-400/50 transition-colors duration-300">
                {service.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
            <p className="text-slate-400 leading-relaxed">{service.description}</p>
        </button>
    );
};

interface ServicesProps {
    onServiceClick: (service: Service) => void;
}

export const Services: React.FC<ServicesProps> = ({ onServiceClick }) => {
    const servicesData: Service[] = [
        {
            icon: <ChatbotIcon />,
            title: "Chatbots Automatizados",
            description: "Interactúa con tus clientes de forma instantánea y eficiente, resolviendo dudas y captando leads sin intervención humana.",
            detailedDescription: "Nuestros chatbots utilizan IA para comprender y responder a las consultas de los clientes en tiempo real. Esto no solo mejora la satisfacción del cliente al proporcionar respuestas instantáneas, sino que también libera a tu equipo para que se concentre en tareas más complejas. Aumenta la captación de leads y la eficiencia operativa.",
            metrics: [
                { title: "Tasa de Resolución (%)", data: [65, 70, 78, 82, 88, 94] },
                { title: "Satisfacción del Cliente (%)", data: [75, 78, 85, 88, 90, 92] },
            ]
        },
        {
            icon: <SocialIcon />,
            title: "Gestión de Redes Sociales",
            description: "Programa publicaciones, responde comentarios y analiza el rendimiento de tus redes sociales de forma totalmente automática.",
            detailedDescription: "Mantén una presencia activa y coherente en todas tus plataformas sociales sin el esfuerzo manual. Nuestro agente automatizado puede programar contenido, interactuar con tu audiencia y recopilar datos analíticos para optimizar tu estrategia, permitiéndote construir una comunidad más fuerte y comprometida.",
            metrics: [
                { title: "Crecimiento de Audiencia (%)", data: [5, 8, 12, 18, 25, 33] },
                { title: "Tasa de Interacción (%)", data: [2.5, 3.1, 3.8, 4.5, 5.2, 6.0] },
            ]
        },
        {
            icon: <SupportIcon />,
            title: "Atención al Cliente 24/7",
            description: "Ofrece soporte ininterrumpido a tus clientes, gestionando tickets y proporcionando respuestas rápidas a cualquier hora del día.",
            detailedDescription: "Nunca más te pierdas una consulta de un cliente. Nuestro sistema de soporte 24/7 automatiza la creación de tickets, categoriza problemas y proporciona respuestas a las preguntas más frecuentes, asegurando que tus clientes se sientan escuchados y atendidos en todo momento, mejorando la lealtad y la retención.",
            metrics: [
                { title: "Tickets Resueltos (miles)", data: [1.2, 1.5, 1.8, 2.2, 2.7, 3.5] },
                { title: "Tiempo de Primera Respuesta (min)", data: [15, 12, 9, 6, 4, 2] },
            ]
        },
        {
            icon: <OrderIcon />,
            title: "Procesamiento de Pedidos",
            description: "Automatiza la recepción, confirmación y seguimiento de pedidos, reduciendo errores y acelerando el ciclo de venta.",
            detailedDescription: "Optimiza tu ecommerce desde la compra hasta la entrega. Nuestro sistema automatizado procesa los pedidos entrantes, envía confirmaciones, actualiza el inventario y notifica a los clientes sobre el estado del envío. Esto reduce drásticamente los errores manuales y acelera todo el proceso de cumplimiento.",
            metrics: [
                { title: "Tasa de Error (%)", data: [5.0, 4.1, 3.2, 2.1, 1.3, 0.6] },
                { title: "Tiempo de Procesamiento (horas)", data: [8, 7, 6, 4.5, 3, 2] },
            ]
        }
    ];

    return (
        <section className="py-20 lg:min-h-screen lg:flex lg:items-center" id="services">
            <div className="container mx-auto px-6">
                <AnimatedSection className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-white">Nuestros Servicios de Automatización</h2>
                    <p className="text-lg text-slate-400 max-w-3xl mx-auto mt-4">Soluciones diseñadas para llevar tu negocio al siguiente nivel de eficiencia y productividad.</p>
                </AnimatedSection>
                <AnimatedSection
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
                    cascade
                    damping={0.1}
                >
                    {servicesData.map((service, index) => (
                        <ServiceCard key={index} service={service} onClick={() => onServiceClick(service)} />
                    ))}
                </AnimatedSection>
            </div>
        </section>
    );
};