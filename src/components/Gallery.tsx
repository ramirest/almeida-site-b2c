"use client";

import { motion } from "framer-motion";

export function Gallery() {
  const projects = [
    {
      id: 1,
      title: "Box de Banheiro Luxo",
      category: "Box de Banheiro",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop",
      span: "col-span-1 md:col-span-2 row-span-2",
    },
    {
      id: 2,
      title: "Envidraçamento de Sacada",
      category: "Sacadas",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
      span: "col-span-1 row-span-1",
    },
    {
      id: 3,
      title: "Espelho Prata Bisotê",
      category: "Espelhos",
      image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=2027&auto=format&fit=crop",
      span: "col-span-1 row-span-1",
    },
    {
      id: 4,
      title: "Guarda-corpo de Vidro",
      category: "Guarda-corpo",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop",
      span: "col-span-1 md:col-span-3 row-span-1 h-64",
    },
  ];

  return (
    <section id="projetos" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Projetos que Inspiram
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Confira algumas de nossas transformações. O toque especial de vidro que o seu ambiente merece.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[250px]">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl overflow-hidden group ${project.span}`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-primary-light font-medium text-sm mb-1">{project.category}</span>
                <h3 className="text-white text-xl font-bold">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
