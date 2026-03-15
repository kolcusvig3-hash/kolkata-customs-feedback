import { useState } from "react"
import Header from "../components/Header"
import { countries } from "../data/countries"
import { submitArrival } from "../services/api"

function ArrivalForm(){

const [form,setForm] = useState({})

const handleChange=(e)=>{
 setForm({...form,[e.target.name]:e.target.value})
}

const handleSubmit=async(e)=>{
 e.preventDefault()
 await submitArrival(form)
 alert("Feedback Submitted")
}

return(

<div>

<Header/>

<div className="max-w-2xl mx-auto mt-10">

<form onSubmit={handleSubmit} className="space-y-4">

<input name="name" placeholder="Full Name" required onChange={handleChange} className="border p-2 w-full"/>

<select name="nationality" required onChange={handleChange} className="border p-2 w-full">

<option value="">Select Nationality</option>

{countries.map((c)=>(
<option key={c}>{c}</option>
))}

</select>

<input name="phone" placeholder="Phone Number" required onChange={handleChange} className="border p-2 w-full"/>

<input name="passport" placeholder="Passport Number" required onChange={handleChange} className="border p-2 w-full"/>

<input name="flight" placeholder="Flight Number" required onChange={handleChange} className="border p-2 w-full"/>

<input type="date" name="date" required onChange={handleChange} className="border p-2 w-full"/>

<h3 className="font-bold">Service Ratings (1-5)- whereas 1 is poor and 5 is outstanding</h3>

<input type="number" min="1" max="5" name="signage" placeholder="Clarity of Signage - Was it easy to find the Red/Green channels?" onChange={handleChange} className="border p-2 w-full"/>

<input type="number" min="1" max="5" name="waitBaggage" placeholder="Wait Time at Baggage Belt" onChange={handleChange} className="border p-2 w-full"/>

<input type="number" min="1" max="5" name="professionalism" placeholder="Professionalism of Officer" onChange={handleChange} className="border p-2 w-full"/>

<select name="channel" onChange={handleChange} className="border p-2 w-full">
<option value="">Channel Chosen</option>
<option>Red</option>
<option>Green</option>
</select>

<select name="interactionType" onChange={handleChange} className="border p-2 w-full">
<option value="">Nature of Interaction</option>
<option>Routine Check</option>
<option>Duty Payment</option>
<option>Gold Declaration</option>
<option>General Questioning</option>
<option>Other</option>
<option>None</option>
</select>

<textarea name="feedback" placeholder="Detailed Feedback" required onChange={handleChange} className="border p-2 w-full"/>

<button className="bg-blue-600 text-white p-3 w-full rounded">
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

export default ArrivalForm