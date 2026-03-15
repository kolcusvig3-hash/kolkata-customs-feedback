import { useState } from "react"
import Header from "../components/Header"
import { submitDeparture } from "../services/api"

function DepartureForm(){

const [form,setForm] = useState({})

const handleChange=(e)=>{
setForm({...form,[e.target.name]:e.target.value})
}

const handleSubmit = async(e)=>{

e.preventDefault()

await submitDeparture(form)

alert("Feedback Submitted")

}

return(

<div>

<Header/>

<div className="max-w-2xl mx-auto mt-10">

<form onSubmit={handleSubmit} className="space-y-4">

<input name="name" placeholder="Full Name" required onChange={handleChange} className="border p-2 w-full"/>

<input name="phone" placeholder="Phone Number" required onChange={handleChange} className="border p-2 w-full"/>

<input name="passport" placeholder="Passport Number" required onChange={handleChange} className="border p-2 w-full"/>

<input name="flight" placeholder="Flight Number" required onChange={handleChange} className="border p-2 w-full"/>

<input type="date" name="date" required onChange={handleChange} className="border p-2 w-full"/>

<h3 className="font-bold">Service Ratings (1-5) - whereas 1 is poor and 5 is outstanding</h3>

<input type="number" min="1" max="5" name="counterEase" placeholder="Ease of Finding Customs Counter and interaction" onChange={handleChange} className="border p-2 w-full"/>

<input type="number" min="1" max="5" name="certification" placeholder="Efficiency of Currency/Export Certification" onChange={handleChange} className="border p-2 w-full"/>

<input type="number" min="1" max="5" name="professionalism" placeholder="Officer Professionalism" onChange={handleChange} className="border p-2 w-full"/>

<select name="interactionType" onChange={handleChange} className="border p-2 w-full">

<option value="">Nature of Interaction</option>

<option>Currency Declaration</option>

<option>Jewelry / Valuable Export</option>

<option>Other</option>

<option>None</option>
</select>

<textarea name="feedback" placeholder="Detailed Feedback" required onChange={handleChange} className="border p-2 w-full"/>

<button className="bg-green-600 text-white p-3 w-full rounded">
Submit Feedback
</button>

</form>

</div>
<footer className="py-4 text-center text-slate-400 text-[10px] md:text-sm z-10">
        Developed by - Shri Debjit Chakraborty, Preventive Officer
</footer>
</div>

)

}

export default DepartureForm