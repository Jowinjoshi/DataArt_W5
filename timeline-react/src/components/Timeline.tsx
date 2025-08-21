import EventMarker from "./EventMarker"

interface EventData {
  id: number
  title: string
  date: string
  description: string
}

interface Props {
  events: EventData[]
  onSelect: (e: EventData) => void
}

function Timeline({ events, onSelect }: Props) {
  return (
    <section className="timeline">
      {events.map(event => (
        <EventMarker key={event.id} event={event} onSelect={onSelect} />
      ))}
    </section>
  )
}

export default Timeline
