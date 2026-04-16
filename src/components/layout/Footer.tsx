import Link from "next/link";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";

// Inline SVG icons for social media (not available in latest lucide-react)
function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YoutubeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const yearsActive = currentYear - SITE_CONFIG.foundedYear;

  const quickLinks = [
    { href: "/imoveis?type=venda", label: "Comprar Imóveis" },
    { href: "/imoveis?type=locacao", label: "Alugar Imóveis" },
    { href: "/imoveis?property_type=apartamento", label: "Apartamentos" },
    { href: "/imoveis?property_type=casa", label: "Casas" },
    { href: "/imoveis?property_type=terreno", label: "Terrenos" },
    { href: "/imoveis?property_type=comercial", label: "Comerciais" },
    { href: "/contato", label: "Solicite uma Avaliação" },
  ];

  return (
    <footer className="bg-dark-900 border-t border-gold-800/20">
      {/* Main Footer */}
      <div className="container-custom section-padding pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Column 1: Logo & About */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="font-heading text-2xl font-bold text-gold-gradient tracking-wider">
                MUNIK FRANÇA
              </span>
              <br />
              <span className="text-xs tracking-[0.3em] text-dark-400 uppercase">
                — Imóveis —
              </span>
            </Link>
            <p className="text-dark-300 text-sm leading-relaxed mb-6">
              Há mais de {yearsActive} anos, atuamos de forma personalizada,
              buscando imóveis que atendam às necessidades individuais de cada
              cliente em Curitiba e região.
            </p>
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-800/50 border border-dark-700/50 inline-flex">
              <span className="text-xs text-dark-400">CRECI:</span>
              <span className="text-sm font-semibold text-gold-400">
                {SITE_CONFIG.creci}
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-white mb-6">
              Imóveis
            </h3>
            <div className="gold-divider-left mb-6" />
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-dark-300 hover:text-gold-400 transition-colors flex items-center gap-2 group"
                  >
                    <ChevronIcon />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-white mb-6">
              Navegação
            </h3>
            <div className="gold-divider-left mb-6" />
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-dark-300 hover:text-gold-400 transition-colors flex items-center gap-2 group"
                  >
                    <ChevronIcon />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/favoritos"
                  className="text-sm text-dark-300 hover:text-gold-400 transition-colors flex items-center gap-2 group"
                >
                  <ChevronIcon />
                  Meus Favoritos
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="text-sm text-dark-300 hover:text-gold-400 transition-colors flex items-center gap-2 group"
                >
                  <ChevronIcon />
                  Solicite Um Imóvel
                </Link>
              </li>
              <li>
                <Link
                  href="/parceiros"
                  className="text-sm text-dark-300 hover:text-gold-400 transition-colors flex items-center gap-2 group"
                >
                  <ChevronIcon />
                  Simuladores de Financiamento
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-white mb-6">
              Contato
            </h3>
            <div className="gold-divider-left mb-6" />
            <ul className="space-y-4">
              <li>
                <a
                  href={`https://wa.me/${SITE_CONFIG.phoneRaw}?text=${encodeURIComponent("Olá, estou no site e preciso de atendimento.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-dark-300 hover:text-gold-400 transition-colors group"
                  aria-label="Abrir WhatsApp"
                >
                  <Phone
                    size={16}
                    className="mt-0.5 text-gold-600 group-hover:text-gold-400 flex-shrink-0"
                  />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-start gap-3 text-sm text-dark-300 hover:text-gold-400 transition-colors group"
                  aria-label="Enviar email"
                >
                  <Mail
                    size={16}
                    className="mt-0.5 text-gold-600 group-hover:text-gold-400 flex-shrink-0"
                  />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-dark-300">
                  <MapPin
                    size={16}
                    className="mt-0.5 text-gold-600 flex-shrink-0"
                  />
                  <span>Curitiba, Paraná</span>
                </div>
              </li>
            </ul>

            {/* Social Media */}
            <div className="mt-6">
              <p className="text-sm text-dark-400 mb-3">Redes Sociais</p>
              <div className="flex items-center gap-3">
                <a
                  href={SITE_CONFIG.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-dark-800 border border-dark-700/50 flex items-center justify-center text-dark-300 hover:text-gold-400 hover:border-gold-700/50 hover:bg-dark-700/50 transition-all"
                  aria-label="Instagram de Munik França Imóveis"
                >
                  <InstagramIcon />
                </a>
                <a
                  href={SITE_CONFIG.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-dark-800 border border-dark-700/50 flex items-center justify-center text-dark-300 hover:text-gold-400 hover:border-gold-700/50 hover:bg-dark-700/50 transition-all"
                  aria-label="Facebook de Munik França"
                >
                  <FacebookIcon />
                </a>
                <a
                  href={SITE_CONFIG.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-dark-800 border border-dark-700/50 flex items-center justify-center text-dark-300 hover:text-gold-400 hover:border-gold-700/50 hover:bg-dark-700/50 transition-all"
                  aria-label="YouTube de Munik França Imóveis"
                >
                  <YoutubeIcon />
                </a>
                <a
                  href={`https://wa.me/${SITE_CONFIG.phoneRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-dark-800 border border-dark-700/50 flex items-center justify-center text-dark-300 hover:text-[#25D366] hover:border-[#25D366]/30 hover:bg-dark-700/50 transition-all"
                  aria-label="WhatsApp de Munik França Imóveis"
                >
                  <WhatsAppIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark-800">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-dark-500 text-center md:text-left">
            © {currentYear} {SITE_CONFIG.name}. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/politica-privacidade"
              className="text-xs text-dark-500 hover:text-gold-400 transition-colors"
            >
              Política de Privacidade
            </Link>
            <span className="text-dark-700">|</span>
            <a
              href="https://munikfrancaimoveis.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-dark-500 hover:text-gold-400 transition-colors flex items-center gap-1"
            >
              munikfrancaimoveis.com.br
              <ExternalLink size={10} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Small chevron icon component
function ChevronIcon() {
  return (
    <svg
      width="6"
      height="10"
      viewBox="0 0 6 10"
      fill="none"
      className="text-gold-700 group-hover:text-gold-400 transition-colors flex-shrink-0"
    >
      <path
        d="M1 1L5 5L1 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
