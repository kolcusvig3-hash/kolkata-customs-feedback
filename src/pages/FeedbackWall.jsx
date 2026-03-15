import { useEffect, useState } from "react"

const ARRIVAL_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vR5Pt1wqKwJffyYsnbkljLLDwaF5TsqDpqBAlnd-sNzyn8hjT8mgVPNlVbDSrR2HX1sotDL_tZGuhf4/pub?gid=1415376317&single=true&output=csv"
const DEPARTURE_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vR5Pt1wqKwJffyYsnbkljLLDwaF5TsqDpqBAlnd-sNzyn8hjT8mgVPNlVbDSrR2HX1sotDL_tZGuhf4/pub?gid=270462106&single=true&output=csv"

export default function FeedbackWall() {
  const [feedback, setFeedback] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)

  const parseCSV = (text) => {
    // Basic CSV split - handles simple rows
    return text.trim().split("\n").map(r => r.split(","))
  }

  const loadAllData = async () => {
    try {
      const [resArr, resDep] = await Promise.all([fetch(ARRIVAL_URL), fetch(DEPARTURE_URL)])
      const textArr = await resArr.text()
      const textDep = await resDep.text()

      const rowsArr = parseCSV(textArr).slice(1) // [cite: 7]
      const rowsDep = parseCSV(textDep).slice(1) // [cite: 30]

      // Filter and Take latest 10 Approved from Arrival [cite: 18, 29]
      const arrivalParsed = rowsArr
        .filter(r => r[13]?.trim().toUpperCase() === "Y")
        .slice(-10) 
        .map(r => ({
          name: r[1],
          comment: r[12],
          rating: ((Number(r[7] || 0) + Number(r[8] || 0) + Number(r[9] || 0)) / 3).toFixed(1),
          type: "Arrival"
        }))

      // Filter and Take latest 10 Approved from Departure [cite: 40, 50]
      const departureParsed = rowsDep
        .filter(r => r[11]?.trim().toUpperCase() === "Y")
        .slice(-10)
        .map(r => ({
          name: r[1],
          comment: r[9],
          rating: ((Number(r[5] || 0) + Number(r[6] || 0) + Number(r[7] || 0)) / 3).toFixed(1),
          type: "Departure"
        }))

      // Combine both lists (Should result in 20 items if 10+10 approved)
      const combined = [...arrivalParsed, ...departureParsed]
      
      if (combined.length > 0) {
        setFeedback(combined)
      }
    } catch (e) {
      console.error("Fetch error", e)
    }
  }

  // Fetch from Sheets every 60 seconds
  useEffect(() => {
    loadAllData()
    const interval = setInterval(loadAllData, 60000)
    return () => clearInterval(interval)
  }, [])

  // DISPLAY TIMER: Rotate every 4 seconds
  useEffect(() => {
    if (feedback.length > 0) {
      const timer = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % feedback.length)
      }, 4000) 
      return () => clearInterval(timer)
    }
  }, [feedback])

  const renderStars = (rating) => "⭐".repeat(Math.round(rating))

  if (feedback.length === 0) return <div style={{padding: "50px", textAlign: "center", color: "white"}}>Awaiting Approved Feedback...</div>

  const f = feedback[currentIndex]

return (
    <div style={{
      padding: "10px", 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center",
      minHeight: "100vh",
      backgroundColor: "#001f3f", 
      color: "white",
      fontFamily: "sans-serif",
      overflow: "hidden" // Prevents body scroll on TV/Mobile
    }}>
      <div style={{
        width: "95%",
        maxWidth: "1100px",
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        padding: "clamp(20px, 5vw, 60px)", // Dynamic padding
        borderRadius: "30px",
        border: "2px solid #0074D9",
        textAlign: "center",
        boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
        wordWrap: "break-word", // Ensures text stays inside
        overflowWrap: "break-word"
      }}>
        <h3 style={{
          color: "#7FDBFF", 
          marginBottom: "15px", 
          textTransform: "uppercase", 
          letterSpacing: "2px",
          fontSize: "clamp(1rem, 2vw, 1.5rem)" // Responsive subtitle
        }}>
            {f.type} Passenger Feedback
        </h3>
        
        <h1 style={{
          fontSize: "clamp(2.5rem, 8vw, 5rem)", // Responsive Name
          margin: "10px 0", 
          fontWeight: "800",
          lineHeight: "1.1"
        }}>
          {f.name}
        </h1>
        
        <p style={{
          fontSize: "clamp(1.5rem, 5vw, 3rem)", // Responsive Comment
          lineHeight: "1.4", 
          margin: "30px 0", 
          minHeight: "120px", 
          fontStyle: "italic",
          color: "#dddddd"
        }}>
          "{f.comment}"
        </p>

        <div style={{fontSize: "clamp(1.5rem, 4vw, 2.5rem)"}}>
            {renderStars(f.rating)} 
            <span style={{opacity: 0.7, fontSize: "clamp(1rem, 2vw, 1.5rem)", marginLeft: "10px"}}>
              ({f.rating}/5)
            </span>
        </div>
      </div>

      <div style={{marginTop: "30px", fontSize: "clamp(0.8rem, 2vw, 1.2rem)", opacity: 0.6}}>
        Displaying Approved Comment {currentIndex + 1} of {feedback.length}
      </div>
      
      <footer style={{
        position: "fixed",
        bottom: "10px",
        width: "100%",
        textAlign: "center",
        fontSize: "clamp(0.6rem, 1.5vw, 0.9rem)",
        opacity: 0.5,
        color: "#ccc"
      }}>
        Developed by - Shri Debjit Chakraborty, Preventive Officer
      </footer>
    </div>
  )
}