'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FileText, Search, Upload, CheckSquare, Stamp, PartyPopper } from 'lucide-react';

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'Consulta Gratuita',
    desc: 'Analisamos seu perfil, documentação disponível e definimos a melhor rota para seu processo de residência ou cidadania.',
    duration: '1 dia',
    color: 'from-blue-500 to-blue-700',
  },
  {
    icon: FileText,
    step: '02',
    title: 'Coleta de Documentos',
    desc: 'Fornecemos uma lista personalizada de documentos necessários. Auxiliamos na obtenção e tradução juramentada de cada um.',
    duration: '5–10 dias',
    color: 'from-yellow-500 to-yellow-700',
  },
  {
    icon: Upload,
    step: '03',
    title: 'Protocolo no Consulado',
    desc: 'Realizamos o protocolo de todos os documentos junto ao Consulado ou órgãos competentes paraguaios.',
    duration: '2–3 dias',
    color: 'from-purple-500 to-purple-700',
  },
  {
    icon: CheckSquare,
    step: '04',
    title: 'Análise e Acompanhamento',
    desc: 'Monitoramos o andamento do processo em tempo real, respondendo a eventuais exigências e atualizando você constantemente.',
    duration: '10–30 dias',
    color: 'from-green-500 to-green-700',
  },
  {
    icon: Stamp,
    step: '05',
    title: 'Aprovação da Residência',
    desc: 'Com a aprovação, emitimos sua cédula de identidade paraguaia (Cédula de Identidad) e certificado de residência.',
    duration: '2–5 dias',
    color: 'from-red-500 to-red-700',
  },
  {
    icon: PartyPopper,
    step: '06',
    title: 'Bem-vindo ao Paraguai!',
    desc: 'Você já tem sua residência legal. Orientamos sobre próximos passos para cidadania e vida prática no país.',
    duration: 'Concluído!',
    color: 'from-yellow-400 to-orange-500',
  },
];

export default function Process() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="process" ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] to-[#0d1628]" />
      <div className="absolute left-0 top-1/3 w-72 h-72 rounded-full bg-yellow-400/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="tag mb-4 inline-block">Como funciona</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Processo <span className="gradient-text">transparente</span> do<br />início ao fim
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Cada etapa é cuidadosamente planejada para garantir sua aprovação no menor tempo possível.
          </p>
          <div className="section-divider mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 card-hover relative overflow-hidden group"
            >
              {/* Step number bg */}
              <div className="absolute top-4 right-4 text-6xl font-black text-white/5 select-none group-hover:text-white/8 transition">
                {step.step}
              </div>

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 shadow-lg`}>
                <step.icon size={22} className="text-white" />
              </div>

              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white font-bold text-base">{step.title}</h3>
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-yellow-400/10 text-yellow-400 border border-yellow-400/20 shrink-0 ml-2">
                  {step.duration}
                </span>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>

              {/* Arrow line at bottom */}
              <div className="mt-4 flex items-center gap-2">
                <div className="h-px flex-1 bg-gradient-to-r from-yellow-400/30 to-transparent" />
                <div className="text-yellow-400/50 text-xs font-mono">{step.step}/06</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline total */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 glass rounded-2xl p-6 text-center"
        >
          <p className="text-gray-400 mb-2 text-sm">Prazo total estimado</p>
          <p className="text-3xl font-extrabold gradient-text">15 a 45 dias</p>
          <p className="text-gray-400 text-sm mt-2">
            dependendo do tipo de processo e disponibilidade dos documentos
          </p>
        </motion.div>
      </div>
    </section>
  );
}
