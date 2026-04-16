'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const categories = [
  {
    id: 'processo',
    label: 'Processo Geral',
    items: [
      {
        q: 'Quanto tempo leva para obter a residência paraguaia?',
        a: 'O prazo médio é de 15 a 30 dias para residência permanente, a contar da entrega completa da documentação. Processos urgentes podem ser concluídos em até 10 dias com taxa adicional de urgência.',
      },
      {
        q: 'Preciso ir pessoalmente ao Paraguai?',
        a: 'Para a residência permanente, é necessária uma visita ao Paraguai para assinar documentos e coletar biometria. A visita costuma durar 1 a 3 dias. Nos orientamos sobre todos os detalhes logísticos com antecedência.',
      },
      {
        q: 'Posso fazer o processo estando no Brasil?',
        a: 'Sim! A maior parte da documentação pode ser preparada no Brasil. Orientamos você na obtenção e tradução de todos os documentos remotamente, com visita ao Paraguai apenas quando necessário.',
      },
      {
        q: 'O processo é 100% legal e seguro?',
        a: 'Absolutamente. Todos os nossos processos são conduzidos por vias legais, por meio dos órgãos competentes paraguaios (Ministerio del Interior, DGEEC, etc.). Você recebe documentação oficial e válida.',
      },
      {
        q: 'E se meu processo for negado?',
        a: 'Em mais de 8 anos de atuação, nossa taxa de aprovação é de 98%. Em casos raros de exigências adicionais, acompanhamos todo o processo de recurso sem custo adicional.',
      },
    ],
  },
  {
    id: 'paraguai',
    label: 'FAQ do Paraguai',
    items: [
      {
        q: 'Quais são os benefícios da residência paraguaia?',
        a: 'A residência paraguaia permite morar e trabalhar legalmente no país, abrir empresa com facilidade, acessar o sistema bancário paraguaio, benefícios tributários (imposto de renda apenas sobre rendas locais) e é o primeiro passo para a cidadania.',
      },
      {
        q: 'Quais são os benefícios da cidadania paraguaia?',
        a: 'Com a cidadania você obtém passaporte paraguaio (acesso a mais de 130 países sem visto), voto nas eleições locais, direitos plenos como cidadão, acesso ao Mercosul como nacional, e pode transmitir a cidadania aos filhos.',
      },
      {
        q: 'Como o Paraguai se compara a outros países da América do Sul?',
        a: 'O Paraguai tem um dos processos de residência mais ágeis e acessíveis da América Latina. Diferente de países como Argentina ou Uruguai, o processo é mais rápido, menos burocrático e mais econômico. Além disso, oferece vantagens fiscais únicas na região.',
      },
      {
        q: 'Preciso de renda mínima para obter residência?',
        a: 'Sim, é necessário comprovar renda equivalente a aproximadamente 5 salários mínimos paraguaios (cerca de R$ 3.500/mês). Rendas de aposentadoria, pensão, aluguel ou atividade empresarial são aceitas.',
      },
      {
        q: 'Posso manter minha cidadania brasileira?',
        a: 'Sim! O Brasil não exige renúncia da cidadania brasileira ao adquirir outra cidadania. Com a residência paraguaia, você continua sendo cidadão brasileiro normalmente. Com a cidadania paraguaia, terá dupla cidadania.',
      },
      {
        q: 'Quais são os impostos no Paraguai?',
        a: 'O Paraguai adota tributação territorial — você paga imposto apenas sobre rendas geradas dentro do país. Rendas do exterior (como aluguéis no Brasil, dividendos ou trabalho remoto) são isentas de imposto paraguaio. O IRPF é de apenas 10%.',
      },
    ],
  },
];

function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="accordion-item py-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 text-left group"
      >
        <span className={`font-medium transition-colors duration-200 ${open ? 'text-yellow-400' : 'text-white group-hover:text-yellow-300'}`}>
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 w-7 h-7 rounded-full bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center"
        >
          <ChevronDown size={16} className="text-yellow-400" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="text-gray-400 leading-relaxed pt-3 pr-8 text-sm">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });
  const [active, setActive] = useState('processo');

  const current = categories.find((c) => c.id === active)!;

  return (
    <section id="faq" ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d1628] to-[#0a0e1a]" />
      <div className="absolute left-1/4 bottom-1/4 w-80 h-80 rounded-full bg-blue-900/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="tag mb-4 inline-block">Dúvidas frequentes</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
            Perguntas <span className="gradient-text">frequentes</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Respondemos as dúvidas mais comuns sobre imigração paraguaia.
          </p>
          <div className="section-divider mx-auto mt-6" />
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex gap-3 justify-center mb-10 flex-wrap"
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

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* FAQ list */}
          <motion.div
            key={active}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-2 glass rounded-3xl px-6 md:px-8 py-6"
          >
            {current.items.map((item) => (
              <AccordionItem key={item.q} q={item.q} a={item.a} />
            ))}
          </motion.div>

          {/* CTA sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass rounded-3xl p-6 sticky top-24"
          >
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-white font-bold text-lg mb-2">Não achou sua resposta?</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Fale diretamente com a Jucilene. Atendemos via WhatsApp, e-mail ou videochamada.
            </p>
            <a href="#contact" className="btn-primary w-full justify-center shine mb-3 text-sm">
              Enviar mensagem
            </a>
            <a
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full justify-center text-sm"
            >
              <span>WhatsApp</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
