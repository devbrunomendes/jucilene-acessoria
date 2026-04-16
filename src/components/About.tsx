'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, Heart, Globe, Users } from 'lucide-react';

const differentials = [
  {
    icon: Award,
    title: 'Experiência Comprovada',
    desc: 'Mais de 8 anos atuando exclusivamente com imigração paraguaia, com profundo conhecimento da legislação local.',
  },
  {
    icon: Heart,
    title: 'Atendimento Humanizado',
    desc: 'Cada cliente recebe atenção individualizada. Sabemos que mudar de país é uma decisão de vida, e estamos ao seu lado.',
  },
  {
    icon: Globe,
    title: 'Suporte em Português',
    desc: 'Todo atendimento em português, sem barreiras linguísticas. Você entende cada passo do processo.',
  },
  {
    icon: Users,
    title: 'Rede de Especialistas',
    desc: 'Parceria com advogados, cartórios e órgãos governamentais paraguaios para agilizar seu processo.',
  },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-[#0d1628] to-[#0a0e1a]" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-800/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              <span className="tag">Quem somos</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight"
            >
              Sua parceira de confiança para o{' '}
              <span className="gradient-text">Paraguai</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-300 text-lg leading-relaxed mb-6"
            >
              Sou <strong className="text-white">Jucilene</strong>, assessora de imigração com mais de 8 anos de experiência exclusiva no Paraguai. Comecei minha trajetória após vivenciar pessoalmente os desafios de morar no país, o que me deu uma perspectiva única para ajudar brasileiros a conquistar sua residência e cidadania paraguaia.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-400 leading-relaxed mb-8"
            >
              Meu diferencial está no acompanhamento próximo e transparente. Você sabe exatamente em qual etapa está seu processo, quais documentos faltam e quanto tempo falta para a aprovação. Sem surpresas, sem burocracia desnecessária.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <a href="#contact" className="btn-primary shine">
                Falar com a Jucilene
              </a>
            </motion.div>
          </div>

          {/* Right — differentials */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {differentials.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="glass rounded-2xl p-6 card-hover"
              >
                <div className="w-11 h-11 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center mb-4">
                  <item.icon size={20} className="text-yellow-400" />
                </div>
                <h3 className="text-white font-bold text-base mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
