export default function Diferenciais() {
  const diferenciais = [
    {
      titulo: "Abordagem centrada no cliente",
      descricao:
        "Criamos conexões reais e duradouras, focadas na satisfação total. Adaptamos os nossos serviços às metas e desafios da sua organização.",
      icone: (
        <svg className="w-10 h-10 text-laranja" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M14.828 14.828a4 4 0 01-5.656 0M9.172 9.172a4 4 0 015.656 0M12 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      titulo: "Soluções personalizadas",
      descricao:
        "Desenvolvemos estratégias ajustadas ao seu modelo de negócio, com serviços flexíveis e adaptados às suas necessidades específicas.",
      icone: (
        <svg className="w-10 h-10 text-laranja" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      ),
    },
    {
      titulo: "Inovação tecnológica",
      descricao:
        "Utilizamos ferramentas avançadas, IA conversacional e plataformas de última geração para garantir eficiência e resultados.",
      icone: (
        <svg className="w-10 h-10 text-laranja" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-azul-escuro text-center mb-12">
          Porquê a MEC Call?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {diferenciais.map((item) => (
            <div
              key={item.titulo}
              className="flex flex-col items-center text-center p-6"
            >
              <div className="mb-4">{item.icone}</div>
              <h3 className="text-xl font-semibold text-azul-escuro mb-2">
                {item.titulo}
              </h3>
              <p className="text-cinza-medio">{item.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}