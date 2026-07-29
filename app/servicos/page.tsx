import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const servicos = [
  {
    titulo: "Contact Center",
    descricao: "Atendimento de excelência por voz, digital (e‑mail, WhatsApp & chat), redes sociais e suporte técnico multicanal."
  },
  {
    titulo: "Gestão Digital 360º",
    descricao: "Direção estratégica, produção de conteúdo, gestão de comunidades e inteligência de dados para a sua marca."
  },
  {
    titulo: "IA Conversacional (Voz)",
    descricao: "Agentes de IA transacionais e informativos, sempre disponíveis (24/7/365), com capacidade de escalar para milhares de chamadas simultâneas."
  },
  {
    titulo: "IA para Canais Digitais",
    descricao: "Automação inteligente em WhatsApp, webchat e redes sociais, com triagem e encaminhamento para agentes humanos."
  },
  {
    titulo: "Cliente Mistério",
    descricao: "Avaliação presencial, telefónica e digital para medir a qualidade do atendimento e o cumprimento de padrões."
  },
  {
    titulo: "Estudos de Mercado",
    descricao: "Satisfação (NPS), comportamento do consumidor, posicionamento de marca e análises estratégicas."
  },
  {
    titulo: "Gestão de Retalho",
    descricao: "Recrutamento, formação, field marketing e gestão operacional de equipas de loja."
  },
  {
    titulo: "Formação Especializada",
    descricao: "Vendas, atendimento ao cliente, liderança e soft skills com programas práticos e focados em resultados."
  },
  {
    titulo: "Outsourcing & BPO",
    descricao: "Assumimos processos operacionais, de vendas, TI e administrativos, libertando‑o para o core do negócio."
  },
  {
    titulo: "Tecnologia",
    descricao: "Plataformas de Contact Center, sistemas à medida e integrações de IA para impulsionar a eficiência."
  },
];

export default function ServicosPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Cabeçalho */}
        <section className="bg-azul-escuro text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold">Serviços</h1>
            <p className="mt-4 text-lg text-gray-300 max-w-3xl">
              Soluções integradas e inovadoras em Customer Experience, Outsourcing e Tecnologia.
            </p>
          </div>
        </section>

        {/* Lista de Serviços */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {servicos.map((servico) => (
                <div
                  key={servico.titulo}
                  className="bg-white border border-gray-100 rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
                >
                  <h3 className="text-xl font-semibold text-azul-escuro mb-2">{servico.titulo}</h3>
                  <p className="text-cinza-medio">{servico.descricao}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}