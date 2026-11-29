import Link from 'next/link'
import { ArrowLeft, LogOut, Pin } from 'lucide-react'

export default function LogoutPage() {
  return (
    <main className="auth-page">
      <section className="auth-card logout-card" aria-labelledby="logout-title">
        <Link href="/" className="auth-back"><ArrowLeft data-icon="inline-start" /> Back to board</Link>
        <div className="auth-brand"><span className="auth-brand-mark"><Pin /></span><span>PinBoard</span></div>
        <div className="logout-icon"><LogOut /></div>
        <div className="auth-heading"><p className="auth-kicker">SEE YOU SOON</p><h1 id="logout-title">Ready to step away?</h1><p>You&apos;ll be signed out of this PinBoard workspace.</p></div>
        <Link className="auth-submit auth-submit-link" href="/">Log out <LogOut data-icon="inline-end" /></Link>
        <Link className="auth-cancel" href="/">Cancel and return to board</Link>
      </section>
    </main>
  )
}
