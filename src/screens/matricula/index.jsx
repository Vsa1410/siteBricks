import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function PreMatricula() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
    
      {/* Conteúdo principal */}
      <main className="flex-1">
        {/* Hero / Título */}
        <Header />
        <section className="bg-blue-900 text-white py-12">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Pré-matrícula Escola Bricks
            </h1>
            <p className="text-base md:text-lg text-blue-100 max-w-3xl mx-auto">
              Preencha o formulário de pré-matrícula para iniciar o processo de
              ingresso na Escola Bricks. Nossa equipe entrará em contato para
              tirar dúvidas, agendar visitas e orientar sobre as próximas etapas.
            </p>
          </div>
        </section>

        {/* Bloco com informações + formulário */}
        <section className="py-10">
          <div className="max-w-5xl mx-auto px-4 grid gap-10 md:grid-cols-2">
            {/* Coluna esquerda – informações / benefícios */}
            <div>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">
                Por que fazer a pré‑matrícula?
              </h2>
              <p className="text-gray-700 mb-4">
                A pré‑matrícula é o primeiro passo para garantir uma vaga na
                Escola Bricks. Ao preencher o formulário, você manifesta o
                interesse em matricular seu filho e nos permite conhecer melhor
                o perfil da família e da criança.
              </p>
              <p className="text-gray-700 mb-4">
                Após o envio, nossa equipe pedagógica e administrativa entrará
                em contato para confirmar dados, apresentar detalhes sobre a
                proposta pedagógica, horários, valores e condições especiais,
                além de agendar uma visita à escola, se desejado.
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Não gera cobrança imediata e nem garante a vaga por si só;</li>
                <li>Facilita o contato com a escola e agiliza o atendimento;</li>
                <li>Permite organizar turmas, horários e disponibilidade de vagas;</li>
                <li>É o primeiro passo para fazer parte da comunidade Bricks.</li>
              </ul>
            </div>

            {/* Coluna direita – formulário */}
            <div className="bg-white shadow-lg rounded-lg p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-blue-900 mb-4">
                Formulário de pré‑matrícula
              </h2>

              <form className="space-y-4">
                {/* Dados do responsável */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nome do responsável
                  </label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Nome completo do responsável"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      E-mail
                    </label>
                    <input
                      type="email"
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="seuemail@exemplo.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Telefone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="(32) 9 0000-0000"
                    />
                  </div>
                </div>

                {/* Dados do aluno */}
                <div className="pt-2">
                  <h3 className="text-sm font-semibold text-blue-900 mb-2">
                    Dados do aluno
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nome do aluno
                      </label>
                      <input
                        type="text"
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Nome completo do aluno"
                      />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Data de nascimento
                        </label>
                        <input
                          type="date"
                          className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Série / etapa de interesse
                        </label>
                        <select
                          className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Selecione uma opção
                          </option>
                          <option>Educação Infantil</option>
                          <option>Ensino Fundamental I</option>
                          <option>Ensino Fundamental II</option>
                          {/* ajuste conforme as etapas da Bricks */}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Período / diferencial de interesse */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Período / diferenciais de interesse
                  </label>
                  <div className="space-y-1 text-sm text-gray-700">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-gray-300" />
                      <span>Horário integral (7h às 19h)</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-gray-300" />
                      <span>Transporte escolar próprio</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-gray-300" />
                      <span>Alimentação na escola</span>
                    </label>
                    
                  </div>
                </div>

                {/* Campo de observações */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Observações adicionais
                  </label>
                  <textarea
                    rows={3}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Informe dúvidas, necessidades específicas ou qualquer informação que julgar importante."
                  />
                </div>

                {/* Consentimento / LGPD simples */}
                <div className="text-xs text-gray-600">
                  Ao enviar este formulário, você autoriza a Escola Bricks a entrar em
                  contato pelos canais informados para dar continuidade ao processo de
                  pré‑matrícula e fornecer informações sobre a escola.
                </div>

                {/* Botão */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold py-2 px-4 rounded-md transition-colors"
                  >
                    Enviar pré‑matrícula
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Se quiser, pode reutilizar seu <Footer /> aqui */}
      <Footer /> 
    </div>
  );
}