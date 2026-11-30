import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { signedOut } from '../../store/state/auth.slice'
import Icon from './Icon'

const navClass = ({ isActive }) =>
  `label !text-[14px] py-1 border-b-2 transition-colors ${
    isActive ? 'border-stamp text-white' : 'border-transparent text-white/75 hover:text-white'
  }`

const SiteHeader = () => {
  const [open, setOpen] = useState(false)
  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  const logout = () => {
    dispatch(signedOut())
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-30">
      <div className="bg-ink text-white">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 md:px-8">
          <Link to="/" className="flex items-center gap-2 text-[26px] font-bold tracking-[-0.02em]">
            <Icon name="envelope" size={24} className="text-stamp" />
            Estadía
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
            <NavLink to="/" end className={navClass}>Hoteles</NavLink>
            <NavLink to="/reservations" className={navClass}>Mis reservas</NavLink>
            {user ? (
              <div className="flex items-center gap-4 border-l border-white/20 pl-6">
                <span className="flex items-center gap-2 text-[15px] text-white/90">
                  <Icon name="user" size={18} />
                  {user.firstName}
                </span>
                <button onClick={logout} className="label !text-[14px] flex items-center gap-1.5 text-white/75 hover:text-white">
                  <Icon name="logout" size={17} /> Salir
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-primary !py-2 text-[15px]">Iniciar sesión</Link>
            )}
          </nav>

          <button
            className="-mr-2 rounded-md p-2 md:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </div>

        {open && (
          <nav aria-label="Principal" className="border-t border-white/15 px-5 pb-5 pt-2 md:hidden">
            <ul className="flex flex-col">
              <li><NavLink to="/" end className="block py-3 text-lg font-semibold">Hoteles</NavLink></li>
              <li><NavLink to="/reservations" className="block py-3 text-lg font-semibold">Mis reservas</NavLink></li>
              <li className="mt-2 border-t border-white/15 pt-4">
                {user ? (
                  <button onClick={logout} className="flex items-center gap-2 text-lg font-semibold">
                    <Icon name="logout" /> Salir ({user.firstName})
                  </button>
                ) : (
                  <Link to="/login" className="btn-primary w-full">Iniciar sesión</Link>
                )}
              </li>
            </ul>
          </nav>
        )}
      </div>
      <div className="airmail-strip" />
    </header>
  )
}

export default SiteHeader
