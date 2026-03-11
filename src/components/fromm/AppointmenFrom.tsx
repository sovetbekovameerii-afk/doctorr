import { useState } from "react"
import axios from "axios"
import styles from "./AppointmentForm.module.scss"

interface FormData {
  name: string
  phone: string
  date: string
}

const AppointmentForm = () => {

  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    date: ""
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault()

    try {

      await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        formData
      )

      alert("Запись ийгиликтүү жөнөтүлдү")

      setFormData({
        name: "",
        phone: "",
        date: ""
      })

    } catch (error) {
      console.error(error)
      alert("Ката кетти")
    }
  }

  return (

    <form
      className={styles.form}
      onSubmit={handleSubmit}
    >

      <h3>Кабыл алууга жазылуу</h3>

      <input
        type="text"
        name="name"
        placeholder="Атыңыз"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="tel"
        name="phone"
        placeholder="Телефон номер"
        value={formData.phone}
        onChange={handleChange}
        required
      />

      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        required
      />

      <button type="submit">
        Записаться
      </button>

    </form>

  )
}

export default AppointmentForm