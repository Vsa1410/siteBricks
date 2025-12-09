import React from "react";
import logo2 from "../../assets/logo2.png";

export default function Footer() {
  return (
    <footer className="footer-container p-4 bg-gray-200 text-blue-950 mt-10 w-full shadow-lg">
      <div className="mb-4 md:flex pt-10 lg:flex justify-around">
        <div className="flex flex-col md:flex-row justify-center gap-10 items-start">
          <div>
            <img
              src={logo2}
              alt="Escola Bricks Logo"
              className="w-20 h-20 md:mb-2"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">Escola Bricks</h2>
            <p className="mb-2">
              Endereço: Rua Francisco Vaz de Magalhães, 300, Cascatinha, Juiz de Fora - MG
            </p>
            <a href="tel:+5532988978184">

                <p className="mb-2">Telefone/WhatsApp: (32) 98897-8184</p>
            </a>
            <a href="mailto:atendimento@bricksschool.com.br">
                <p className="mb-2">Email: atendimento@bricksschool.com.br</p>
            </a>
          </div>
        </div>

        <div className="flex flex-col mt-6 md:mt-0">
          <h3 className="text-xl font-semibold mb-2">Siga-nos nas redes sociais</h3>
          <div className="flex flex-col space-y-1">
            <a
              href="https://www.facebook.com/bricksbilingualschool/?locale=pt_BR"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Facebook
            </a>
            <a
              href="https://www.instagram.com/escolabricks/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Instagram
            </a>
          </div>

          <div className="font-semibold pt-4">
            <a
              href="https://www.jfempregos.com.br/empresa/centro-educacional-maximus-participacoes-eireli"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Trabalhe conosco
            </a>
          </div>
        </div>
      </div>

      <div className="flex justify-center py-4  bg-gray-100 mt-20">
        <p className="text-gray-700">
          © 2025 Escola Bricks. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
    