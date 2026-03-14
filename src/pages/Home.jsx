import { useNavigate } from "react-router-dom"
import Header from "../components/Header"

function Home(){

  const navigate = useNavigate()

  return(

    <div>

      <Header/>

      <div className="text-center mt-20">

        <h2 className="text-4xl font-bold mb-10">
          Passenger Feedback
        </h2>

        <div className="flex justify-center gap-10">

          <button
            onClick={()=>navigate("/arrival")}
            className="bg-blue-600 text-white p-6 rounded-xl text-xl"
          >
            Arriving Passenger
          </button>

          <button
            onClick={()=>navigate("/departure")}
            className="bg-green-600 text-white p-6 rounded-xl text-xl"
          >
            Departing Passenger
          </button>

        </div>

      </div>

    </div>

  )

}

export default Home