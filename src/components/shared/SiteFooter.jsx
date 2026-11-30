import Icon from './Icon'

const SiteFooter = () => (
  <footer className="mt-24 border-t border-line bg-white">
    <div className="mx-auto flex max-w-[1320px] flex-col gap-4 px-5 py-8 text-[15px] text-ink-soft md:flex-row md:items-center md:justify-between md:px-8">
      <p>
        <span className="font-semibold text-ink">Estadía</span> es una demo: hoteles, precios y reseñas son
        ficticios y todo se guarda en tu navegador.
      </p>
      <p className="flex items-center gap-4">
        <span>
          Diseño y desarrollo: <span className="font-semibold text-ink">Jorge Luis Sánchez Mendoza</span>
        </span>
        <a
          href="https://github.com/jorgeula300/hoteles-Jorge"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 font-semibold text-ink underline decoration-line hover:decoration-ink"
        >
          <Icon name="github" size={18} /> Código
        </a>
      </p>
    </div>
  </footer>
)

export default SiteFooter
