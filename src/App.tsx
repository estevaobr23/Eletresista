import React, { useState } from 'react';
import { 
  Zap, 
  X, 
  Check, 
  ShoppingCart, 
  Smartphone, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  Play,
  Instagram,
  MessageCircle,
  Layout,
  FileText,
  Video
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const AccordionItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10">
      <button 
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-semibold pr-8">{question}</span>
        {isOpen ? <ChevronUp className="text-electric-yellow shrink-0" /> : <ChevronDown className="text-electric-yellow shrink-0" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-400 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg selection:bg-electric-yellow selection:text-black">
      
      {/* BLOCO 1 — HERO */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-yellow/10 text-electric-yellow font-bold text-sm mb-6 border border-electric-yellow/20 uppercase tracking-wider">
                <Zap size={16} fill="currentColor" />
                Pack do Eletricista Profissional
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-black leading-tight mb-6">
                Seu Trabalho é Bom. <br />
                <span className="text-electric-yellow">Agora Deixa Ele Aparecer.</span>
              </h1>
              <p className="text-xl text-gray-300 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Pack completo de artes prontas para eletricista divulgar no WhatsApp, Instagram e Facebook — sem precisar saber design, sem complicação.
              </p>
              <div className="flex flex-col items-center lg:items-start gap-4">
                <a 
                  href="#planos"
                  className="group relative inline-flex items-center justify-center px-10 py-5 bg-electric-yellow text-black font-black text-xl rounded-xl yellow-glow transition-all duration-300 transform hover:scale-105"
                >
                  Quero Meu Pack Agora
                </a>
                <p className="text-sm text-gray-500 font-medium">
                  Pagamento seguro via Pix ou Cartão • Acesso imediato • Garantia de 30 dias
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              {/* Mockup Placeholder */}
              <div className="relative w-full max-w-[400px] mx-auto">
                <div className="absolute -inset-4 bg-electric-yellow/20 blur-3xl rounded-full"></div>
                <div className="relative bg-zinc-900 rounded-[3rem] p-4 border-8 border-zinc-800 shadow-2xl aspect-[9/19]">
                  <div className="w-full h-full bg-black rounded-[2rem] overflow-hidden flex flex-col">
                    <div className="h-8 w-full flex justify-center items-center">
                      <div className="w-20 h-4 bg-zinc-800 rounded-full"></div>
                    </div>
                    <div className="flex-1 p-4 flex flex-col gap-4">
                      <div className="aspect-square bg-electric-yellow rounded-xl flex items-center justify-center text-black font-black text-2xl text-center p-4">
                        INSTALAÇÃO ELÉTRICA SEGURA ⚡
                      </div>
                      <div className="h-4 w-3/4 bg-zinc-800 rounded"></div>
                      <div className="h-4 w-1/2 bg-zinc-800 rounded"></div>
                      <div className="mt-auto grid grid-cols-2 gap-2">
                        <div className="aspect-square bg-zinc-800 rounded-lg"></div>
                        <div className="aspect-square bg-zinc-800 rounded-lg"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BLOCO 2 — IDENTIFICAÇÃO COM O PROBLEMA */}
      <section className="py-24 bg-zinc-900/50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-display font-black text-center mb-16">
              Você já passou por isso?
            </h2>
            <div className="space-y-6 mb-16">
              {[
                "Fica sem serviço em certos meses e não sabe como buscar clientes",
                "Sabe que precisa postar mas não sabe o que falar",
                "Já tentou fazer um post e ficou feio ou levou horas",
                "Depende só de indicação e isso é incerto",
                "Vê outros eletricistas aparecendo no Instagram e não sabe como chegar lá"
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-black/30 rounded-xl border border-white/5"
                >
                  <X className="text-red-500 shrink-0 mt-1" size={20} />
                  <span className="text-lg text-gray-300">{item}</span>
                </motion.div>
              ))}
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-electric-yellow p-8 rounded-2xl text-center shadow-xl"
            >
              <p className="text-2xl md:text-3xl font-display font-black text-black">
                "Você não precisa virar designer. Você precisa de artes prontas, feitas pra você — é só editar e postar."
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BLOCO 3 — APRESENTAÇÃO DO PRODUTO */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-black mb-4">
              Apresentando o Pack do Eletricista Profissional
            </h2>
            <p className="text-xl text-gray-400">
              Tudo que você precisa pra divulgar seu trabalho hoje mesmo — editável, pronto, no seu celular.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "10 Posts para o Feed", desc: "Antes/depois, promoções e serviços.", icon: <Layout /> },
              { title: "10 Stories Editáveis", desc: "Espaço para fotos reais do seu serviço.", icon: <Smartphone /> },
              { title: "Card de WhatsApp", desc: "Apresentação profissional para contatos.", icon: <MessageCircle /> },
              { title: "Flyer para Impressão", desc: "Pronto para imprimir ou mandar no zap.", icon: <FileText /> },
              { title: "Guia Rápido Canva", desc: "Aprenda a editar tudo em minutos.", icon: <Zap /> },
              { title: "Videoaula Exclusiva", desc: "Edição passo a passo sem segredos.", icon: <Video /> }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-zinc-900 rounded-2xl border border-white/5 hover:border-electric-yellow/30 transition-colors group"
              >
                <div className="w-12 h-12 bg-electric-yellow/10 text-electric-yellow rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {React.cloneElement(item.icon as React.ReactElement, { size: 24 })}
                </div>
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <Zap size={16} className="text-electric-yellow" fill="currentColor" />
                  {item.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCO 4 — PARA QUEM É ESSE PACK */}
      <section className="py-24 bg-zinc-900/50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-display font-black mb-8">
                Esse Pack foi feito pra você que...
              </h2>
              <div className="space-y-4">
                {[
                  "É eletricista autônomo e quer atrair mais clientes",
                  "Usa WhatsApp e Instagram mas não sabe o que postar",
                  "Não tem dinheiro pra pagar designer todo mês",
                  "Quer parecer mais profissional sem complicação",
                  "Quer movimentar as redes mesmo sem entender de tecnologia"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center shrink-0">
                      <Check size={14} strokeWidth={3} />
                    </div>
                    <span className="text-lg text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <div className="aspect-square bg-zinc-800 rounded-2xl flex items-center justify-center p-6 text-center">
                <p className="text-electric-yellow font-black text-lg uppercase">Mais Clientes</p>
              </div>
              <div className="aspect-square bg-electric-yellow rounded-2xl flex items-center justify-center p-6 text-center">
                <p className="text-black font-black text-lg uppercase">Zero Estresse</p>
              </div>
              <div className="aspect-square bg-electric-yellow rounded-2xl flex items-center justify-center p-6 text-center">
                <p className="text-black font-black text-lg uppercase">Profissional</p>
              </div>
              <div className="aspect-square bg-zinc-800 rounded-2xl flex items-center justify-center p-6 text-center">
                <p className="text-electric-yellow font-black text-lg uppercase">Rápido</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCO 5 — DEMONSTRAÇÃO / PRÉVIA */}
      <section className="py-24">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-display font-black mb-16">Veja Como Ficam as Artes</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {/* Feed Posts */}
            <div className="aspect-square bg-zinc-800 rounded-xl border-2 border-electric-yellow/20 flex flex-col p-3">
              <div className="flex-1 bg-zinc-700 rounded-lg mb-2 flex items-center justify-center">
                <Zap className="text-electric-yellow opacity-50" size={32} />
              </div>
              <div className="h-2 w-full bg-zinc-700 rounded"></div>
            </div>
            <div className="aspect-square bg-zinc-800 rounded-xl border-2 border-electric-yellow/20 flex flex-col p-3">
              <div className="flex-1 bg-zinc-700 rounded-lg mb-2 flex items-center justify-center">
                <Zap className="text-electric-yellow opacity-50" size={32} />
              </div>
              <div className="h-2 w-full bg-zinc-700 rounded"></div>
            </div>
            <div className="aspect-square bg-zinc-800 rounded-xl border-2 border-electric-yellow/20 flex flex-col p-3">
              <div className="flex-1 bg-zinc-700 rounded-lg mb-2 flex items-center justify-center">
                <Zap className="text-electric-yellow opacity-50" size={32} />
              </div>
              <div className="h-2 w-full bg-zinc-700 rounded"></div>
            </div>
            {/* Stories */}
            <div className="aspect-[9/16] bg-zinc-800 rounded-xl border-2 border-electric-yellow/20 flex flex-col p-3 row-span-2">
              <div className="flex-1 bg-zinc-700 rounded-lg mb-2 flex items-center justify-center">
                <Zap className="text-electric-yellow opacity-50" size={32} />
              </div>
              <div className="h-2 w-full bg-zinc-700 rounded"></div>
            </div>
            <div className="aspect-[9/16] bg-zinc-800 rounded-xl border-2 border-electric-yellow/20 flex flex-col p-3 row-span-2">
              <div className="flex-1 bg-zinc-700 rounded-lg mb-2 flex items-center justify-center">
                <Zap className="text-electric-yellow opacity-50" size={32} />
              </div>
              <div className="h-2 w-full bg-zinc-700 rounded"></div>
            </div>
            {/* WhatsApp Card */}
            <div className="aspect-[4/3] bg-zinc-800 rounded-xl border-2 border-electric-yellow/20 flex flex-col p-3">
              <div className="flex-1 bg-zinc-700 rounded-lg mb-2 flex items-center justify-center">
                <Zap className="text-electric-yellow opacity-50" size={32} />
              </div>
              <div className="h-2 w-full bg-zinc-700 rounded"></div>
            </div>
          </div>
          <p className="text-xl text-gray-400 font-medium">
            Tudo editável. Você coloca sua foto, seu número e seu nome em menos de 5 minutos.
          </p>
        </div>
      </section>

      {/* BLOCO 6 — COMO FUNCIONA */}
      <section className="py-24 bg-zinc-900/50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-display font-black text-center mb-20">Como Recebo e Uso?</h2>
          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Timeline line for desktop */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-electric-yellow/20 z-0"></div>
            
            {[
              { step: 1, title: "Compre o pack", icon: <ShoppingCart />, desc: "Clique no botão, faça o pagamento rápido pelo cartão ou Pix." },
              { step: 2, title: "Acesse as artes", icon: <Smartphone />, desc: "Você recebe o link das artes no Canva direto no seu e-mail ou WhatsApp." },
              { step: 3, title: "Edite e poste", icon: <Check />, desc: "Coloque seu nome, número e foto. Pronto. É só postar." }
            ].map((item, i) => (
              <div key={i} className="relative z-10 text-center">
                <div className="w-24 h-24 bg-electric-yellow text-black rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-electric-yellow/20 border-8 border-dark-bg">
                  {React.cloneElement(item.icon as React.ReactElement, { size: 36, strokeWidth: 2.5 })}
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">Passo {item.step} — {item.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCO 7 — OS DOIS PLANOS */}
      <section id="planos" className="py-24">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-display font-black text-center mb-20">Escolha Seu Plano</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
            
            {/* PLANO BÁSICO */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-zinc-900 p-10 rounded-3xl border border-white/5 flex flex-col"
            >
              <h3 className="text-2xl font-bold mb-2">Eletricista no Mercado</h3>
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-gray-400 text-xl">R$</span>
                <span className="text-5xl font-black">27</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                {[
                  "10 Posts prontos para feed",
                  "10 Stories editáveis",
                  "1 Card de apresentação para WhatsApp",
                  "Guia rápido de edição no Canva"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <Check size={18} className="text-electric-yellow shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-5 rounded-xl border-2 border-electric-yellow text-electric-yellow font-black text-lg hover:bg-electric-yellow hover:text-black transition-all duration-300">
                Quero o Plano Básico por R$ 27
              </button>
            </motion.div>

            {/* PLANO COMPLETO */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-zinc-900 p-10 rounded-3xl border-2 border-electric-yellow flex flex-col relative"
            >
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-electric-yellow text-black px-6 py-2 rounded-full font-black text-sm uppercase tracking-widest shadow-lg">
                MAIS VENDIDO
              </div>
              <h3 className="text-2xl font-bold mb-2">Eletricista Profissional</h3>
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-gray-400 text-xl">R$</span>
                <span className="text-5xl font-black text-electric-yellow">47</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                {[
                  "Tudo do Plano Básico +",
                  "1 Flyer para imprimir ou mandar no zap",
                  "🎬 Videoaula exclusiva de edição",
                  "Suporte por WhatsApp para dúvidas",
                  "Atualizações futuras inclusas"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-100 font-medium">
                    <Zap size={18} className="text-electric-yellow shrink-0" fill="currentColor" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-5 rounded-xl bg-electric-yellow text-black font-black text-xl yellow-glow transition-all duration-300 transform hover:scale-105">
                Quero o Plano Completo por R$ 47
              </button>
            </motion.div>
          </div>
          <p className="text-center text-xl text-gray-400 font-medium italic">
            "Um único cliente novo já paga esse investimento mais de 10 vezes."
          </p>
        </div>
      </section>

      {/* BLOCO 8 — GARANTIA */}
      <section className="py-24 bg-zinc-900/50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-black p-12 rounded-[3rem] border border-white/5 flex flex-col md:flex-row items-center gap-12">
            <div className="shrink-0">
              <div className="w-48 h-48 rounded-full border-8 border-electric-yellow/20 flex items-center justify-center relative">
                <div className="absolute inset-0 border-4 border-electric-yellow rounded-full animate-pulse"></div>
                <div className="text-center">
                  <span className="block text-4xl font-black text-electric-yellow">30</span>
                  <span className="block text-sm font-bold uppercase tracking-widest">Dias de</span>
                  <span className="block text-sm font-bold uppercase tracking-widest">Garantia</span>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-display font-black mb-6">Risco Zero pra Você</h2>
              <p className="text-lg text-gray-400 leading-relaxed mb-6">
                Você tem 30 dias de garantia total. Se por qualquer motivo você não gostar, não conseguir usar ou simplesmente mudar de ideia — é só me chamar e eu devolvo 100% do seu dinheiro. Sem perguntas, sem burocracia.
              </p>
              <p className="text-2xl font-black text-electric-yellow italic">
                "Você não tem nada a perder. O risco é todo meu."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCO 9 — FAQ */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-4xl font-display font-black text-center mb-16">Perguntas Frequentes</h2>
          <div className="space-y-2">
            <AccordionItem 
              question="Preciso saber mexer no computador?" 
              answer="Não. Tudo é feito pelo celular mesmo, no aplicativo Canva que é gratuito. A videoaula mostra tudo passo a passo." 
            />
            <AccordionItem 
              question="O Canva é pago?" 
              answer="Não. O Canva tem uma versão gratuita e é exatamente nela que você vai editar as artes. Não precisa pagar nada a mais." 
            />
            <AccordionItem 
              question="Como vou receber o pack?" 
              answer="Assim que o pagamento for confirmado, você recebe o link de acesso por e-mail e/ou WhatsApp em poucos minutos." 
            />
            <AccordionItem 
              question="Posso usar as artes para mais de um perfil?" 
              answer="O pack é licenciado para uso pessoal. Cada eletricista deve ter o seu próprio." 
            />
            <AccordionItem 
              question="E se eu não gostar?" 
              answer="Você tem 30 dias de garantia. Pediu, devolvemos 100% sem nenhuma pergunta." 
            />
            <AccordionItem 
              question="Funciona para Instagram e WhatsApp?" 
              answer="Sim. As artes são otimizadas para feed do Instagram, stories e envio direto pelo WhatsApp." 
            />
          </div>
        </div>
      </section>

      {/* BLOCO 10 — CTA FINAL */}
      <section className="py-32 bg-electric-yellow text-black">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-display font-black mb-8 max-w-4xl mx-auto leading-tight">
            Chega de Depender Só de Indicação
          </h2>
          <p className="text-2xl font-bold mb-16 max-w-2xl mx-auto opacity-80">
            Todo mês sem postar é um mês a menos de cliente. Você já tem o serviço. Agora coloca ele na frente de quem precisa.
          </p>
          <div className="flex flex-col items-center gap-6">
            <button className="w-full max-w-md py-6 bg-black text-white font-black text-2xl rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300">
              Quero o Plano Completo — R$ 47
            </button>
            <button className="w-full max-w-md py-4 border-2 border-black/20 text-black font-black text-xl rounded-2xl hover:bg-black/5 transition-all duration-300">
              Quero o Plano Básico — R$ 27
            </button>
            <p className="mt-8 text-sm font-bold uppercase tracking-widest opacity-60">
              Pagamento seguro via Pix ou Cartão • Acesso imediato • Garantia de 30 dias
            </p>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/5 text-center text-gray-500 text-sm">
        <div className="container mx-auto px-6">
          <p className="mb-4">© 2024 Pack do Eletricista Profissional. Todos os direitos reservados.</p>
          <p>Este site não faz parte do Google ou do Facebook. Canva é uma marca registrada da Canva Pty Ltd.</p>
        </div>
      </footer>

    </div>
  );
}

