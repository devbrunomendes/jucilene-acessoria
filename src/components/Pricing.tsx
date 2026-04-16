'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check, Star, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Residência Simples',
    flag: '🏠',
    price: 'R$ 1.800',
    period: 'por pessoa',
    desc: 'Para quem quer residência permanente paraguaia com assessoria completa.',
    highlight: false,
    features: [
      'Análise de documentos',
      'Orientação de tradução juramentada',
      'Protocolo no consulado',
      'Acompanhamento do processo',
      'Cédula de identidade paraguaia',
      'Suporte via WhatsApp',
      'Prazo estimado: 15–30 dias',
    ],
    excluded: ['Cidadania paraguaia', 'Abertura de empresa'],
    cta: 'Começar processo',
  },
  {
    name: 'Residência + Cidadania',
    flag: '🇵🇾',
    price: 'R$ 4.200',
    period: 'por pessoa',
    desc: 'Pacote completo para quem deseja cidadania paraguaia e todos os seus benefícios.',
    highlight: true,
    features: [
      'Tudo do plano Residência',
      'Processo completo de cidadania',
      'Passaporte paraguaio',
      'Assessoria jurídica especializada',
      'Suporte presencial em Assunção',
      'Acompanhamento prioritário',
      'Prazo estimado: 45–90 dias',
    ],
    excluded: [],
    cta: 'Pacote mais procurado',
  },
  {
    name: 'Família',
    flag: '👨‍👩‍👧‍👦',
    price: 'R$ 5.500',
    period: 'até 4 pessoas',
    desc: 'Residência para toda a família com desconto especial por volume.',
    highlight: false,
    features: [
      'Residência para até 4 membros',
      'Documentação de menores',
      'Processo unificado',
      'Desconto em processo de cidadania',
      'Suporte via WhatsApp e e-mail',
      'Reunião de orientação exclusiva',
      'Prazo estimado: 20–40 dias',
    ],
    excluded: ['Cidadania não inclusa'],
    cta: 'Proteger minha família',
  },
];

const extras = [
  { service: 'Tradução juramentada (por documento)', value: 'R$ 120–250' },
  { service: 'Abertura de empresa (PJ) no Paraguai', value: 'R$ 2.800' },
  { service: 'Conta bancária paraguaia', value: 'R$ 350' },
  { service: 'Procuração/representação jurídica', value: 'R$ 600' },
  { service: 'Urgência (prazo reduzido)', value: '+30% no pacote' },
];

export default function Pricing() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="pricing" ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d1628] to-[#0a0e1a]" />
      <div className="absolute right-1/4 top-1/4 w-80 h-80 rounded-full bg-yellow-400/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="tag mb-4 inline-block">Investimento</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Valores <span className="gradient-text">transparentes</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Sem taxas ocultas. Você sabe exatamente quanto vai investir antes de começar.
          </p>
          <div className="section-divider mx-auto mt-6" />
        </motion.div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative rounded-3xl p-7 flex flex-col card-hover ${
                plan.highlight
                  ? 'bg-gradient-to-b from-[#1a2d50] to-[#0f1e38] border border-yellow-400/40 shadow-2xl shadow-yellow-400/10'
                  : 'glass'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-500 to-yellow-400 text-[#0a0e1a] px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 whitespace-nowrap">
                  <Star size={12} className="fill-current" /> Mais popular
                </div>
              )}

              <div className="text-3xl mb-3">{plan.flag}</div>
              <h3 className="text-white font-bold text-lg mb-1">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-4">{plan.desc}</p>

              <div className="mb-5">
                <div className="text-3xl font-extrabold text-white">
                  {plan.price}
                </div>
                <div className="text-gray-400 text-sm">{plan.period}</div>
              </div>

              <ul className="space-y-2.5 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check size={15} className="text-yellow-400 mt-0.5 shrink-0" />
                    <span className="text-gray-200">{f}</span>
                  </li>
                ))}
                {plan.excluded.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-500 line-through">
                    <span className="mt-0.5 shrink-0 w-[15px] text-center">×</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={plan.highlight ? 'btn-primary justify-center shine' : 'btn-outline justify-center'}
              >
                {plan.highlight ? <Zap size={16} /> : null}
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Extras */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="glass rounded-3xl p-6 md:p-8"
        >
          <h3 className="text-white font-bold text-lg mb-5 flex items-center gap-2">
            <span className="text-yellow-400">+</span> Serviços adicionais
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {extras.map((e) => (
              <div key={e.service} className="glass-light rounded-xl p-4 flex items-center justify-between gap-3">
                <span className="text-gray-300 text-sm">{e.service}</span>
                <span className="text-yellow-400 font-bold text-sm whitespace-nowrap">{e.value}</span>
              </div>
            ))}
          </div>
          <p className="text-gray-500 text-xs mt-5">
            * Taxas governamentais paraguaias não estão inclusas nos pacotes. Valores sujeitos a alteração. Consulte-nos para orçamento personalizado.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
