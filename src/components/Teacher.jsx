import React from 'react'
import TeacherData from './TeacherData'
import "./Teacher.css"

const Teacher = (props) => {
  return (
    <div className='teacher-container'>
      <TeacherData
  name="Sakshi Bole"
  empID="T101"
  department="Computer Science"
  experience="2 Years"
/>

<TeacherData
  name="Rahul Sharma"
  empID="T102"
  department="Information Technology"
  experience="5 Years"
/>

<TeacherData
  name="Priya Patil"
  empID="T103"
  department="Electronics"
  experience="4 Years"
/>

<TeacherData
  name="Amit Verma"
  empID="T104"
  department="Mechanical"
  experience="8 Years"
/>

<TeacherData
  name="Neha Joshi"
  empID="T105"
  department="Civil"
  experience="6 Years"
/>

<TeacherData
  name="Rohan Kulkarni"
  empID="T106"
  department="Artificial Intelligence"
  experience="3 Years"
/>
    </div>
  )
}

export default Teacher