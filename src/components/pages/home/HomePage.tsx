import { useEffect, useState } from "react"
import { Doctor } from "../../../data/doctors"
import { getDoctors } from "../../../api/doctorApi"
import DoctorCard from "../../../components/DoctorCard/DoctorCard"
import Search from "../../../components/Search/Search"
import scss from "./HomePage.module.scss"

const Home = () => {

  const [doctors,setDoctors] = useState<Doctor[]>([])
  const [search,setSearch] = useState("")

  useEffect(()=>{
    getDoctors().then((res:any)=>{
      setDoctors(res.data)
    })
  },[])

  const filteredDoctors = doctors.filter((doctor)=>
    doctor.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className={scss.container}>

      <h1>Медициналык борбор</h1>

      <Search value={search} onChange={setSearch}/>

      <div className={scss.grid}>
        {filteredDoctors.map((doctor)=>(
          <DoctorCard
            key={doctor.id}
            id={doctor.id}
            name={doctor.name}
            specialization={doctor.specialization}
            image={doctor.image}
          />
        ))}
      </div>

    </div>
  )
}

export default Home