import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { MessageCircle, Mail, Phone, MapPin, Instagram, Linkedin } from 'lucide-react';

const Contato = () => {
  const channels = [
    {
      icon: MessageCircle,
      eyebrow: 'WhatsApp',
      title: 'Conversa direta com o time',
      description: 'Resposta em horário comercial. Ideal pra dúvida rápida ou proposta.',
      action: 'Abrir WhatsApp',
      link: 'https://wa.me/5541992361868?text=Oi%20Fluxrow%2C%20vim%20do%20site',
    },
    {
      icon: Mail,
      eyebrow: 'E-mail',
      title: 'Para propostas e parcerias',
      description: 'Conta o contexto e a gente te responde com um plano.',
      action: 'Enviar e-mail',
      link: 'mailto:contato@fluxrow.com',
    },
  ];

  const socials = [
    { name: 'Instagram', icon: Instagram, link: 'https://www.instagram.com/flux.row/' },
    { name: 'LinkedIn', icon: Linkedin, link: 'https://linkedin.com/company/fluxrow' },
  ];

  return (
    <div className="min-h-screen text-[#1A1A1A]" style={{ backgroundColor: '#F5F3EE' }}>
      <SEO
        title="Contato — Fluxrow"
        description="Fale com a Fluxrow. WhatsApp ou e-mail. Atendemos projetos de sistemas com IA, automação e SaaS sob medida."
        path="/contato"
      />
      <Header />

      <main className="pt-32 pb-20">
        <section className="max-w-5xl mx-auto px-6 mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-[#1A1A1A]/55 font-mono mb-6">
            Contato
          </p>
          <h1 className="font-serif text-[2.5rem] sm:text-5xl md:text-6xl leading-[1.05] mb-6 max-w-3xl break-words">
            Conta o que você precisa. A gente responde rápido.
          </h1>
          <p className="text-base sm:text-lg text-[#1A1A1A]/55 max-w-2xl leading-relaxed">
            Pra dúvida sobre produto, escopo de projeto ou parceria — escolha o canal
            mais confortável pra você.
          </p>
        </section>

        <section className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-4 mb-16">
          {channels.map((c) => (
            <a
              key={c.eyebrow}
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border border-[#1A1A1A]/12 hover:border-white/30 transition-colors p-6 sm:p-8 rounded-sm bg-white/[0.02] hover:bg-[#1A1A1A]/[0.04]"
            >
              <div className="flex items-start gap-4 mb-5">
                <c.icon className="w-5 h-5 text-[#1A1A1A]/55 mt-1 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#1A1A1A]/55 font-mono mb-2">
                    {c.eyebrow}
                  </p>
                  <h2 className="font-serif text-xl sm:text-2xl leading-tight break-words">{c.title}</h2>
                </div>
              </div>
              <p className="text-[#1A1A1A]/55 text-sm leading-relaxed mb-6">
                {c.description}
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-mono text-[#1A1A1A] group-hover:gap-3 transition-all">
                {c.action} →
              </span>
            </a>
          ))}
        </section>

        <section className="max-w-5xl mx-auto px-6 pt-12 border-t border-[#1A1A1A]/12">
          <div className="grid sm:grid-cols-3 gap-6 text-sm text-[#1A1A1A]/55">
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#1A1A1A]/55" />
              <span>(41) 99236-1868</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#1A1A1A]/55" />
              <span>contato@fluxrow.com</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#1A1A1A]/55" />
              <span>Curitiba · PR</span>
            </div>
          </div>

          <div className="flex items-center gap-5 mt-8">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1A1A1A]/55 hover:text-[#1A1A1A] transition-colors"
                aria-label={s.name}
              >
                <s.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contato;
