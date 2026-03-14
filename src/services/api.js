export const ARRIVAL_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdoVGptLvWPqhQUhGG4l1gVXzU2k_4-eh1aHfjmK4-ufj065g/formResponse"
export const DEPARTURE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSchbVCcnhU5rmCBxMiCAVGSF1iNhmGUw98rnuASMCSIG7UK4Q/formResponse"

export const submitArrival = async(data)=>{

 const form = new FormData()

 form.append("entry.618234134",data.name)
 form.append("entry.1987589474",data.nationality)
 form.append("entry.481000207",data.phone)
 form.append("entry.104260597",data.passport)
 form.append("entry.1362802653",data.flight)
 form.append("entry.234806204",data.date)
 form.append("entry.488933425",data.signage)
 form.append("entry.1737642127",data.waitBaggage)
 form.append("entry.769999997",data.professionalism)
 form.append("entry.1889536509",data.channel)
 form.append("entry.1189881679",data.interactionType)
 form.append("entry.1971444102",data.feedback)

 await fetch(ARRIVAL_FORM_URL,{
  method:"POST",
  body:form,
  mode:"no-cors"
 })

}


export const submitDeparture = async(data)=>{

 const form = new FormData()

 form.append("entry.147375972",data.name)
 form.append("entry.1696992065",data.phone)
 form.append("entry.207918721",data.passport)
 form.append("entry.299973850",data.flight)
 form.append("entry.586320359",data.date)
 form.append("entry.1600558413",data.counterEase)
 form.append("entry.888376450",data.certification)
 form.append("entry.1690448000",data.professionalism)
 form.append("entry.935481604",data.interactionType)
 form.append("entry.1394850347",data.feedback)

 await fetch(DEPARTURE_FORM_URL,{
  method:"POST",
  body:form,
  mode:"no-cors"
 })

}