'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Maria S.',
    city: 'São Paulo, SP',
    initials: 'MS',
    service: 'Residência Permanente',
    rating: 5,
    text: 'Fiz minha residência paraguaia em menos de 20 dias! A Jucilene me orientou em cada passo, me disse exatamente quais documentos precisaria e acompanhou tudo de perto. Processo sem nenhuma surpresa ou custo extra. Super recomendo!',
    date: 'Março 2024',
    color: 'from-blue-500 to-blue-700',
  },
  {
    name: 'Carlos M.',
    city: 'Curitiba, PR',
    initials: 'CM',
    service: 'Residência + Cidadania',
    rating: 5,
    text: 'Consegui minha cidadania paraguaia! Processo completo em 3 meses. Agora tenho passaporte paraguaio e posso circular pela América do Sul com muito mais liberdade. O investimento valeu cada centavo. Atendimento de excelência!',
    date: 'Janeiro 2024',
    color: 'from-green-500 to-green-700',
  },
  {
    name: 'Ana L.',
    city: 'Florianópolis, SC',
    initials: 'AL',
    service: 'Pacote Família',
    rating: 5,
    text: 'Fiz o processo para minha família toda — eu, meu marido e meus dois filhos. A Jucilene cuidou de tudo, inclusive os documentos especiais para menores. Foi incrivelmente organizado e sem estresse. Toda a família agora tem residência!',
    date: 'Fevereiro 2024',
    color: 'from-purple-500 to-purple-700',
  },
  {
    name: 'Roberto F.',
    city: 'Brasília, DF',
    initials: 'RF',
    service: 'Residência Permanente',
    rating: 5,
    text: 'Tentei fazer sozinho antes e me perdi na burocracia. Com a Jucilene foi completamente diferente — ela tinha solução para cada problema, conhece todos os trâmites e entregou tudo dentro do prazo prometido. Profissional de altíssimo nível.',
    date: 'Dezembro 2023',
    color: 'from-orange-500 to-red-600',
  },
  {
    name: 'Fernanda K.',
    city: 'Porto Alegre, RS',
    initials: 'FK',
    service: 'Cidadania Paraguaia',
    rating: 5,
    text: 'Já tinha residência e queria cidadania. A Jucilene me explicou todo o caminho claramente, sem enrolação. O processo foi tranquilo do começo ao fim. Hoje tenho dupla cidadania e abri minha empresa no Paraguai. Melhor decisão da minha vida!',
    date: 'Novembro 2023',
    color: 'from-yellow-500 to-yellow-700',
  },
  {
    name: 'João P.',
    city: 'Belo Horizonte, MG',
    initials: 'JP',
    service: 'Residência Permanente',
    rating: 5,
    text: 'Fui indicado por um amigo e não me arrependo. Atendimento rápido, claro e honesto. A Jucilene me alertou sobre todos os documentos com antecedência, o que evitou atrasos. Processo concluído em 18 dias. Nota 10!',
    date: 'Outubro 2023',
    color: 'from-teal-500 to-cyan-700',
  },
];

export default function Testimonials() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [auto]);

  const prev = () => {
    setAuto(false);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setAuto(false);
    setCurrent((c) => (c + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-[#0d1628] to-[#0a0e1a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(201,162,39,0.04)_0%,transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="tag mb-4 inline-block">Depoimentos</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
            O que dizem nossos <span className="gradient-text">clientes</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Experiências reais de pessoas que realizaram seus processos com a nossa assessoria.
          </p>
          <div className="section-divider mx-auto mt-6" />
        </motion.div>

        {/* Featured testimonial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto mb-12"
        >
          <div className="glass rounded-3xl p-8 md:p-10 relative overflow-hidden">
            <Quote size={80} className="absolute top-4 right-6 text-yellow-400/5" />

            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>

            <motion.p
              key={current}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-gray-200 text-lg leading-relaxed mb-6 italic"
            >
              &ldquo;{testimonials[current].text}&rdquo;
            </motion.p>

            <motion.div
              key={`author-${current}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex items-center gap-4"
            >
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[current].color} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                {testimonials[current].initials}
              </div>
              <div>
                <div className="text-white font-bold">{testimonials[current].name}</div>
                <div className="text-gray-400 text-sm">{testimonials[current].city}</div>
              </div>
              <div className="ml-auto text-right">
                <div className="tag">{testimonials[current].service}</div>
                <div className="text-gray-500 text-xs mt-1">{testimonials[current].date}</div>
              </div>
            </motion.div>

            {/* Controls */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setAuto(false); setCurrent(i); }}
                    className={`rounded-full transition-all duration-300 ${
                      i === current ? 'w-6 h-2 bg-yellow-400' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={prev} className="glass-light w-10 h-10 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition">
                  <ChevronLeft size={18} />
                </button>
                <button onClick={next} className="glass-light w-10 h-10 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Mini cards grid */}
        <div className="grid md:grid-cols-3 gap-4">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
              onClick={() => { setAuto(false); setCurrent(i); }}
              className={`glass-light rounded-2xl p-4 cursor-pointer card-hover transition-all duration-300 ${current === i ? 'border border-yellow-400/40' : ''}`}
            >
              <div className="flex items-center gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={12} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 text-xs leading-relaxed line-clamp-3 mb-3">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-xs`}>
                  {t.initials}
                </div>
                <span className="text-gray-400 text-xs">{t.name} — {t.city}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
