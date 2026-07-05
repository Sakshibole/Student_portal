import React from 'react'

const TeacherData = (props) => {
  return (
    <div className='TeacherData'>
     <h2> Teacher Data</h2>
          <p>Teacher name: {props.name}</p>
          <p> employee ID: {props.empID}</p>
          <p>Department: {props.department}</p>
          <p>Experience: {props.experience}</p> 
   </div>
  )
}

export default TeacherData