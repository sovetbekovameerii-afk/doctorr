import { Link } from "react-router-dom"
import scss from "./DoctorCard.module.scss"

interface Props {
  id: number
  name: string
  specialization: string
  image: string
}

const DoctorCard = ({ id, name, specialization, image }: Props) => {
  return (
    <div className={scss.card}>
      <img src={image} alt={name} />

      <h2>{name}</h2>

      <p>{specialization}</p>

      <Link to={`/doctor/${id}`}>
        Толук маалымат
      </Link>
    </div>
  )
}

export default DoctorCard