import React from 'react'
import "./Student.css"
import StudentData from "./StudentData";

const Student = (props) => {
  return (
    <div className='container'>
      <StudentData
      name="sakshi"
      rollNo="1"
      department="CSE"
      semester="1"
        />

       <StudentData
       name="Aarav Sharma"
       rollNo="CS101"
       department="Computer Science"
      semester="5"
       />

<StudentData
  name="Diya Patel"
  rollNo="CS102"
  department="Information Technology"
  semester="3"
/>

<StudentData
  name="Vivaan Singh"
  rollNo="CS103"
  department="Electronics"
  semester="7"
/>

<StudentData
  name="Ananya Gupta"
  rollNo="CS104"
  department="Mechanical"
  semester="2"
/>

<StudentData
  name="Aditya Verma"
  rollNo="CS105"
  department="Civil"
  semester="6"
/>

<StudentData
  name="Ishita Joshi"
  rollNo="CS106"
  department="Computer Science"
  semester="4"
/>
    </div>
  )
}

export default Student