import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function CarreirasPage() {
  const faqs = [
    {
      pergunta: "Como me candidato?",
      resposta:
        "A candidatura é feita exclusivamente através do link oficial https://meccall.ao/recrutamento. Já não são aceites candidaturas por e-mail.",
    },
    {
      pergunta: "O link não funciona. O que fazer?",
      resposta:
        "Atualize a página, tente novamente ou utilize outro dispositivo/navegador. Se a dificuldade persistir, contacte-nos por mensagem.",
    },
    {
      pergunta: "Já me candidatei antes. Tenho de reenviar?",
      resposta:
        "Se foi antes da atualização do sistema, sim, reenvie pelo link oficial. Se já usou o link atualizado, o seu currículo já está registado.",
    },
    {
      pergunta: "O anexo do CV falhou. Porquê?",
      resposta:
        "O ficheiro pode ser demasiado pesado ou estar num formato incompatível. Use PDF até 5MB. Se o problema continuar, contacte-nos.",
    },
    {
      pergunta: "O vídeo de candidatura não carrega.",
      resposta:
        "Reduza a duração para até 30 segundos e tente novamente. Se persistir, contacte-nos por mensagem privada.",
    },
    {
      pergunta: "Quando serei contactado?",
      resposta:
        "As candidaturas são espontâneas e analisadas conforme as necessidades da empresa. Não há um prazo definido, mas pode consultar o estado da sua candidatura enviando uma mensagem via WhatsApp com o seu nome e número de telefone.",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Cabeçalho */}
        <section className="bg-azul-escuro text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold">Carreiras</h1>
            <p className="mt-4 text-lg text-gray-300 max-w-3xl">
              Junte-se a uma equipa jovem, com mais de 10 anos de experiência, e ajude-nos a transformar a experiência dos clientes em Angola.
            </p>
          </div>
        </section>

        {/* Apelo + Link de Candidatura */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-azul-escuro mb-6">
              Faça parte da nossa equipa
            </h2>
            <p className="text-cinza-medio max-w-2xl mx-auto mb-8">
              Acreditamos que o talento angolano é o nosso maior ativo. Se tem paixão pelo atendimento ao cliente, tecnologia ou gestão, candidate-se agora.
            </p>
            <Link
              href="https://meccall.ao/recrutamento"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-laranja hover:bg-laranja-hover text-white font-semibold px-8 py-3 rounded-md transition-colors"
            >
              Candidatar-me Agora
            </Link>
            <p className="mt-4 text-sm text-cinza-medio">
              O link abre numa nova janela. Certifique-se de que o seu CV está em PDF (até 5MB).
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-cinza-claro">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-azul-escuro text-center mb-8">
              Perguntas Frequentes
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
                  <h3 className="text-lg font-semibold text-azul-escuro mb-2">
                    {faq.pergunta}
                  </h3>
                  <p className="text-cinza-medio text-sm">{faq.resposta}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contacto de Apoio */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-azul-escuro mb-4">
              Precisa de ajuda?
            </h2>
            <p className="text-cinza-medio mb-6">
              Se tiver dificuldades com a candidatura, envie uma mensagem para o nosso WhatsApp.
            </p>
            <Link
              href="https://wa.me/244959019001"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-md transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Falar por WhatsApp
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}