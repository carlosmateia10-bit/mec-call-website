export default function Parceiros() {
  const parceiros = [
    "Africell",
    "Afrimoney",
    "PstBet",
    "Faci-X",
    "Purifiltro",
    "Sanlam Allianz",
  ];

  return (
    <section className="py-16 bg-cinza-claro">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-azul-escuro mb-8">
          Confiam em Nós
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {parceiros.map((nome) => (
            <div
              key={nome}
              className="flex items-center justify-center h-20 bg-white rounded-lg shadow-sm border border-gray-200 text-cinza-escuro font-semibold text-sm tracking-wide px-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {nome}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}