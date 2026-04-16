'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Shield, Star, Users, CheckCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  delay: Math.random() * 8,
  duration: 8 + Math.random() * 8,
  size: 2 + Math.random() * 4,
}));

const stats = [
  { value: '2.400+', label: 'Processos concluídos' },
  { value: '98%', label: 'Taxa de aprovação' },
  { value: '8 anos', label: 'De experiência' },
  { value: '15 dias', label: 'Prazo médio' },
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden hero-grid">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e1a] via-[#0d1628] to-[#0a0e1a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(26,58,110,0.4)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(201,162,39,0.08)_0%,transparent_50%)]" />

      {/* Floating particles */}
      {mounted && particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-yellow-400/20"
          style={{
            left: `${p.x}%`,
            bottom: 0,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -window.innerHeight - 100],
            x: [0, (Math.random() - 0.5) * 200],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}

      {/* Decorative orbs */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-blue-600/10 blur-3xl animate-float" style={{ animationDelay: '0s' }} />
      <div className="absolute bottom-1/3 left-1/5 w-96 h-96 rounded-full bg-yellow-400/5 blur-3xl animate-float" style={{ animationDelay: '3s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <span className="tag">Assessoria de Imigração no Paraguai</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-6xl font-extrabold leading-tight text-white mb-6"
            >
              Sua nova vida no{' '}
              <span className="gradient-text">Paraguai</span>{' '}
              começa aqui
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl"
            >
              Somos especialistas em processos de residência e cidadania paraguaia. Simplificamos cada etapa para que você conquiste sua documentação com segurança, agilidade e tranquilidade.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <a href="#contact" className="btn-primary shine">
                Iniciar meu processo
                <ArrowRight size={18} />
              </a>
              <a href="#process" className="btn-outline">
                Como funciona
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              {[
                { icon: Shield, text: 'Processo 100% seguro' },
                { icon: Star, text: 'Avaliação 5 estrelas' },
                { icon: Users, text: '+2.400 clientes' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-gray-400">
                  <Icon size={14} className="text-yellow-400" />
                  <span>{text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — animated card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main card */}
            <div className="relative glass rounded-3xl p-8 animate-pulse-glow">
              {/* Flag bar */}
              <div className="flex rounded-lg overflow-hidden mb-6 h-2">
                <div className="flex-1 bg-red-600" />
                <div className="flex-1 bg-white" />
                <div className="flex-1 bg-blue-700" />
              </div>

              <div className="text-center mb-6">
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-4xl mb-3 shadow-lg shadow-yellow-400/30">
                  🇵🇾
                </div>
                <h3 className="text-white font-bold text-xl">República do Paraguai</h3>
                <p className="text-gray-400 text-sm mt-1">Residência &amp; Cidadania</p>
              </div>

              <div className="space-y-3 mb-6">
                {[
                  'Processo 100% legalizado',
                  'Acompanhamento personalizado',
                  'Documentos em até 15 dias',
                  'Assessoria em português',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 glass-light rounded-lg p-3">
                    <CheckCircle size={16} className="text-yellow-400 shrink-0" />
                    <span className="text-gray-200 text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <a href="#contact" className="btn-primary w-full justify-center shine">
                Consulta gratuita
                <ArrowRight size={16} />
              </a>
            </div>

            {/* Floating mini cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -left-6 glass-light rounded-2xl px-4 py-3 shadow-xl"
            >
              <div className="text-xs text-gray-400 mb-1">Processo aprovado</div>
              <div className="text-white font-semibold text-sm flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Maria S. — SP
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-4 -right-4 glass-light rounded-2xl px-4 py-3 shadow-xl"
            >
              <div className="flex items-center gap-1 mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={10} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <div className="text-white font-semibold text-sm">Excelente atendimento!</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              className="glass rounded-2xl p-5 text-center card-hover"
            >
              <div className="text-2xl md:text-3xl font-extrabold gradient-text mb-1">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-yellow-400/50 to-transparent" />
      </motion.div>
    </section>
  );
}
