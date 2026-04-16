'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { FileText, Info, ChevronDown, CheckCircle2 } from 'lucide-react';

const categories = [
  {
    id: 'residencia',
    label: 'Residência Permanente',
    docs: [
      { name: 'Passaporte válido', obs: 'Validade mínima de 6 meses', required: true },
      { name: 'Certidão de nascimento', obs: 'Original + tradução juramentada (PT-ES)', required: true },
      { name: 'Certidão de casamento', obs: 'Se aplicável, com tradução juramentada', required: false },
      { name: 'Antecedentes criminais', obs: 'Federal e estadual, emitidos há no máximo 3 meses', required: true },
      { name: 'Comprovante de renda', obs: 'Mínimo 5 salários mínimos paraguaios (aprox. R$ 3.500)', required: true },
      { name: 'Comprovante de residência no Brasil', obs: 'Conta de luz, água ou bancária', required: true },
      { name: 'Fotos 3×4', obs: '4 fotos fundo branco, recentes', required: true },
      { name: 'Declaração de antecedentes pessoais', obs: 'Formulário fornecido por nós', required: true },
    ],
  },
  {
    id: 'cidadania',
    label: 'Cidadania Paraguaia',
    docs: [
      { name: 'Residência permanente paraguaia', obs: 'Já concedida e ativa há pelo menos 3 anos', required: true },
      { name: 'Cédula de identidade paraguaia', obs: 'Documento emitido pelo DGEEC', required: true },
      { name: 'Comprovante de domicílio no Paraguai', obs: 'Conta de serviço ou contrato de aluguel', required: true },
      { name: 'Certidão negativa de antecedentes paraguaia', obs: 'Emitida pelo Ministerio del Interior', required: true },
      { name: 'Declaração de domicílio', obs: 'Com firma reconhecida em cartório paraguaio', required: true },
      { name: 'Fotos 3×4', obs: '4 fotos recentes, fundo branco', required: true },
    ],
  },
  {
    id: 'menor',
    label: 'Menor de Idade',
    docs: [
      { name: 'Certidão de nascimento do menor', obs: 'Com tradução juramentada', required: true },
      { name: 'Passaporte do menor', obs: 'Se disponível', required: false },
      { name: 'Passaportes dos pais', obs: 'Ambos os responsáveis legais', required: true },
      { name: 'Antecedentes dos pais', obs: 'Federal e estadual de ambos', required: true },
      { name: 'Termo de autorização', obs: 'Assinado por ambos os pais com reconhecimento de firma', required: true },
    ],
  },
];

export default function Documents() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [active, setActive] = useState('residencia');

  const current = categories.find((c) => c.id === active)!;

  return (
    <section id="documents" ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d1628] via-[#0a0e1a] to-[#0d1628]" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="tag mb-4 inline-block">Documentação</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Documentos <span className="gradient-text">necessários</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Veja a lista completa de documentos exigidos para cada tipo de processo. Auxiliamos na obtenção e tradução de todos.
          </p>
          <div className="section-divider mx-auto mt-6" />
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-3 justify-center mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                active === cat.id
                  ? 'bg-gradient-to-r from-yellow-500 to-yellow-400 text-[#0a0e1a] shadow-lg shadow-yellow-400/30'
                  : 'glass text-gray-300 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Document list */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass rounded-3xl p-6 md:p-8"
        >
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-yellow-400/10">
            <FileText className="text-yellow-400" size={24} />
            <div>
              <h3 className="text-white font-bold text-lg">{current.label}</h3>
              <p className="text-gray-400 text-sm">{current.docs.length} documentos — <span className="text-yellow-400">{current.docs.filter(d => d.required).length} obrigatórios</span></p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {current.docs.map((doc, i) => (
              <motion.div
                key={doc.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 glass-light rounded-xl p-4"
              >
                <CheckCircle2
                  size={18}
                  className={`shrink-0 mt-0.5 ${doc.required ? 'text-yellow-400' : 'text-gray-500'}`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-white font-medium text-sm">{doc.name}</span>
                    {!doc.required && (
                      <span className="text-xs text-gray-500 bg-gray-500/10 px-2 py-0.5 rounded-full">Opcional</span>
                    )}
                  </div>
                  {doc.obs && (
                    <p className="text-gray-400 text-xs mt-1 flex items-start gap-1">
                      <Info size={11} className="shrink-0 mt-0.5 text-gray-500" />
                      {doc.obs}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-yellow-400/10 flex flex-wrap gap-4 items-center justify-between">
            <p className="text-gray-400 text-sm">
              Tem dúvida sobre algum documento? Fale conosco — auxiliamos em cada etapa.
            </p>
            <a href="#contact" className="btn-primary text-sm shine">
              Tirar dúvidas
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
