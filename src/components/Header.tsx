import { MessageCircle } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 h-20 bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" className="text-2xl font-bold text-foreground">
            Almeida <span className="text-primary-dark">Decore</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#projetos" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
            Projetos
          </Link>
          <Link href="#depoimentos" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
            Depoimentos
          </Link>
          <Link href="#contato" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
            Contato
          </Link>
        </nav>

        {/* CTA */}
        <div className="flex items-center">
          <a
            href="https://wa.me/5516992851182?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba56] text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="hidden sm:inline">(16) 99285-1182</span>
          </a>
        </div>
      </div>
    </header>
  );
}
