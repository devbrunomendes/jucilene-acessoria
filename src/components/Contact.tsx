'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState, FormEvent } from 'react';
import { Send, CheckCircle, Mail, Phone, MapPin } from 'lucide-react';

const services = [
  'Residência Permanente',
  'Cidadania Paraguaia',
  'Pacote Família',
  'Abertura de Empresa',
  'Consulta Geral',
];

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission (serverless — replace with Formspree/Resend/etc.)
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
  };

  return (
    <section id="contact" ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-[#0d1628] to-[#0a0e1a]" />
      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-yellow-400/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="tag mb-4 inline-block">Contato</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
            Vamos começar sua <span className="gradient-text">jornada</span>?
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Preencha o formulário abaixo e receba um retorno em até 24 horas. Consulta inicial gratuita.
          </p>
          <div className="section-divider mx-auto mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Info sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="glass rounded-2xl p-6">
              <h3 className="text-white font-bold text-lg mb-4">Entre em contato</h3>
              {[
                { icon: Phone, label: 'WhatsApp', value: '+55 (00) 00000-0000' },
                { icon: Mail, label: 'E-mail', value: 'contato@jucilene.com' },
                { icon: MapPin, label: 'Localização', value: 'Assunção, Paraguay' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-yellow-400" />
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs">{label}</div>
                    <div className="text-white text-sm font-medium">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass rounded-2xl p-6">
              <h3 className="text-white font-bold text-base mb-3">Horário de atendimento</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-300">
                  <span>Seg — Sex</span>
                  <span className="text-yellow-400 font-semibold">8h — 18h</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Sábado</span>
                  <span className="text-yellow-400 font-semibold">9h — 13h</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Domingo</span>
                  <span className="text-gray-500">Fechado</span>
                </div>
              </div>
              <p className="text-gray-500 text-xs mt-3">Horário de Brasília (UTC-3)</p>
            </div>

            <div className="glass rounded-2xl p-5 border border-yellow-400/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400 text-sm font-semibold">Online agora</span>
              </div>
              <p className="text-gray-300 text-sm">Resposta média em menos de 2 horas.</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="glass rounded-3xl p-6 md:p-8">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 bg-green-400/10 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle size={32} className="text-green-400" />
                  </div>
                  <h3 className="text-white font-bold text-2xl mb-2">Mensagem enviada!</h3>
                  <p className="text-gray-400 max-w-sm">
                    Recebemos seu contato, <strong className="text-white">{form.name}</strong>! Retornaremos em até 24 horas.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', service: '', message: '' }); }}
                    className="btn-outline mt-6 text-sm"
                  >
                    Enviar outra mensagem
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-400 text-xs font-medium block mb-1.5">Nome completo *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Seu nome"
                        className="w-full glass-light rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 outline-none focus:border-yellow-400/50 border border-transparent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 text-xs font-medium block mb-1.5">E-mail *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="seu@email.com"
                        className="w-full glass-light rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 outline-none focus:border-yellow-400/50 border border-transparent transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-400 text-xs font-medium block mb-1.5">WhatsApp / Telefone</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+55 (00) 00000-0000"
                        className="w-full glass-light rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 outline-none focus:border-yellow-400/50 border border-transparent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 text-xs font-medium block mb-1.5">Serviço de interesse</label>
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full glass-light rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-yellow-400/50 border border-transparent transition-colors bg-transparent"
                      >
                        <option value="" className="bg-[#0d1628]">Selecione...</option>
                        {services.map((s) => (
                          <option key={s} value={s} className="bg-[#0d1628]">{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-gray-400 text-xs font-medium block mb-1.5">Mensagem *</label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Conte um pouco sobre sua situação e o que deseja alcançar..."
                      className="w-full glass-light rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 outline-none focus:border-yellow-400/50 border border-transparent transition-colors resize-none"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <p className="text-gray-500 text-xs">* Campos obrigatórios. Dados 100% protegidos.</p>
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary shine"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-[#0a0e1a]/30 border-t-[#0a0e1a] rounded-full animate-spin" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Enviar mensagem
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
