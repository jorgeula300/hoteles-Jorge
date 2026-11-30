const AuthShell = ({ title, intro, children, footer }) => (
  <div className="mx-auto max-w-[460px] px-5 pt-12 md:pt-16">
    <div className="rounded-lg bg-white shadow-lift">
      <div className="airmail-strip rounded-t-lg" />
      <div className="p-7 md:p-9">
        <h1 className="text-[32px] font-bold leading-tight tracking-[-0.02em]">{title}</h1>
        {intro && <p className="mt-2 text-ink-soft">{intro}</p>}
        <div className="mt-7">{children}</div>
      </div>
    </div>
    {footer && <p className="mt-6 text-center text-[15px] text-ink-soft">{footer}</p>}
  </div>
)

export const Field = ({ label, error, children }) => (
  <label className="block">
    <span className="mb-1.5 block text-[15px] font-semibold">{label}</span>
    {children}
    {error && <span className="mt-1.5 block text-sm text-post" role="alert">{error}</span>}
  </label>
)

export default AuthShell
