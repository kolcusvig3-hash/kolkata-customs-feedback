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
    <div className="min-h-screen bg-slate-50 relative flex flex-col">
      <Header />

      {/* FIXED CBIC LOGO: uses 'fixed' and 'h-screen' to span the entire background */}
      <div 
        className="fixed inset-0 z-0 opacity-10 pointer-events-none flex items-center justify-center"
      >
        <img src={CBICLogo} alt="CBIC Background" className="w-[80%] md:w-1/2 object-contain" />
      </div>

      <main className="flex-grow flex flex-col items-center justify-start md:justify-evenly py-6 md:py-10 z-10 px-4">
        
        {/* Row of Portraits: Grid optimized for 2x2 on mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 w-full max-w-6xl mb-8">
          {officials.map((person, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-2">
              <div className="w-28 h-36 md:w-40 md:h-52 overflow-hidden rounded-lg shadow-lg border-2 border-white bg-white">
                <img 
                  src={person.img} 
                  alt={person.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-h-[3rem]">
                <p className="font-bold text-slate-800 text-xs md:text-base leading-tight">
                  {person.name}
                </p>
                <p className="text-slate-600 text-[10px] md:text-sm">
                  {person.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Feedback Section */}
        <div className="text-center w-full space-y-8 md:space-y-12">
          <h2 className="text-3xl md:text-6xl font-extrabold text-slate-900 tracking-tight uppercase">
            Passenger Feedback
          </h2>

          {/* BUTTONS: Changed to 'flex-row' for mobile and reduced width/height for small screens */}
          <div className="flex flex-row justify-center items-center gap-3 md:gap-8 w-full">
            {/* Arrival Button */}
            <button
              onClick={() => navigate("/arrival")}
              className="group flex flex-col items-center justify-center bg-gradient-to-br from-green-400 to-green-600 text-white w-[45%] aspect-square md:w-64 md:h-64 rounded-xl md:rounded-2xl shadow-lg md:shadow-xl transition-all transform active:scale-95 p-3 md:p-6"
            >
              <img src={ArrivalImg} alt="Arrival Logo" className="w-12 h-12 md:w-24 md:h-24 mb-2 md:mb-4 object-contain" />
              <span className="text-sm md:text-2xl font-bold leading-tight">Arriving<br/>Passenger</span>
            </button>

            {/* Departure Button */}
            <button
              onClick={() => navigate("/departure")}
              className="group flex flex-col items-center justify-center bg-gradient-to-br from-orange-300 to-orange-500 text-white w-[45%] aspect-square md:w-64 md:h-64 rounded-xl md:rounded-2xl shadow-lg md:shadow-xl transition-all transform active:scale-95 p-3 md:p-6"
            >
              <img src={DepartureImg} alt="Departure Logo" className="w-12 h-12 md:w-24 md:h-24 mb-2 md:mb-4 object-contain" />
              <span className="text-sm md:text-2xl font-bold leading-tight">Departing<br/>Passenger</span>
            </button>
          </div>
        </div>
      </main>

      <footer className="py-4 text-center text-slate-400 text-[10px] md:text-sm z-10">
        Developed by - Shri Debjit Chakraborty, Preventive Officer
      </footer>
    </div>
  );
}

export default Home;