
import axios from "axios"
import { doctors } from "../data/doctors"

export const getDoctors = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: doctors })
    }, 500)
  })
}

export const getDoctorById = async (id: number) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: doctors.find((doc) => doc.id === id)
      })
    }, 500)
  })
}