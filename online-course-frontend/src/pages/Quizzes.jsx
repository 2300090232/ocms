import React, {useState} from 'react'

const sampleQuiz = {
  title:'Sample Quiz - Java',
  questions:[
    {id:1, q:'What is JVM?', choices:['A type of coffee','Java Virtual Machine','Java Variable Model'], ans:1},
    {id:2, q:'Which is used to style web pages?', choices:['HTML','CSS','SQL'], ans:1}
  ]
}

export default function Quizzes(){
  const [answers, setAnswers] = useState({})
  const [score, setScore] = useState(null)

  const handleSelect = (qid, idx) => {
    setAnswers(prev=>({...prev, [qid]: idx}))
  }

  const handleSubmit = () => {
    let s=0
    sampleQuiz.questions.forEach(q=>{
      if(answers[q.id]===q.ans) s++
    })
    setScore(s)
  }

  return (
    <div>
      <h2>{sampleQuiz.title}</h2>
      {sampleQuiz.questions.map(q=>(
        <div key={q.id} className="card">
          <div><strong>{q.q}</strong></div>
          {q.choices.map((c,i)=>(
            <label key={i} style={{display:'block', marginTop:6}}>
              <input type="radio" name={'q'+q.id} onChange={()=>handleSelect(q.id,i)} /> {c}
            </label>
          ))}
        </div>
      ))}
      <button onClick={handleSubmit}>Submit Quiz</button>
      {score!==null && <div style={{marginTop:12}}>Score: {score} / {sampleQuiz.questions.length}</div>}
    </div>
  )
}
