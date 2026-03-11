import React from 'react'
import DoctorCard from '../components/DoctorCard/DoctorCard'

const page = () => {
  return( 
  <div>
    <h1>Медициналык борбор</h1>

    <DoctorCard
      id={1}
      name="Джон Смит"
      specialization="Кардиолог"
      image="https://via.placeholder.com/150"
    />

    <DoctorCard 
      id={2}
      name="Иван Иванов"
      specialization="Невролог"
      image="https://via.placeholder.com/150"
    />
  </div>    
  )
}

export default page