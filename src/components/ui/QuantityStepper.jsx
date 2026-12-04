import '../../styles/QuantityStepper.css'

// − 1 + control. `min` is the lowest value the minus button can reach.
function QuantityStepper({ value, onChange, min = 1 }) {
  return (
    <div className="stepper">
      <button onClick={() => onChange(Math.max(min, value - 1))} aria-label="Decrease quantity">−</button>
      <span>{value}</span>
      <button onClick={() => onChange(value + 1)} aria-label="Increase quantity">+</button>
    </div>
  )
}

export default QuantityStepper
