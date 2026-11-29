'use client'

import Link from 'next/link'
import { FormEvent, useState } from 'react'
import { ArrowLeft, ArrowRight, LockKeyhole, Pin } from 'lucide-react'

export default function LoginPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="login-title">
        <Link href="/" className="auth-back"><ArrowLeft data-icon="inline-start" /> Back to board</Link>
        <div className="auth-brand"><span className="auth-brand-mark"><Pin /></span><span>PinBoard</span></div>
        <div className="auth-heading"><p className="auth-kicker">WELCOME BACK</p><h1 id="login-title">Pick up where you left off.</h1><p>Sign in to keep your boards, notes, and connections close at hand.</p></div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email address<input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
          <label htmlFor="password">Password<input id="password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required /></label>
          <div className="auth-form-row"><label className="remember"><input type="checkbox" name="remember" /> <span>Remember me</span></label><button type="button" className="text-link">Forgot password?</button></div>
          <button className="auth-submit" type="submit">Sign in <ArrowRight data-icon="inline-end" /></button>
        </form>
        {submitted && <p className="auth-notice" role="status">Authentication is ready to connect. Add an account integration to enable sign in.</p>}
        <p className="auth-switch">New to PinBoard? <Link href="/login">Create an account</Link></p>
        <p className="auth-security"><LockKeyhole data-icon="inline-start" /> Your workspace stays private.</p>
      </section>
    </main>
  )
}
