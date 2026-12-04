import { to } from '../../js/paths'
import '../../styles/Footer.css'

const YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <a href={to.home} className="logo">KAYRA</a>
        <p>Modern ethnic wear crafted with love — for every celebration and every day in between.</p>
      </div>
      <div>
        <h4>Shop</h4>
        <a href={to.shop('new-arrivals')}>New Arrivals</a>
        <a href={to.shop('bridal')}>Bridal</a>
        <a href={to.shop('formals')}>Formals</a>
        <a href={to.shop('pret')}>Pret</a>
        <a href={to.shop('sale')}>Sale</a>
      </div>
      <div>
        <h4>Help</h4>
        <a href={to.info('shipping')}>Shipping</a>
        <a href={to.info('returns')}>Returns &amp; Exchange</a>
        <a href={to.info('size-guide')}>Size Guide</a>
        <a href={to.info('contact')}>Contact Us</a>
      </div>
      <div>
        <h4>Follow</h4>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
        <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer">TikTok</a>
        <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest</a>
      </div>
      <p className="copy">© {YEAR} KAYRA. All rights reserved.</p>
    </footer>
  )
}

export default Footer
