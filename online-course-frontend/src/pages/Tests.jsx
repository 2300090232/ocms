import React, {useState} from 'react'

const sampleTests = [
  {id:1, title:'Java Basics Test', total:10},
  {id:2, title:'React Fundamentals Test', total:8},
]

export default function Tests(){
  const [tests] = useState(sampleTests)
  const [taking, setTaking] = useState(null)

  return (
    <div>
      <h2>Tests</h2>
      {!taking ? (
        <div className="grid">
          {tests.map(t=>(
            <div key={t.id} className="card">
              <h4>{t.title}</h4>
              <p className="muted">Questions: {t.total}</p>
              <button onClick={()=>setTaking(t)}>Start Test</button>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <h3>Taking: {taking.title}</h3>
          <p className="muted">This demo doesn't include full question flow. Use Quizzes for interactive sample.</p>
          <button onClick={()=>setTaking(null)}>Back to Tests</button>
        </div>
      )}
    </div>
  )
}
