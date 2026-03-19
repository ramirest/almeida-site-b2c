"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Mariana Silva",
      neighborhood: "Jardim Botânico, Ribeirão Preto",
      text: "Fiquei impressionada com a qualidade do box e dos espelhos que instalaram na minha casa. O atendimento foi impecável do início ao fim e o resultado transformou meu banheiro!",
      rating: 5,
    },
    {
      id: 2,
      name: "Ricardo Oliveira",
      neighborhood: "Nova Aliança, Ribeirão Preto",
      text: "O envidraçamento da minha sacada ficou perfeito. Agora tenho um ambiente muito mais aconchegante e seguro para a minha família. Empresa séria e cumpriram o prazo certinho.",
      rating: 5,
    },
    {
      id: 3,
      name: "Fernanda Costa",
      neighborhood: "Fiúsa, Ribeirão Preto",
      text: "Instalaram o guarda-corpo da minha escada e ficou maravilhoso. Traz um ar de sofisticação e luxo para a casa toda. Recomendo a Almeida Decore de olhos fechados!",
      rating: 5,
    },
  ];

  return (
    <section id="depoimentos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A satisfação de quem já transformou seus ambientes com a Almeida Decore em Ribeirão Preto.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 leading-relaxed mb-8 relative z-10">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="mt-auto">
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-primary font-medium">{t.neighborhood}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
