import React from 'react'

const StudentData = (props) => {
  return (
    <div className='StudentData'>
     <h2> Student Data</h2>
          <p>student name: {props.name}</p>
          <p>Roll No.: {props.rollNo}</p>
          <p>Department: {props.department}</p>
          <p>semester: {props.semester}</p> 
   </div>
  )
}

export default StudentData