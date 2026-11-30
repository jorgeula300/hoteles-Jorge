import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { DEMO_ACCOUNT, demoApi } from '../services/demoApi'
import { signedIn, signedOut } from '../store/state/auth.slice'
import AuthShell, { Field } from '../components/auth/AuthShell'
import Icon from '../components/shared/Icon'

const LoginPage = () => {
  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const [error, setError] = useState('')
  const notice = location.state?.registered

  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { email: location.state?.email ?? '', password: '' },
  })

  const submit = async (data) => {
    setError('')
    try {
      const loggedUser = await demoApi.login(data)
      dispatch(signedIn(loggedUser))
      navigate(location.state?.from ?? '/', { replace: true })
    } catch (err) {
      setError(err.message)
    }
  }

  const useDemo = () => {
    setValue('email', DEMO_ACCOUNT.email)
    setValue('password', DEMO_ACCOUNT.password)
    handleSubmit(submit)()
  }

  if (user) {
    return (
      <AuthShell title={`Hola, ${user.firstName}`} intro={`Sesión iniciada como ${user.email}.`}>
        <div className="flex flex-col gap-3">
          <Link to="/reservations" className="btn-ink">Ver mis reservas</Link>
          <button onClick={() => dispatch(signedOut())} className="btn-ghost">
            <Icon name="logout" size={18} /> Cerrar sesión
          </button>
        </div>
      </AuthShell>
    )
  }

  return (
    <AuthShell
      title="Inicia sesión"
      intro={location.state?.from ? 'Necesitas una cuenta para reservar.' : 'Gestiona tus reservas y deja reseñas.'}
      footer={<>¿No tienes cuenta? <Link to="/register" state={location.state} className="font-semibold text-ink underline decoration-line hover:decoration-ink">Regístrate</Link></>}
    >
      {notice && (
        <p className="mb-5 flex items-center gap-2 rounded-md bg-seal-tint px-3 py-2.5 text-[15px] text-seal" role="status">
          <Icon name="check" size={18} /> Cuenta creada. Ya puedes iniciar sesión.
        </p>
      )}

      <button type="button" onClick={useDemo} disabled={isSubmitting} className="btn-ghost w-full border-dashed !border-ink-soft/50">
        Entrar con la cuenta demo
      </button>
      <p className="mt-2 text-center text-sm text-ink-soft">
        {DEMO_ACCOUNT.email} · {DEMO_ACCOUNT.password}
      </p>

      <div className="my-6 flex items-center gap-3 text-sm text-ink-soft">
        <span className="h-px flex-1 bg-line" /> o con tu correo <span className="h-px flex-1 bg-line" />
      </div>

      <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
        <Field label="Correo" error={errors.email && 'Escribe tu correo.'}>
          <input type="email" autoComplete="email" className="field" aria-invalid={errors.email ? 'true' : 'false'} {...register('email', { required: true })} />
        </Field>
        <Field label="Contraseña" error={errors.password && 'Escribe tu contraseña.'}>
          <input type="password" autoComplete="current-password" className="field" aria-invalid={errors.password ? 'true' : 'false'} {...register('password', { required: true })} />
        </Field>
        {error && <p className="rounded-md bg-post-tint px-3 py-2.5 text-[15px] text-post" role="alert">{error}</p>}
        <button className="btn-primary w-full !py-3" disabled={isSubmitting}>
          {isSubmitting ? 'Entrando…' : 'Iniciar sesión'}
        </button>
      </form>
    </AuthShell>
  )
}

export default LoginPage
