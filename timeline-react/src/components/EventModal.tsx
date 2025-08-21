import ReactDOM from "react-dom"

interface EventData {
  id: number
  title: string
  date: string
  description: string
}

interface Props {
  event: EventData
  onClose: () => void
}

function EventModal({ event, onClose }: Props) {
  return ReactDOM.createPortal(
    <div className="modal">
      <div className="modal-content">
        <h2>{event.title}</h2>
        <p>{event.date}</p>
        <p>{event.description}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body
  )
}

export default EventModal
