import { useState } from 'react'
import Icon from '../shared/Icon'

const Gallery = ({ images, name }) => {
  const [index, setIndex] = useState(0)
  const last = images.length - 1
  const go = (next) => setIndex((next + images.length) % images.length)

  return (
    <div>
      <div className="stamp"><div className="stamp-paper">
        <img
          key={images[index].id}
          src={images[index].url}
          alt={`${name}, foto ${index + 1} de ${images.length}`}
          className="aspect-[4/3] w-full animate-[fade_400ms_ease-out] object-cover"
        />
        {last > 0 && (
          <>
            <button
              onClick={() => go(index - 1)}
              aria-label="Foto anterior"
              className="absolute left-5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-ink shadow-card hover:bg-white"
            >
              <Icon name="left" />
            </button>
            <button
              onClick={() => go(index + 1)}
              aria-label="Foto siguiente"
              className="absolute right-5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-ink shadow-card hover:bg-white"
            >
              <Icon name="right" />
            </button>
            <span className="label absolute bottom-5 right-5 rounded bg-ink/85 px-2 py-0.5 text-white tabular-nums">
              {index + 1} / {images.length}
            </span>
          </>
        )}
      </div></div>
      {last > 0 && (
        <div className="mt-3 flex gap-3">
          {images.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setIndex(i)}
              aria-label={`Ver foto ${i + 1}`}
              aria-current={i === index}
              className={`w-24 overflow-hidden rounded border-2 transition-[border-color,opacity] ${
                i === index ? 'border-ink' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <img src={img.url.replace('w=1200', 'w=200')} alt="" className="aspect-[4/3] w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default Gallery
