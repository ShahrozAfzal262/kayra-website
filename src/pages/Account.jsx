import { useState } from 'react'
import PageBanner from '../components/layout/PageBanner'
import { PAGE_IMAGES } from '../js/pages'
import { to } from '../js/paths'
import '../styles/Account.css'

function Account({ path }) {
  const [sent, setSent] = useState(false)

  return (
    <>
      <PageBanner path={path} image={PAGE_IMAGES.account} title="My Account" crumbs={[{ label: 'Account' }]} />
      <section className="account">
        <h2>Sign in</h2>
        <p>Track orders, save addresses and check out faster.</p>
        {sent ? (
          <p className="thanks">Customer accounts are coming soon. Meanwhile, <a href={to.info('contact')}>contact us</a> for any order help.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
            <label>Email<input type="email" required placeholder="you@example.com" /></label>
            <label>Password<input type="password" required placeholder="••••••••" /></label>
            <button className="btn btn-dark" type="submit">Sign In</button>
          </form>
        )}
      </section>
    </>
  )
}

export default Account
