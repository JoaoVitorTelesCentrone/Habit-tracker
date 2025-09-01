"use client";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  BarChart3,
  ListChecks,
  Shield,
  Star,
  Users,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

// Dados customizáveis para landing de controle de hábitos
const hero = {
  title: "Organize Seus Hábitos e Transforme Sua Rotina",
  subtitle:
    "Acompanhe, crie e mantenha hábitos saudáveis com facilidade. Tenha mais disciplina, foco e resultados usando nosso sistema inteligente de controle de hábitos.",
};

const services = [
  {
    icon: CalendarCheck,
    title: "Monitoramento Diário",
    description:
      "Registre e visualize seus hábitos todos os dias, com gráficos e estatísticas.",
  },
  {
    icon: ListChecks,
    title: "Criação Personalizada",
    description:
      "Adicione hábitos conforme sua rotina e personalize metas e lembretes.",
  },
  {
    icon: BarChart3,
    title: "Relatórios de Progresso",
    description:
      "Acompanhe seu desempenho semanal e mensal para manter a motivação.",
  },
];

const testimonials = [
  {
    name: "João Vitor",
    text: "Finalmente consegui manter meus hábitos de leitura e exercícios! O sistema é simples e motivador.",
    avatar: "/avatar1.png",
  },
  {
    name: "Ana Paula",
    text: "Os gráficos me ajudam a visualizar meu progresso. Recomendo para quem quer mais disciplina.",
    avatar: "/avatar2.png",
  },
  {
    name: "Lucas Silva",
    text: "Os lembretes diários são ótimos para não esquecer dos meus objetivos.",
    avatar: "/avatar3.png",
  },
];

const benefits = [
  {
    icon: Star,
    title: "Fácil de Usar",
    description:
      "Interface intuitiva para você focar no que importa: seus hábitos.",
  },
  {
    icon: Shield,
    title: "Privacidade Garantida",
    description: "Seus dados protegidos e acesso seguro.",
  },
  {
    icon: Users,
    title: "Comunidade & Suporte",
    description: "Participe de desafios e conte com suporte dedicado.",
  },
];

const cta = {
  title: "Comece agora a mudar sua rotina!",
  button: "Criar minha conta grátis",
  link: "/cadastro", // ou link para WhatsApp, se preferir
};

const footer = {
  email: "contato@habittracker.com",
  whatsapp: "https://wa.me/5511999999999",
  social: [
    { name: "Instagram", url: "https://instagram.com/habittracker" },
    { name: "LinkedIn", url: "https://linkedin.com/company/habittracker" },
    { name: "GitHub", url: "https://github.com/habittracker" },
  ],
};

// Componentes inline
function Hero() {
  return (
    <section className="w-full py-12 text-center">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-3xl sm:text-5xl font-bold mb-4 text-primary"
      >
        {hero.title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="text-lg sm:text-2xl text-muted-foreground max-w-2xl mx-auto"
      >
        {hero.subtitle}
      </motion.p>
    </section>
  );
}

function Services() {
  return (
    <section className="w-full py-10">
      <h2 className="text-2xl font-bold text-center mb-8">Funcionalidades</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            className="bg-white dark:bg-muted rounded-xl shadow p-6 flex flex-col items-center gap-3"
          >
            <service.icon className="w-10 h-10 text-primary mb-2" />
            <h3 className="font-semibold text-lg">{service.title}</h3>
            <p className="text-sm text-muted-foreground text-center">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="w-full py-10">
      <h2 className="text-2xl font-bold text-center mb-8">Por que usar?</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {benefits.map((benefit, i) => (
          <motion.div
            key={benefit.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            className="bg-white dark:bg-muted rounded-xl shadow p-6 flex flex-col items-center gap-3"
          >
            <benefit.icon className="w-10 h-10 text-primary mb-2" />
            <h3 className="font-semibold text-lg">{benefit.title}</h3>
            <p className="text-sm text-muted-foreground text-center">
              {benefit.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="w-full py-10 bg-gray-50 dark:bg-muted">
      <h2 className="text-2xl font-bold text-center mb-8">Depoimentos</h2>
      <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            className="bg-white dark:bg-background rounded-xl shadow p-6 max-w-xs flex flex-col items-center"
          >
            <Image
              src={t.avatar}
              alt={t.name}
              width={56}
              height={56}
              className="w-14 h-14 rounded-full mb-3 object-cover border-2 border-primary"
            />
            <p className="text-muted-foreground text-sm mb-2 italic"></p>
            <span className="font-semibold text-primary">{t.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="w-full py-12 flex flex-col items-center">
      <motion.h2
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-2xl font-bold mb-4 text-center"
      >
        {cta.title}
      </motion.h2>
      <motion.a
        href={cta.link}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 1 }}
        whileHover={{ scale: 1.07, backgroundColor: "#2563eb", color: "#fff" }}
        transition={{ type: "spring", stiffness: 300 }}
        className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold shadow hover:shadow-lg transition-all"
      >
        {cta.button}
      </motion.a>
    </section>
  );
}

function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full py-8 bg-gray-100 dark:bg-muted flex flex-col items-center gap-2">
      <div className="flex gap-4 mb-2">
        <a
          href={`mailto:${footer.email}`}
          className="text-primary hover:underline transition"
        >
          {footer.email}
        </a>
        <a
          href={footer.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline transition"
        >
          WhatsApp
        </a>
      </div>
      <div className="flex gap-4">
        {footer.social.map((s) => (
          <a
            key={s.name}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition"
          >
            {s.name}
          </a>
        ))}
      </div>
      <div className="text-xs text-muted-foreground mt-2">
        &copy; {year ? year : ""} HabitTracker. Todos os direitos reservados.
      </div>
    </footer>
  );
}

// Página principal
export default function Home() {
  return (
    <div className="font-sans bg-background text-foreground min-h-screen flex flex-col">
      <Hero />
      <Services />
      <Benefits />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
