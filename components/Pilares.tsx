"use client";

import { motion } from "framer-motion";

export default function Pilares() {
  const pilares = [
    {
      titulo: "Customer Service",
      descricao:
        "Foco total na experiência do cliente (CX), com atendimento de excelência em todos os canais.",
      icone: (
        <svg className="w-10 h-10 text-laranja" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M18.364 5.636a9 9 0 010 12.728M5.636 18.364a9 9 0 010-12.728M8.464 15.536a5 5 0 010-7.072M15.536 8.464a5 5 0 010 7.072M12 12h.01" />
        </svg>
      ),
    },
    {
      titulo: "Outsourcing",
      descricao:
        "Gestão eficiente de talentos e processos, assumindo a operação para que o seu negócio se foque no core.",
      icone: (
        <svg className="w-10 h-10 text-laranja" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      titulo: "Tecnologia",
      descricao:
        "Desenvolvimento e inovação constante, com plataformas de Contact Center, sistemas à medida e IA.",
      icone: (
        <svg className="w-10 h-10 text-laranja" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pilares.map((pilar, index) => (
            <motion.div
              key={pilar.titulo}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
              className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="mb-4">{pilar.icone}</div>
              <h3 className="text-xl font-semibold text-azul-escuro mb-2">
                {pilar.titulo}
              </h3>
              <p className="text-cinza-medio">{pilar.descricao}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}