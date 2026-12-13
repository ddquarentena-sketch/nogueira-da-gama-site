export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[oklch(0.15_0.005_285)] border-t border-white/5">
      {/* Gold line */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-[oklch(0.72_0.12_85)]/50 to-transparent" />

      <div className="container py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo & Name */}
          <div className="text-center md:text-left">
            <a href="#inicio" className="inline-flex items-center justify-center md:justify-start gap-3 mb-4">
              <img
                src="/assets/site/logo-shield-transparent_a0f663e2.png"
                alt=""
                className="h-12 w-auto"
              />
              <span className="max-w-[13rem] text-left text-sm font-semibold uppercase tracking-[0.12em] leading-snug text-white">
                Nogueira da Gama Assessoria Jurídica
              </span>
            </a>
            <p className="text-white/75 text-xs">
              Assessoria Jurídica de Excelência
            </p>
            <p className="mt-3 text-[oklch(0.72_0.12_85)] text-sm font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Advocacia não se promete. Demonstra-se.
            </p>
          </div>

          {/* Links */}
          <div className="text-center">
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              <a href="#inicio" className="text-white/70 text-xs uppercase tracking-[0.1em] hover:text-[oklch(0.72_0.12_85)] transition-colors">Início</a>
              <a href="#sobre" className="text-white/70 text-xs uppercase tracking-[0.1em] hover:text-[oklch(0.72_0.12_85)] transition-colors">Sobre</a>
              <a href="#areas" className="text-white/70 text-xs uppercase tracking-[0.1em] hover:text-[oklch(0.72_0.12_85)] transition-colors">Áreas</a>
              <a href="/plantao-criminal-itaperuna/" className="text-white/70 text-xs uppercase tracking-[0.1em] hover:text-[oklch(0.72_0.12_85)] transition-colors">Plantão Criminal</a>
              <a href="/publicacoes/" className="text-white/70 text-xs uppercase tracking-[0.1em] hover:text-[oklch(0.72_0.12_85)] transition-colors">Publicações</a>
              <a href="#instagram" className="text-white/70 text-xs uppercase tracking-[0.1em] hover:text-[oklch(0.72_0.12_85)] transition-colors">Instagram</a>
              <a href="/equipe/" className="text-white/70 text-xs uppercase tracking-[0.1em] hover:text-[oklch(0.72_0.12_85)] transition-colors">Equipe</a>
              <a href="#localizacao" className="text-white/70 text-xs uppercase tracking-[0.1em] hover:text-[oklch(0.72_0.12_85)] transition-colors">Localização</a>
              <a href="#contato" className="text-white/70 text-xs uppercase tracking-[0.1em] hover:text-[oklch(0.72_0.12_85)] transition-colors">Contato</a>
            </nav>
          </div>

          {/* Contact */}
          <div className="text-center md:text-right">
            <p className="text-white/75 text-xs mb-1">(22) 99903-4185 | (22) 99803-4185</p>
            <p className="text-white/75 text-xs">nogueiradagamaassessoria@gmail.com</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-xs">
            &copy; {currentYear} Nogueira da Gama Assessoria Jurídica. Todos os direitos reservados.
          </p>
          <p className="text-white/60 text-xs">
            Daniel Teixeira Nogueira da Gama, OAB/RJ nº 140.068 — Itaperuna/RJ
          </p>
        </div>
      </div>
    </footer>
  );
}
