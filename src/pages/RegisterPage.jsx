import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { demoApi } from '../services/demoApi'
import AuthShell, { Field } from '../components/auth/AuthShell'

const RegisterPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  const submit = async (data) => {
    setError('')
    try {
      const user = await demoApi.register(data)
      navigate('/login', { state: { ...location.state, registered: true, email: user.email } })
    } catch (err) {
      setError(err.message)
    }
  }

  const invalid = (name) => (errors[name] ? 'true' : 'false')

  return (
    <AuthShell
      title="Crea tu cuenta"
      intro="Es una demo: la cuenta solo existe en este navegador."
      footer={<>¿Ya tienes cuenta? <Link to="/login" state={location.state} className="font-semibold text-ink underline decoration-line hover:decoration-ink">Inicia sesión</Link></>}
    >
      <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nombre" error={errors.firstName && 'Escribe tu nombre.'}>
            <input autoComplete="given-name" className="field" aria-invalid={invalid('firstName')} {...register('firstName', { required: true, validate: (v) => v.trim() !== '' })} />
          </Field>
          <Field label="Apellido" error={errors.lastName && 'Escribe tu apellido.'}>
            <input autoComplete="family-name" className="field" aria-invalid={invalid('lastName')} {...register('lastName', { required: true, validate: (v) => v.trim() !== '' })} />
          </Field>
        </div>
        <Field label="Correo" error={errors.email && 'Escribe un correo válido, como nombre@correo.com.'}>
          <input type="email" autoComplete="email" className="field" aria-invalid={invalid('email')} {...register('email', { required: true, pattern: /^\S+@\S+\.\S+$/ })} />
        </Field>
        <Field label="Contraseña" error={errors.password && 'Usa al menos 6 caracteres.'}>
          <input type="password" autoComplete="new-password" className="field" aria-invalid={invalid('password')} {...register('password', { required: true, minLength: 6 })} />
        </Field>
        {error && <p className="rounded-md bg-post-tint px-3 py-2.5 text-[15px] text-post" role="alert">{error}</p>}
        <button className="btn-primary w-full !py-3" disabled={isSubmitting}>
          {isSubmitting ? 'Creando cuenta…' : 'Crear cuenta'}
        </button>
      </form>
    </AuthShell>
  )
}

export default RegisterPage
