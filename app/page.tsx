import Navbar from '@/components/Navbar';
import Pilares from '@/components/Pilares';
import Parceiros from '@/components/Parceiros';
import Diferenciais from '@/components/Diferenciais';
import CTAFinal from '@/components/CTAFinal';
import BackToTop from '@/components/BackToTop';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Hero */}
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-azul-escuro">
            Experiência que transforma
          </h1>
          <p className="mt-6 text-lg text-cinza-medio max-w-2xl mx-auto">
            Customer Service, Outsourcing e Tecnologia ao serviço do seu negócio em Angola.
          </p>
        </div>

        {/* Pilares */}
        <Pilares />

        {/* Parceiros */}
        <Parceiros />

        {/* Diferenciais */}
        <Diferenciais />

        {/* CTA Final */}
        <CTAFinal />
      </main>

      {/* Voltar ao Topo */}
      <BackToTop />

      {/* Footer */}
      <Footer />
    </>
  );
}