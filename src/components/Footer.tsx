import { Instagram, Facebook, MapPin, Clock, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer id="contato" className="bg-gray-50 border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
          {/* Brand & Social */}
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-bold text-foreground">
              Almeida <span className="text-primary-dark">Decore</span>
            </h3>
            <p className="text-gray-600 text-sm max-w-sm">
              Especialistas em transformar ambientes com vidros de alta qualidade.
              O melhor design, segurança e conforto para o seu lar em Ribeirão Preto.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-primary hover:border-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-primary hover:border-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-4">
            <h4 className="text-lg font-semibold text-foreground mb-2">Contato</h4>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <p className="text-sm text-gray-600">
                Av. Pres. Vargas, 1000 - Jardim Iraja<br />
                Ribeirão Preto - SP, 14020-273
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <p className="text-sm text-gray-600">(16) 99999-9999</p>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-primary shrink-0" />
              <p className="text-sm text-gray-600">Seg. a Sex. das 08h às 18h<br/>Sáb. das 08h às 12h</p>
            </div>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-4 md:items-end text-left md:text-right">
            <h4 className="text-lg font-semibold text-foreground mb-2">Empresa</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>CNPJ: 00.000.000/0001-00</li>
              <li>Vidraçaria Almeida Decore LTDA</li>
              <li className="pt-4">
                <a href="#" className="hover:text-primary transition-colors underline decoration-transparent hover:decoration-primary underline-offset-4">
                  Política de Privacidade
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 text-center md:text-left">
            &copy; {new Date().getFullYear()} Almeida Decore Vidros. Todos os direitos reservados.
          </p>
          <p className="text-xs text-gray-400">
            Design e Desenvolvimento por Almeida Decore.
          </p>
        </div>
      </div>
    </footer>
  );
}
