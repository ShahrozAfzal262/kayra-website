import Icon from '../ui/Icon'
import { FEATURES } from '../../js/home'
import '../../styles/Features.css'

function Features() {
  return (
    <section className="features">
      {FEATURES.map((f) => (
        <div className="feature" key={f.title}>
          <span className="feature-icon"><Icon name={f.icon} size={22} /></span>
          <div>
            <strong>{f.title}</strong>
            <small>{f.text}</small>
          </div>
        </div>
      ))}
    </section>
  )
}

export default Features
