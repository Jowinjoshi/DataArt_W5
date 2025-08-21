interface EventData {
  id: number
  title: string
  date: string
  description: string
}

interface Props {
  event: EventData
  onSelect: (e: EventData) => void
}

function EventMarker({ event, onSelect }: Props) {
  return (
    <div className="event-marker" onClick={() => onSelect(event)}>
      {event.title} ({event.date})
    </div>
  )
}

export default EventMarker
