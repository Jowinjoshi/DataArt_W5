import { useState } from "react"
import Header from "./components/Header"
import Timeline from "./components/Timeline"
import EventModal from "./components/EventModal"
import FilterPanel from "./components/FilterPanel"
import "./styles.css"

interface EventData {
  id: number
  title: string
  date: string
  description: string
}

const sampleEvents: EventData[] = [
  { id: 1, title: "Event One", date: "2023-01-01", description: "Details about event one" },
  { id: 2, title: "Event Two", date: "2023-06-15", description: "Details about event two" },
  { id: 3, title: "Event Three", date: "2024-03-20", description: "Details about event three" }
]

function App() {
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null)

  return (
    <div>
      <Header />
      <FilterPanel />
      <Timeline events={sampleEvents} onSelect={setSelectedEvent} />
      {selectedEvent && (
        <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
    </div>
  )
}

export default App
