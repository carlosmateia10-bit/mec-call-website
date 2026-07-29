export default function Footer() {
  return (
    <footer className="bg-azul-escuro text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contactos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contactos</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Edifício Masuika, Bloco A, 1º andar, Porta 1C</li>
              <li>Luanda, Angola</li>
              <li className="pt-2">geral@meccall.ao</li>
              <li>+244 959 019 001</li>
            </ul>
          </div>

          {/* Links rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="/sobre" className="hover:text-laranja transition-colors">Sobre Nós</a></li>
              <li><a href="/servicos" className="hover:text-laranja transition-colors">Serviços</a></li>
              <li><a href="/carreiras" className="hover:text-laranja transition-colors">Carreiras</a></li>
              <li><a href="/contactos" className="hover:text-laranja transition-colors">Contactos</a></li>
            </ul>
          </div>

          {/* Redes Sociais */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Redes Sociais</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="https://www.tiktok.com/@meccall7" target="_blank" rel="noopener noreferrer" className="hover:text-laranja transition-colors">TikTok</a></li>
              <li><a href="https://ao.linkedin.com/company/meccall" target="_blank" rel="noopener noreferrer" className="hover:text-laranja transition-colors">LinkedIn</a></li>
              <li><a href="https://www.instagram.com/meccall_/" target="_blank" rel="noopener noreferrer" className="hover:text-laranja transition-colors">Instagram</a></li>
              <li><a href="https://www.facebook.com/meccallcontactcenter/" target="_blank" rel="noopener noreferrer" className="hover:text-laranja transition-colors">Facebook</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} MEC Call. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}