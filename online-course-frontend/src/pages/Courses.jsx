import React, {useState, useEffect} from 'react'

const sampleCourses = [
  {id:1, title:'Intro to Java', description:'Learn core Java and OOP.'},
  {id:2, title:'React for Beginners', description:'Build modern web apps with React.'},
  {id:3, title:'AWS Basics', description:'Intro to cloud computing and AWS.'},
]

export default function Courses(){
  const [courses, setCourses] = useState([])

  useEffect(()=>{
    const stored = JSON.parse(localStorage.getItem('ocms_courses') || 'null')
    if(stored) setCourses(stored)
    else {
      setCourses(sampleCourses)
      localStorage.setItem('ocms_courses', JSON.stringify(sampleCourses))
    }
  },[])

  const handleRegister = (c) => {
    const regs = JSON.parse(localStorage.getItem('ocms_regs')||'[]')
    if(regs.find(r=>r.courseId===c.id)) { alert('Already registered') ; return }
    regs.push({courseId:c.id, courseTitle:c.title, date: new Date().toLocaleString()})
    localStorage.setItem('ocms_regs', JSON.stringify(regs))
    alert('Registered for '+c.title)
  }

  return (
    <div>
      <h2>Courses</h2>
      <div className="grid">
        {courses.map(c=>(
          <div key={c.id} className="card">
            <h3>{c.title}</h3>
            <p className="muted">{c.description}</p>
            <button onClick={()=>handleRegister(c)}>Register</button>
          </div>
        ))}
      </div>
    </div>
  )
}
