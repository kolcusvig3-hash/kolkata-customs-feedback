function FeedbackCard({feedback}){

  return(

    <div className="bg-white shadow-lg rounded-xl p-8 text-xl max-w-3xl mx-auto">

      <p className="mb-4">
        "{feedback.comments}"
      </p>

      <p className="font-semibold text-right">
        — {feedback.name}
      </p>

    </div>

  )

}

export default FeedbackCard