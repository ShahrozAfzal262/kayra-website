import '../../styles/Toast.css'

// Small message that slides up from the bottom, e.g. "Added to your bag"
function Toast({ message }) {
  return (
    <div className={message ? 'toast show' : 'toast'} role="status">
      {message}
    </div>
  )
}

export default Toast
