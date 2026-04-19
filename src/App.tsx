import { motion } from "motion/react";
import { 
  Zap, 
  Target, 
  Rocket, 
  TrendingUp, 
  Users, 
  Calendar, 
  MapPin, 
  ChevronRight, 
  CheckCircle2,
  MessageSquare,
  HelpCircle,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Linkedin
} from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Button } from "./components/ui/Button";
import { useState, useRef, useEffect } from "react";
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini (only if API key is available)
let ai = null;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
} catch (error) {
  console.warn('Gemini API not available:', error);
}

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const whatsappUrl = "https://chat.whatsapp.com/DilNg5KfrzN3bAq8Nsr2SR";

  return (
    <div className="min-h-screen bg-immersive-bg text-white selection:bg-immersive-accent selection:text-black">
      <Navbar />

      {/* Atmospheric Backgrounds */}
      <div className="ambient-glow-cyan" />
      <div className="ambient-glow-purple" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center space-y-8"
          >
            <div className="text-xs font-bold border border-immersive-accent px-4 py-2 rounded text-immersive-accent uppercase tracking-[0.2em]">
              Taller Presencial • IA360
            </div>
            
            <h1 className="immersive-h1 text-4xl md:text-6xl lg:text-7xl">
              Domina <span className="immersive-gradient-text">Inteligencia Artificial</span> en un solo día
            </h1>
            
            <p className="text-lg md:text-xl max-w-2xl text-immersive-text-dim">
              Taller Presencial de Inteligencia Artificial para Principiantes
            </p>

            <div className="flex flex-col gap-4 pt-4 w-full items-center">
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                <Button variant="primary" className="text-base px-8 py-4">
                  Únete al Grupo de WhatsApp <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <div className="flex flex-col items-center justify-center gap-2 text-center">
                <div className="flex items-center gap-2 font-bold text-lg text-immersive-accent">
                  <Calendar className="w-5 h-5" /> 16 de mayo, 2026
                </div>
                <div className="flex items-center gap-2 text-xs text-immersive-text-dim uppercase tracking-widest font-semibold">
                  <MapPin className="w-4 h-4" /> Cuenca
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-16 px-6 relative">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="font-bold text-2xl md:text-3xl leading-tight text-immersive-accent">
            ¿Te falta dominar la IA de verdad?
          </h2>
          <div className="space-y-4 text-lg md:text-xl text-immersive-text-dim">
            <p>Probaste ChatGPT, pero solo sabes lo básico.</p>
            <p>Necesitas ir de la teoría a aplicaciones reales que generen valor.</p>
          </div>
          <p className="text-xl md:text-2xl font-bold text-white">
            Este es el taller que necesitas.
          </p>
        </div>
      </section>

      {/* WhatsApp Group Section */}
      <section className="py-16 px-6 relative">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="font-bold text-3xl md:text-4xl text-immersive-accent">
            Únete al Grupo de WhatsApp
          </h2>
          <p className="text-lg text-immersive-text-dim">
            Antes de inscribirte al taller, únete al grupo oficial. Allí recibirás:
          </p>
          <ul className="space-y-2 text-immersive-text-dim text-left max-w-lg mx-auto">
            <li>• Material previo y ejercicios de calentamiento</li>
            <li>• Tips y recursos gratuitos</li>
            <li>• Toda la información actualizada del taller</li>
            <li>• Recordatorios y detalles del lugar</li>
          </ul>
          <p className="text-base text-immersive-text-dim">
            Una vez dentro del grupo podrás reservar tu cupo para el taller.
          </p>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-block">
            <Button variant="primary" className="text-base px-8 py-4">
              Únete al Grupo de WhatsApp aquí
            </Button>
          </a>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-16 px-6 relative">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="font-bold text-3xl md:text-4xl">
            ¿Para quién es este taller?
          </h2>
          <p className="text-lg text-immersive-text-dim">
            Para emprendedores, profesionales, freelancers y cualquiera que quiera usar IA para crear valor e ingresos reales.
          </p>
          <p className="text-base text-immersive-text-dim">
            No necesitas experiencia previa. Solo ganas de aprender y aplicar.
          </p>
        </div>
      </section>

      {/* Problems / Outcomes Grid */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.2fr_0.8fr] gap-8 md:gap-12 items-start">
          
          <div className="space-y-12">
            <h2 className="font-bold text-3xl md:text-4xl leading-tight">
              Lo esencial de IA en un día. Saldrás sabiendo hacer cosas <span className="text-immersive-accent">concretas</span>.
            </h2>

            <p className="text-lg text-immersive-text-dim">
              Al terminar el taller sabrás:
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { 
                  title: "Escribir prompts potentes y efectivos", 
                  desc: "El verdadero superpoder de la IA."
                },
                { 
                  title: "Aplicar IA de forma práctica en tu día a día", 
                  desc: "Ahorra horas integrando IA en tus flujos de trabajo."
                },
                { 
                  title: "Identificar oportunidades reales para generar valor con IA", 
                  desc: "Descubre cómo crear ingresos con inteligencia artificial."
                },
                { 
                  title: "Empezar a construir soluciones simples pero útiles", 
                  desc: "Ejercicios prácticos guiados paso a paso."
                }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(0, 242, 255, 0.2)" }}
                  className="immersive-card p-6 flex flex-col gap-3 transition-all duration-300 hover:border-immersive-accent/30"
                >
                  <h3 className="font-bold text-base text-immersive-accent">{item.title}</h3>
                  <p className="text-sm text-immersive-text-dim leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="space-y-4 pt-6">
               {[
                "Entender el camino correcto hacia la creación de ingresos con inteligencia artificial"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-immersive-accent" />
                  <span className="font-medium text-white/90">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="immersive-glass p-8 md:p-10 rounded-[24px] flex flex-col justify-start shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-immersive-accent/10 blur-3xl" />
             
             <div className="space-y-6">
                <div>
                  <div className="text-xs font-bold text-immersive-text-dim uppercase tracking-widest mb-2">Inversión Única</div>
                  <div className="text-4xl md:text-5xl lg:text-6xl font-black">$50.00</div>
                  <div className="text-sm font-bold text-emerald-400 mt-2 uppercase tracking-widest">Cupos Limitados</div>
                </div>

                <div className="space-y-4">
                  <a href={whatsappUrl} target="_blank" rel="noreferrer">
                    <Button variant="primary" className="w-full text-base py-5">
                      Únete al Grupo de WhatsApp
                    </Button>
                  </a>
                  <p className="text-[10px] text-center text-immersive-text-dim leading-relaxed">
                    Únete al grupo para recibir material previo, reservar tu cupo y acceder al bonus inmediato.
                  </p>
                </div>
             </div>

             <div className="mt-6 immersive-bonus-box p-6 rounded-xl space-y-2">
                <span className="text-[10px] font-black text-immersive-purple uppercase tracking-widest">Bonus Inmediato</span>
                <div className="font-bold text-white text-sm md:text-base">Plan Pro Kora Academy</div>
                <p className="text-xs text-immersive-text-dim leading-relaxed">
                  Acceso gratuito a la comunidad en Skool, desafíos semanales y plantillas exclusivas.
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* Facilitator & Details */}
      <section id="facilitador" className="py-24 px-6 border-t border-white/5 bg-black/20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 lg:gap-16 items-start">
           <div className="w-full md:w-1/2 relative group flex-shrink-0">
              <div className="aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-immersive-bg">
                <img 
                  src="/andy-portrait.png" 
                  alt="Andy Estrada" 
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 immersive-card p-6 scale-90 md:scale-100">
                 <div className="font-black text-2xl immersive-gradient-text uppercase">Andy Estrada</div>
                 <div className="text-[10px] font-bold text-immersive-accent uppercase tracking-widest mt-1">Soluciones IA</div>
              </div>
           </div>

           <div className="w-full md:w-1/2 space-y-8 text-left">
              <h2 className="font-bold text-3xl md:text-4xl leading-tight">Facilitado por <span className="text-immersive-accent">Andy Estrada</span></h2>
              <p className="text-base md:text-lg text-immersive-text-dim leading-relaxed">
                Arquitecto de Soluciones con IA
              </p>
              
              <p className="text-base text-immersive-text-dim leading-relaxed">
                Especialista en arquitectura de soluciones con IA. Este taller te prepara para generar ingresos reales. Vamos directo: de prompts básicos a soluciones concretas que funcionan.
              </p>

              <div className="space-y-4">
                <h3 className="font-bold text-xl text-white">Formato:</h3>
                <ul className="space-y-2 text-immersive-text-dim">
                  <li>• Taller presencial intensivo (aprox. 4-6 horas)</li>
                  <li>• Ejercicios prácticos guiados paso a paso</li>
                  <li>• Casos reales aplicados al contexto local</li>
                </ul>
              </div>


           </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6 border-t border-white/5 bg-black/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-bold text-3xl md:text-4xl text-center mb-12">Preguntas Frecuentes</h2>
          
          <div className="space-y-8">
            {[
              {
                question: "¿Necesito saber programar o tener experiencia con IA?",
                answer: "No. El taller está diseñado para principiantes totales. Todo se explica desde cero con lenguaje claro y práctico."
              },
              {
                question: "¿Es presencial o virtual?",
                answer: "100% presencial en Cuenca. La interacción en vivo y los ejercicios prácticos son parte clave del valor."
              },
              {
                question: "¿Qué pasa después del taller?",
                answer: "Recibirás acceso inmediato al Plan Pro de Kora Academy en Skool. Allí continuarás reforzando lo aprendido y te prepararás para el nivel Premium, donde entramos de lleno a la arquitectura de soluciones y creación de negocios con IA."
              },
              {
                question: "¿El precio incluye materiales y el acceso a la comunidad?",
                answer: "Sí. Incluye el taller completo + acceso al Plan Pro de Kora Academy. No hay costos ocultos."
              },
              {
                question: "¿Cómo me inscribo?",
                answer: "Primero únete al Grupo de WhatsApp (botón arriba). Allí te daremos el proceso para reservar tu cupo y pagar los $50."
              },
              {
                question: "¿Hay cupos limitados?",
                answer: "Sí. Para mantener la calidad y poder dar atención personalizada, los cupos son limitados. Te recomiendo unirte al grupo cuanto antes."
              },
              {
                question: "¿Qué pasa si no puedo asistir el 16 de mayo?",
                answer: "Por el momento solo tenemos esta fecha confirmada. Únete al grupo de WhatsApp para enterarte de próximas ediciones."
              }
            ].map((faq, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="immersive-card p-6"
              >
                <h3 className="font-bold text-lg text-immersive-accent mb-3">{faq.question}</h3>
                <p className="text-immersive-text-dim leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bonus / Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-immersive-text-dim uppercase tracking-widest font-bold">
          <div className="flex items-center gap-3">
            <span>Facilitado por Andy Estrada • Soluciones IA</span>
            <a 
              href="https://www.linkedin.com/in/andyestradatorres/" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center justify-center p-2 rounded-full hover:bg-immersive-accent/10 transition-all duration-300 group"
              title="LinkedIn de Andy Estrada"
            >
              <Linkedin className="w-4 h-4 text-immersive-accent group-hover:text-immersive-accent/80" />
            </a>
          </div>
          <div className="text-center md:text-right">
            IA360 Workshop • Cuenca 2026
          </div>
        </div>
      </footer>

      {/* Gemini Assistant Chat Widget */}
      {ai && (
        <div className="fixed bottom-6 right-6 z-40">
          <motion.div 
            animate={isChatOpen ? "open" : "closed"}
            className="relative"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="w-14 h-14 rounded-full immersive-accent-btn flex items-center justify-center"
            >
              <MessageSquare className="w-6 h-6" />
            </motion.button>

            {isChatOpen && <GeminiChat onClose={() => setIsChatOpen(false)} />}
          </motion.div>
        </div>
      )}
    </div>
  );
}

function GeminiChat({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: "¡Hola! Soy el asistente IA del Taller IA360. ¿Tienes alguna duda sobre el taller o cómo la IA puede ayudarte?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading || !ai) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: `You are an assistant for the "IA360 Workshop" by Andy Estrada. 
          Information:
          - Date: May 16, 2026
          - Location: Cuenca, Ecuador (exact spot TBA)
          - Investment: $50
          - Facilitator: Andy Estrada (AI Solutions Architect)
          - For: Beginners, professionals, freelancers.
          - Includes: Full day intensitve workshop + Pro access to Kora Academy on Skool.
          - Goal: Prompts, practical daily application, building simple solutions, path to income.
          - Registration: Join the WhatsApp group first (https://chat.whatsapp.com/DilNg5KfrzN3bAq8Nsr2SR).
          - Guarantee: The guarantee is knowledge. You will leave knowing how to do practical things with AI from day one. NO refunds are provided.
          - Language: Spanish preferred. Do NOT mention being an AI unless asked. Be professional but enthusiastic.`,
        },
        contents: [...messages.map(m => m.role === 'user' ? 'User: ' + m.content : 'Assistant: ' + m.content).join("\n"), "User: " + userMessage].join("\n"),
      });

      const assistantText = response.text || "Lo siento, tuve un problema al procesar tu mensaje. ¿Puedes intentarlo de nuevo?";
      
      setMessages(prev => [...prev, { role: 'assistant', content: assistantText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Hubo un error de conexión. Por favor verifica tu API key." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      className="absolute bottom-16 right-0 w-[400px] max-w-[calc(100vw-32px)] h-[550px] immersive-glass rounded-2xl shadow-2xl flex flex-col overflow-hidden"
    >
      <div className="p-4 border-b border-white/10 bg-black/40 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-immersive-accent animate-pulse" />
          <span className="font-bold text-xs uppercase tracking-widest text-immersive-accent">Asistente IA360</span>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-white/5 rounded">
           <HelpCircle className="w-4 h-4 text-immersive-text-dim" />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 text-left">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-xl text-sm ${
              m.role === 'user' 
                ? 'bg-immersive-accent text-black font-bold rounded-tr-none' 
                : 'bg-white/5 text-white/90 rounded-tl-none border border-white/10'
            }`}>
              {m.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/5 p-4 rounded-xl text-sm animate-pulse text-immersive-text-dim">
              Calculando respuesta...
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-white/10 bg-black/40">
        <div className="flex gap-2">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Pregúntame algo..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-immersive-accent focus:ring-1 focus:ring-immersive-accent"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="w-12 h-12 rounded-xl immersive-accent-btn flex items-center justify-center disabled:opacity-50"
          >
             <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
