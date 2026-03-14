function Rating({label, value, setValue}) {

  return (

    <div className="mb-4">

      <p className="font-semibold">{label}</p>

      <div className="flex gap-2 mt-2">

        {[1,2,3,4,5].map((num)=>(
          <button
            key={num}
            onClick={()=>setValue(num)}
            className={`px-4 py-2 border rounded 
            ${value===num ? "bg-blue-600 text-white":""}`}
          >
            {num}
          </button>
        ))}

      </div>

    </div>

  )

}

export default Rating