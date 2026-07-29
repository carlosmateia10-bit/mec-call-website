import Link from 'next/link';

export default function CTAFinal() {
  return (
    <section className="bg-laranja py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Pronto para transformar a experiência dos seus clientes?
        </h2>
        <p className="text-white/80 mb-8 max-w-2xl mx-auto">
          Entre em contacto connosco e descubra como podemos ajudar a sua empresa a crescer.
        </p>
        <Link
          href="/contactos"
          className="inline-block bg-white text-laranja font-semibold px-8 py-3 rounded-md hover:bg-gray-100 transition-colors"
        >
          Contacte-nos
        </Link>
      </div>
    </section>
  );
}