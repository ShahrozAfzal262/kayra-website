import Icon from '../ui/Icon'
import { to } from '../../js/paths'
import '../../styles/TopBar.css'

function TopBar() {
  return (
    <div className="topbar">
      <a href={to.info('contact')} className="contact-pill"><Icon name="mail" size={14} /> Contact Us</a>
      <span>Free shipping on orders above Rs. 9,999</span>
    </div>
  )
}

export default TopBar
