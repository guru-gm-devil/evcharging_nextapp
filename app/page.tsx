import Navbar from "../components/stationcard"
import stations from "../data/stations"
export default function Home() {
  return (
    <div>

      <Navbar />

      <main className="p-10 text-center">
        <h1 className="text-4xl font-bold">
          Smart EV Charging Dashboard ⚡
        </h1>

        <p className="mt-4">
          Monitor and find EV charging stations easily.
        </p>
      </main>

    </div>
  )
}