import { Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import ArrivalForm from "./pages/ArrivalForm"
import DepartureForm from "./pages/DepartureForm"
import FeedbackWall from "./pages/FeedbackWall"

function App() {

  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/arrival" element={<ArrivalForm />} />

      <Route path="/departure" element={<DepartureForm />} />

      <Route path="/wall" element={<FeedbackWall />} />

    </Routes>
  )

}

export default App