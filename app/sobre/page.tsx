import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function SobrePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Cabeçalho da página */}
        <section className="bg-azul-escuro text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold">Sobre Nós</h1>
            <p className="mt-4 text-lg text-gray-300 max-w-3xl">
              Conheça a história, a missão e os valores que fazem da MEC Call uma referência em Customer Experience em Angola.
            </p>
          </div>
        </section>

        {/* Quem Somos */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-azul-escuro mb-8">Quem Somos</h2>
            <div className="prose max-w-none text-cinza-escuro space-y-4">
              <p>
                Somos uma empresa angolana dedicada a elevar o padrão de atendimento e gestão de processos, com foco total na <strong>Customer Experience (CX)</strong>. A nossa atuação baseia-se na excelência operacional e na inovação constante.
              </p>
              <p>
                A MEC Call surge no mercado como uma empresa voltada para o Atendimento ao Cliente, Telemarketing, Experiência do Cliente e Satisfação de Clientes, Formação e Outsourcing.
              </p>
              <p>
                Temos como objetivo desenvolver novas soluções de negócio e fornecer valor ao mercado angolano, um compromisso que assumimos diariamente. Proporcionamos serviços de alta qualidade com foco em eficiência, inovação e satisfação do cliente, com a utilização de tecnologia e equipa altamente capacitada.
              </p>
              <p>
                A nossa equipa é jovem, com mais de 10 anos de experiência e sólidas competências no setor de Contact Centers e atendimento ao cliente, apostada em usar o seu potencial para o desenvolvimento de Angola.
              </p>
              <p>
                Acreditamos que o nosso know-how sobre o mercado angolano e o setor de atuação seja o nosso diferencial em termos de contributo para os nossos clientes.
              </p>
              <p className="font-semibold text-azul-escuro">
                As nossas três áreas centrais de atuação são:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Customer Service</strong> — foco total na experiência do cliente (CX).</li>
                <li><strong>Outsourcing</strong> — gestão eficiente de talentos e processos.</li>
                <li><strong>Tecnologia</strong> — desenvolvimento e inovação constante.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Missão */}
        <section className="py-16 bg-cinza-claro">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-azul-escuro mb-8">Missão</h2>
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8">
              <blockquote className="text-2xl font-semibold text-azul-escuro italic text-center">
                &ldquo;Transformar experiências através de soluções integradas e inovadoras em Angola.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        {/* Porquê a MEC Call? */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-azul-escuro mb-8">Porquê a MEC Call?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
                <h3 className="text-xl font-semibold text-azul-escuro mb-4">Abordagem centrada no cliente</h3>
                <p className="text-cinza-medio">
                  Criamos conexões reais e duradouras, focadas na satisfação total. O nosso foco é a sua organização — estamos aqui para entender as suas metas e desafios, adaptando os nossos serviços para se alinharem aos seus objetivos.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
                <h3 className="text-xl font-semibold text-azul-escuro mb-4">Soluções personalizadas</h3>
                <p className="text-cinza-medio">
                  Adaptamos os nossos serviços às necessidades específicas do seu negócio, desenvolvendo estratégias ajustadas ao seu modelo de negócio.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
                <h3 className="text-xl font-semibold text-azul-escuro mb-4">Inovação tecnológica</h3>
                <p className="text-cinza-medio">
                  Utilizamos ferramentas avançadas para garantir eficiência e resultados. Implementamos tecnologias inovadoras para transformar o atendimento ao cliente — as nossas soluções automatizadas garantem eficiência, precisão e uma experiência personalizada em cada interação.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}