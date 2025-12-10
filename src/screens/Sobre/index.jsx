import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
// Se tiver uma imagem:
import imagemSobre from "../../assets/barco.jpg";

export default function Sobre() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        <section className="max-w-5xl mx-auto px-4 py-12 lg:py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            {/* Coluna texto */}
            <div>
              <h1 className="text-red-950 font-semibold text-3xl md:text-4xl mb-4">
                Nosso trabalho
              </h1>

              <div className="w-20 h-1 bg-amber-400 rounded mb-6" />

              <p className="text-gray-700 text-base md:text-lg text-justify mb-4">
                Na Bricks, somos uma escola bilíngue e humanizada, inspirada nas 
                abordagens Reggio Emilia e Emmi Pikler, que reconhecem a criança 
                como protagonista, capaz e curiosa por natureza. 
              </p>

              <p className="text-gray-700 text-base md:text-lg text-justify mb-4">
                Aqui, cada aluno é convidado a explorar, criar e descobrir o mundo 
                por meio de projetos significativos, contextos planejados com 
                intencionalidade e experiências que desenvolvem todas as dimensões 
                do ser.
              </p>

              <p className="text-gray-700 text-base md:text-lg text-justify mb-4">
                Valorizamos o vínculo, o respeito ao tempo de cada criança e a 
                construção da autonomia com responsabilidade. Nosso ambiente é 
                acolhedor, seguro e preparado para explorar a criatividade, o 
                pensamento crítico e as relações.
              </p>

              <p className="text-gray-700 text-base md:text-lg text-justify mb-4">
                Com o processo bilíngue presente no cotidiano — de forma natural e 
                afetiva — oferecemos uma formação completa, que amplia horizontes 
                e fortalece competências para a vida.
              </p>

              <p className="text-gray-700 text-base md:text-lg text-justify">
                Aqui, aprendemos com propósito e sempre com muita sensibilidade e 
                cuidado.
              </p>
            </div>

            {/* Coluna visual */}
            <div className="hidden lg:flex justify-center">
              <div className="bg-white rounded-lg shadow-lg p-4 lg:p-6 w-full lg:w-3/4">
                {/* Se tiver imagem real, use o <img> */}
                <img
                  src={imagemSobre}
                  alt="Imagem sobre a escola"
                  className="rounded-md mb-4 w-full h-64 object-cover"
                />
                  
                

                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-amber-400" />
                    <span>Ambientes planejados com intencionalidade pedagógica.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-amber-400" />
                    <span>Respeito ao tempo, à escuta e às relações de cada criança.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-amber-400" />
                    <span>Vivências bilíngues que nascem do cotidiano, de forma afetiva.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}