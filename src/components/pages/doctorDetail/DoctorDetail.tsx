 import { useParams } from "react-router-dom"
import { useEffect,useState } from "react"
import { Doctor } from "../../../data/doctors"
import { getDoctorById } from "../../../api/doctorApi"
import AppointmentForm from "../../../components/fromm/AppointmenFrom"
import scss from "./DoctorDetail.module.scss"

const DoctorDetail = () => {

  const {id} = useParams()

  const [doctor,setDoctor] = useState<Doctor | null>(null)

  useEffect(()=>{
    if(id){
      getDoctorById(Number(id)).then((res:any)=>{
        setDoctor(res.data)
      })
    }
  },[id])

  if(!doctor) return <p>Жүктөлүүдө...</p>

  return (
    <div className={scss.page}>

      <img src={doctor.image} alt={doctor.name}/>

      <h1>{doctor.name}</h1>

      <p>{doctor.description}</p>

      <p><b>Телефон:</b> {doctor.phone}</p>

      <p><b>Адрес:</b> {doctor.address}</p>

      <p><b>Жумуш убактысы:</b> {doctor.workTime}</p>

      <AppointmentForm/>

    </div>
  )
}

export default DoctorDetail