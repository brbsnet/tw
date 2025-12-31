
import React, { useState, useEffect } from 'react';
import { 
  Menu, X, CheckCircle2, Clock, Globe, Laptop, 
  BookOpen, Users, Brain, MessageSquare, ShieldCheck, 
  ChevronDown, ChevronUp, Star, Phone, ArrowRight,
  Monitor, Smartphone, PlayCircle, Zap
} from 'lucide-react';

// --- Data ---
const METHODOLOGIES = [
  { title: "Aula Invertida", description: "O aluno estuda previamente para aproveitar melhor o tempo em aula.", icon: <BookOpen className="w-6 h-6 text-blue-600" /> },
  { title: "Instrução por Pares", description: "Promove a troca de conhecimentos entre os participantes.", icon: <Users className="w-6 h-6 text-blue-600" /> },
  { title: "Repetição Espaçada", description: "Facilita a memorização e retenção a longo prazo.", icon: <Brain className="w-6 h-6 text-blue-600" /> },
  { title: "Gamificação", description: "Torna o aprendizado mais envolvente e motivador.", icon: <Zap className="w-6 h-6 text-blue-600" /> },
  { title: "IA para Conversação", description: "Gab English Teacher via WhatsApp para treino diário.", icon: <MessageSquare className="w-6 h-6 text-blue-600" /> },
  { title: "Ensino Híbrido", description: "Combina o melhor das práticas presenciais e digitais.", icon: <Globe className="w-6 h-6 text-blue-600" /> },
];

const PROGRAM = [
  { level: "Start", focus: "Fonética", details: "Correção de vícios fonéticos e introdução a phrasal verbs." },
  { level: "Run", focus: "Estruturas", details: "Domínio intensivo de estruturas gramaticais simples e complexas." },
  { level: "Fly", focus: "Vocabulário", details: "Expansão de vocabulário (600-700 palavras mais usadas)." },
  { level: "Liberty", focus: "Conversação", details: "Fluência e compreensão auditiva acima de 70%." },
];

const FAQS = [
  { q: "Posso alternar entre os diferentes horários?", a: "Sim, você pode participar das aulas ao vivo em qualquer um dos horários disponíveis (07h, 12h, 18h, 20h, 21h), garantindo total flexibilidade." },
  { q: "O que acontece se eu perder uma aula?", a: "Todas as aulas são gravadas e ficam disponíveis na plataforma para que você possa assisti-las quando preferir." },
  { q: "Como funciona a abordagem cíclica?", a: "No modelo cíclico, você pode começar em qualquer momento. Concluiu o conteúdo de um nível? Avança automaticamente." },
  { q: "Quanto tempo leva para atingir a fluência?", a: "Com dedicação, é possível atingir fluência funcional em cerca de 10 a 12 meses." },
  { q: "Como funciona o reembolso?", a: "Caso você não se adapte ao curso, basta solicitar o reembolso integral no período das 5 primeiras aulas ao vivo." },
];

// --- Components ---

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">W</div>
            <span className={`text-xl font-extrabold tracking-tight ${scrolled ? 'text-blue-900' : 'text-white'}`}>The Way</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#metodo" className={`${scrolled ? 'text-slate-600' : 'text-white/90'} hover:text-blue-500 font-medium transition-colors`}>Metodologia</a>
            <a href="#programa" className={`${scrolled ? 'text-slate-600' : 'text-white/90'} hover:text-blue-500 font-medium transition-colors`}>Programa</a>
            <a href="#faq" className={`${scrolled ? 'text-slate-600' : 'text-white/90'} hover:text-blue-500 font-medium transition-colors`}>Dúvidas</a>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-bold shadow-lg transition-transform hover:scale-105">
              Matricule-se Agora
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className={scrolled ? 'text-slate-900' : 'text-white'}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b absolute top-full left-0 w-full animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-4">
            <a href="#metodo" onClick={() => setIsOpen(false)} className="block text-slate-800 font-medium py-2">Metodologia</a>
            <a href="#programa" onClick={() => setIsOpen(false)} className="block text-slate-800 font-medium py-2">Programa</a>
            <a href="#faq" onClick={() => setIsOpen(false)} className="block text-slate-800 font-medium py-2">Dúvidas</a>
            <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold">Matricule-se Agora</button>
          </div>
        </div>
      )}
    </nav>
  );
};

const SectionHeader: React.FC<{ title: string; subtitle?: string; light?: boolean }> = ({ title, subtitle, light }) => (
  <div className="text-center mb-12">
    <h2 className={`text-3xl md:text-4xl font-extrabold mb-4 ${light ? 'text-white' : 'text-slate-900'}`}>{title}</h2>
    {subtitle && <p className={`max-w-2xl mx-auto text-lg ${light ? 'text-white/80' : 'text-slate-600'}`}>{subtitle}</p>}
  </div>
);

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; text: string }> = ({ icon, title, text }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="mb-4 inline-block">{icon}</div>
    <h3 className="text-xl font-bold mb-2 text-slate-900">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{text}</p>
  </div>
);

const FAQItem: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 flex justify-between items-center text-left focus:outline-none"
      >
        <span className="font-semibold text-slate-900 text-lg pr-8">{q}</span>
        {isOpen ? <ChevronUp className="text-blue-600 shrink-0" /> : <ChevronDown className="text-slate-400 shrink-0" />}
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}>
        <p className="text-slate-600 leading-relaxed">{a}</p>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 gradient-bg overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="inline-flex items-center gap-2 bg-blue-500/30 text-blue-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border border-white/20">
                <Clock size={16} /> Início imediato em qualquer data
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
                The Way: O Seu Caminho <span className="text-blue-200 italic">Cíclico</span> para a Fluência.
              </h1>
              <p className="text-xl text-blue-50/90 mb-8 max-w-lg leading-relaxed">
                Aprenda inglês de forma consistente e gradual com 5 horários ao vivo por dia. Flexibilidade total para quem não quer perder nenhuma oportunidade.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-blue-700 px-8 py-4 rounded-full text-lg font-bold shadow-2xl shadow-blue-900/40 hover:bg-blue-50 transition-all flex items-center justify-center gap-2 group">
                  Começar Agora <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/10 transition-all">
                  Ver Metodologia
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-blue-600/20 blur-3xl rounded-full"></div>
              <img 
                src="https://picsum.photos/seed/learning/800/600" 
                alt="Student learning English" 
                className="relative rounded-3xl shadow-2xl border-4 border-white/20 object-cover w-full h-[400px] md:h-[500px]"
              />
              <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-blue-100 hidden sm:flex">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Garantia 5 Aulas</p>
                  <p className="text-sm text-slate-600">Adaptação ou 100% reembolso</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-slate-100 py-8 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16 opacity-70">
          <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all">
            <ShieldCheck className="text-blue-600" /> <span className="font-bold">Lexis English Academy</span>
          </div>
          <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all">
            <CheckCircle2 className="text-blue-600" /> <span className="font-bold">100% Online</span>
          </div>
          <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all">
            <Users className="text-blue-600" /> <span className="font-bold">Interação Real</span>
          </div>
          <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all">
            <Star className="text-blue-600" /> <span className="font-bold">Certificado Incluso</span>
          </div>
        </div>
      </section>

      {/* Pain Points / Sales Message */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block">A Revolução no Ensino</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
            Seu cérebro foi feito para aprender inglês, mas não do jeito tradicional.
          </h2>
          <div className="space-y-6 text-lg text-slate-600 text-left md:text-center leading-relaxed">
            <p>
              Talvez você já tenha tentado cursos com horários rígidos, se sentindo "para trás" ao perder uma aula. 
              A culpa corrói a motivação e o inglês vira um muro.
            </p>
            <p className="font-semibold text-slate-900">
              O segredo? Inglês Cíclico. Imagine uma espiral onde você entra em qualquer ponto e avança no seu ritmo.
            </p>
            <p>
              Sem horários fixos que te engessam. Sem perda de conteúdo. 
              A mesma aula ao vivo em 5 horários diferentes para se adaptar ao seu dia, não o contrário.
            </p>
          </div>
          <div className="mt-12 inline-flex items-center gap-4 bg-blue-50 p-4 rounded-2xl border border-blue-100">
             <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <img key={i} className="w-10 h-10 rounded-full border-2 border-white" src={`https://picsum.photos/seed/user${i}/100`} />
                ))}
             </div>
             <p className="text-blue-900 font-medium">+2.500 alunos destravando a fluência</p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader 
            title="O que torna The Way único?" 
            subtitle="Toda a estrutura necessária para você finalmente dominar o idioma."
          />
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Clock className="w-10 h-10 text-blue-600" />}
              title="Total Flexibilidade"
              text="Escolha entre 07h, 12h, 18h, 20h ou 21h. Alterne o horário conforme sua necessidade diária."
            />
            <FeatureCard 
              icon={<Globe className="w-10 h-10 text-blue-600" />}
              title="Modelo Cíclico"
              text="Ingresse em qualquer momento. Só avance após dominar o conteúdo atual. Zero frustração."
            />
            <FeatureCard 
              icon={<Laptop className="w-10 h-10 text-blue-600" />}
              title="100% Online e Ao Vivo"
              text="A interação humana em tempo real que você precisa com a conveniência da sua casa."
            />
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="metodo" className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-extrabold text-slate-900 mb-6">A Metodologia Lexis Academy</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Utilizamos princípios de aprendizagem ativa e técnicas aceleradas para garantir que você absorva o conteúdo de forma dinâmica e permanente.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {METHODOLOGIES.map((m, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                    <div className="shrink-0">{m.icon}</div>
                    <div>
                      <h4 className="font-bold text-slate-900">{m.title}</h4>
                      <p className="text-sm text-slate-500">{m.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-8">
                <img src="https://picsum.photos/seed/class1/400/500" className="rounded-2xl shadow-lg w-full h-64 object-cover" />
                <img src="https://picsum.photos/seed/class2/400/300" className="rounded-2xl shadow-lg w-full h-40 object-cover" />
              </div>
              <div className="space-y-4">
                <img src="https://picsum.photos/seed/class3/400/300" className="rounded-2xl shadow-lg w-full h-40 object-cover" />
                <img src="https://picsum.photos/seed/class4/400/500" className="rounded-2xl shadow-lg w-full h-64 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tools & Platform */}
      <section className="py-20 bg-blue-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 text-9xl font-black">THE WAY</div>
          <div className="absolute bottom-10 right-10 text-9xl font-black">TOOLS</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative">
          <SectionHeader 
            title="Plataforma Completa de Apoio" 
            subtitle="Tudo o que você precisa em um único lugar, sem custos adicionais."
            light
          />
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: "Teaches", desc: "Plataforma central organizada.", icon: <Monitor /> },
              { name: "Memrise", desc: "Repetição espaçada inteligente.", icon: <Brain /> },
              { name: "Gab AI", desc: "Sua professora IA no WhatsApp.", icon: <Smartphone /> },
              { name: "ChatClass", desc: "Treinamento diário de conversas.", icon: <MessageSquare /> },
            ].map((tool, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all text-center">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  {tool.icon}
                </div>
                <h4 className="text-xl font-bold mb-2">{tool.name}</h4>
                <p className="text-blue-100/70 text-sm">{tool.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-20 glass-card p-10 rounded-3xl max-w-5xl mx-auto text-slate-900">
            <div className="flex flex-col md:flex-row items-center gap-10">
              <div className="md:w-1/2">
                <div className="flex items-center gap-2 text-blue-600 font-bold mb-4">
                  <PlayCircle size={24} /> Aulas Gravadas
                </div>
                <h3 className="text-3xl font-bold mb-6">Perdeu o horário? Sem problemas.</h3>
                <p className="text-slate-600 mb-8">
                  Todas as sessões ao vivo são gravadas em alta qualidade e sobem instantaneamente para a plataforma. 
                  Reveja quantas vezes quiser ou reponha o ciclo perdido no seu próprio tempo.
                </p>
                <div className="flex items-center gap-4 text-sm font-semibold text-slate-800">
                  <div className="flex items-center gap-1"><CheckCircle2 size={16} className="text-green-500" /> Full HD</div>
                  <div className="flex items-center gap-1"><CheckCircle2 size={16} className="text-green-500" /> Multi-dispositivo</div>
                  <div className="flex items-center gap-1"><CheckCircle2 size={16} className="text-green-500" /> Vitalício</div>
                </div>
              </div>
              <div className="md:w-1/2 relative">
                <img src="https://picsum.photos/seed/platform/600/400" className="rounded-2xl shadow-2xl" alt="Platform preview" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform shadow-xl">
                  <PlayCircle size={40} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Roadmap */}
      <section id="programa" className="py-20 md:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader title="Conteúdo Programático" subtitle="Uma jornada pensada para levar você do zero à liberdade total." />
          <div className="grid md:grid-cols-4 gap-4">
            {PROGRAM.map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border-b-4 border-blue-600 shadow-sm relative group overflow-hidden">
                <div className="absolute -right-4 -top-4 text-slate-100 text-8xl font-black group-hover:text-blue-50 transition-colors">{i + 1}</div>
                <div className="relative z-10">
                  <h4 className="text-blue-600 font-bold text-sm uppercase mb-1 tracking-widest">{item.level}</h4>
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-4">{item.focus}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 md:py-32 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <SectionHeader title="Perguntas Frequentes" subtitle="Ainda com dúvidas? Veja as respostas para as perguntas mais comuns." />
          <div className="bg-slate-50 rounded-3xl p-4 md:p-8">
            {FAQS.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
          
          <div className="mt-16 p-8 bg-blue-50 rounded-2xl border border-blue-100 flex flex-col md:flex-row items-center justify-between gap-6">
             <div>
                <h4 className="text-xl font-bold text-blue-900 mb-2">Ainda não encontrou o que procurava?</h4>
                <p className="text-blue-700">Fale com nosso suporte dedicado agora mesmo pelo WhatsApp.</p>
             </div>
             <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-green-200 transition-all">
               <Phone size={20} /> Conversar no WhatsApp
             </button>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 md:py-32 gradient-bg text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
            <Zap size={40} className="text-white" />
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
            Pare de adiar o seu sonho de falar inglês.
          </h2>
          <p className="text-xl text-blue-50 mb-12 opacity-90 max-w-2xl mx-auto">
            Aproveite a garantia incondicional de 5 aulas. Se não se adaptar, devolvemos 100% do seu investimento. Risco ZERO para você.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bg-white text-blue-700 px-12 py-5 rounded-full text-xl font-bold shadow-2xl hover:scale-105 transition-all">
              Garantir Minha Vaga
            </button>
            <p className="text-sm opacity-70">Parcelamento em até 12x disponível</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">W</div>
                <span className="text-xl font-bold text-white tracking-tight">The Way</span>
              </div>
              <p className="max-w-sm text-sm leading-relaxed mb-6">
                O curso The Way oferece uma abordagem cíclica e flexível, perfeita para quem deseja aprender inglês de forma consistente sem comprometer a rotina diária.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-slate-800 rounded-lg hover:bg-blue-600 transition-colors cursor-pointer flex items-center justify-center"><Smartphone size={20} /></div>
                <div className="w-10 h-10 bg-slate-800 rounded-lg hover:bg-blue-600 transition-colors cursor-pointer flex items-center justify-center"><Globe size={20} /></div>
                <div className="w-10 h-10 bg-slate-800 rounded-lg hover:bg-blue-600 transition-colors cursor-pointer flex items-center justify-center"><MessageSquare size={20} /></div>
              </div>
            </div>
            <div>
              <h5 className="text-white font-bold mb-6">Navegação</h5>
              <ul className="space-y-4 text-sm">
                <li><a href="#metodo" className="hover:text-blue-400">Metodologia</a></li>
                <li><a href="#programa" className="hover:text-blue-400">Conteúdo</a></li>
                <li><a href="#faq" className="hover:text-blue-400">Dúvidas Frequentes</a></li>
                <li><a href="#" className="hover:text-blue-400">Plataforma</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-bold mb-6">Contato</h5>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-2"><Phone size={16} /> (11) 99999-9999</li>
                <li className="flex items-center gap-2"><MessageSquare size={16} /> suporte@theway.com.br</li>
                <li className="flex items-center gap-2"><Globe size={16} /> Lexis English Academy</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
            <p>© 2024 The Way English Course - Lexis English Academy. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white">Termos de Uso</a>
              <a href="#" className="hover:text-white">Privacidade</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
