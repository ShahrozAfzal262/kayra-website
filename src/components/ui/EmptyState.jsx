import '../../styles/EmptyState.css'

// Centered message with a call to action, for empty bags, wishlists and searches
function EmptyState({ title, text, children }) {
  return (
    <div className="empty">
      <h2>{title}</h2>
      <p>{text}</p>
      {children}
    </div>
  )
}

export default EmptyState
