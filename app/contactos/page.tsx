'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { SubmitEvent, useState } from 'react';

type Erros = {
  nome?: string;
  email?: string;
  mensagem?: string;
};

export default function ContactosPage() {
  const [erros, setErros] = useState<Erros>({});

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const mensagem = form.mensagem.value.trim();

    const novosErros: Erros = {};
    if (!nome) novosErros.nome = 'Campo obrigatório';
    if (!email) novosErros.email = 'Campo obrigatório';
    if (!mensagem) novosErros.mensagem = 'Campo obrigatório';

    setErros(novosErros);

    if (Object.keys(novosErros).length > 0) return;

    // TODO: envio do formulário
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Cabeçalho */}
        <section className="bg-azul-escuro text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold">Contactos</h1>
            <p className="mt-4 text-lg text-gray-300 max-w-3xl">
              Fale connosco. Estamos prontos para ajudar a sua empresa a crescer.
            </p>
          </div>
        </section>

        {/* Informações + Formulário */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Coluna da esquerda: Informações */}
            <div>
              <h2 className="text-2xl font-bold text-azul-escuro mb-6">Onde estamos</h2>
              <div className="space-y-4 text-cinza-escuro">
                <div>
                  <strong className="block text-azul-escuro">Morada</strong>
                  <p>Edifício Masuika, Bloco A, 1º andar, Porta 1C</p>
                  <p>Luanda, Angola</p>
                </div>
                <div>
                  <strong className="block text-azul-escuro">Telefone</strong>
                  <p>+244 959 019 001</p>
                </div>
                <div>
                  <strong className="block text-azul-escuro">E‑mail</strong>
                  <p>geral@meccall.ao</p>
                </div>
                <div>
                  <strong className="block text-azul-escuro">WhatsApp</strong>
                  <Link
                    href="https://wa.me/244959019001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-laranja hover:underline"
                  >
                    Enviar mensagem
                  </Link>
                </div>
                <div>
                  <strong className="block text-azul-escuro mb-2">Redes Sociais</strong>
                  <div className="flex gap-4 text-laranja text-sm">
                    <Link href="https://www.tiktok.com/@meccall7" target="_blank" rel="noopener noreferrer" className="hover:underline">TikTok</Link>
                    <Link href="https://ao.linkedin.com/company/meccall" target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</Link>
                    <Link href="https://www.instagram.com/meccall_/" target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</Link>
                    <Link href="https://www.facebook.com/meccallcontactcenter/" target="_blank" rel="noopener noreferrer" className="hover:underline">Facebook</Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Coluna da direita: Formulário */}
            <div>
              <h2 className="text-2xl font-bold text-azul-escuro mb-6">Envie‑nos uma mensagem</h2>
              <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                <div>
                  <label htmlFor="nome" className="block text-sm font-medium text-azul-escuro mb-1">
                    Nome
                  </label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-laranja ${
                      erros.nome ? 'border-laranja' : 'border-gray-300'
                    }`}
                  />
                  {erros.nome && (
                    <p className="mt-1 text-sm text-laranja">{erros.nome}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-azul-escuro mb-1">
                    E‑mail
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-laranja ${
                      erros.email ? 'border-laranja' : 'border-gray-300'
                    }`}
                  />
                  {erros.email && (
                    <p className="mt-1 text-sm text-laranja">{erros.email}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="mensagem" className="block text-sm font-medium text-azul-escuro mb-1">
                    Mensagem
                  </label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    rows={4}
                    className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-laranja ${
                      erros.mensagem ? 'border-laranja' : 'border-gray-300'
                    }`}
                  />
                  {erros.mensagem && (
                    <p className="mt-1 text-sm text-laranja">{erros.mensagem}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="bg-laranja hover:bg-laranja-hover text-white font-semibold px-6 py-2 rounded-md transition-colors"
                >
                  Enviar
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}