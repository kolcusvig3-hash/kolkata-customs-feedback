import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

// Import assets from src/assets
import CBICLogo from "../assets/CBIC.png";
import PMImg from "../assets/PM.jpg";
import FMImg from "../assets/FM.png";
import CCImg from "../assets/CC.png";
import PCImg from "../assets/PC.png";
import ArrivalImg from "../assets/arrival.png";   
import DepartureImg from "../assets/departure.png"; 

function Home() {
  const navigate = useNavigate();

  const officials = [
    { name: "Shri Narendra Modi", title: "Hon'ble Prime Minister", img: PMImg },
    { name: "Smt. Nirmala Sitharaman", title: "Hon'ble Finance Minister", img: FMImg },
    { name: "Shri Ramavath Srinivasa Naik", title: "Chief Commissioner", img: CCImg },
    { name: "Shri Vinayak Azad", title: "Principal Commissioner", img: PCImg },
  ];

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden flex flex-col">
      <Header />

      {/* Transparent CBIC Background Logo - Opacity increased to 10%  */}
      <div 
        className="absolute inset-0 z-0 opacity-10 pointer-events-none flex items-center justify-center"
        style={{ marginTop: '80px' }}
      >
        <img src={CBICLogo} alt="CBIC Background" className="w-1/2 object-contain" />
      </div>

      <main className="flex-grow flex flex-col items-center justify-evenly py-10 z-10">
        
        {/* Row of Portraits  */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-4 w-full max-w-6xl">
          {officials.map((person, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-3">
              <div className="w-32 h-40 md:w-40 md:h-52 overflow-hidden rounded-lg shadow-lg border-2 border-white bg-white">
                <img 
                  src={person.img} 
                  alt={person.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm md:text-base leading-tight">
                  {person.name}
                </p>
                <p className="text-slate-600 text-xs md:text-sm">
                  {person.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Feedback Section */}
        <div className="text-center space-y-12">
          <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight uppercase">
            Passenger Feedback
          </h2>

          <div className="flex flex-col md:flex-row justify-center gap-8 px-6">
            {/* Arrival Button - Light Green Gradient  */}
            <button
              onClick={() => navigate("/arrival")}
              className="group flex flex-col items-center justify-center bg-gradient-to-br from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white w-64 h-64 rounded-2xl shadow-xl transition-all transform hover:scale-105 active:scale-95 p-6"
            >
              <img src={ArrivalImg} alt="Arrival Logo" className="w-24 h-24 mb-4 object-contain" />
              <span className="text-2xl font-bold">Arriving<br/>Passenger</span>
            </button>

            {/* Departure Button - Light Orange Gradient  */}
            <button
              onClick={() => navigate("/departure")}
              className="group flex flex-col items-center justify-center bg-gradient-to-br from-orange-300 to-orange-500 hover:from-orange-400 hover:to-orange-600 text-white w-64 h-64 rounded-2xl shadow-xl transition-all transform hover:scale-105 active:scale-95 p-6"
            >
              <img src={DepartureImg} alt="Departure Logo" className="w-24 h-24 mb-4 object-contain" />
              <span className="text-2xl font-bold">Departing<br/>Passenger</span>
            </button>
          </div>
        </div>
      </main>

      <footer className="py-6 text-center text-slate-400 text-sm">
        Developed by - Shri Debjit Chakraborty, Preventive Officer
      </footer>
    </div>
  );
}

export default Home;