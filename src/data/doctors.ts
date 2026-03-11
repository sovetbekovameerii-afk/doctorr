export interface Doctor {
  id: number
  name: string
  specialization: string
  phone: string
  address: string
  workTime: string
  image: string
  description: string
}

export const doctors: Doctor[] = [
  {
    id: 1,
    name: "Хирург",
    specialization: "Хирургия",
    phone: "+996 700 123 456",
    address: "Бишкек, Чуй 120",
    workTime: "09:00 - 17:00",
    image: "https://cdn-icons-png.flaticon.com/512/3774/3774299.png",
    description: "Хирург операция аркылуу дарылоочу адис."
  },
  {
    id: 2,
    name: "Кардиолог",
    specialization: "Жүрөк врачы",
    phone: "+996 555 987 654",
    address: "Бишкек, Манас 45",
    workTime: "10:00 - 18:00",
    image: "https://cdn-icons-png.flaticon.com/512/3774/3774299.png",
    description: "Кардиолог жүрөк ооруларын дарылоо менен алектенет."
  },
  {
    id: 3,
    name: "Педиатр",
    specialization: "Балдар врачы",
    phone: "+996 777 333 222",
    address: "Бишкек, Киевская 22",
    workTime: "08:00 - 16:00",
    image: "https://cdn-icons-png.flaticon.com/512/3774/3774299.png",
    description: "Педиатр балдардын ден соолугун текшерет."
  },
  {
    id: 4,
    name: "Невролог",
    specialization: "Нерв системасы",
    phone: "+996 701 555 222",
    address: "Бишкек, Токтогул 80",
    workTime: "09:00 - 17:00",
    image: "https://cdn-icons-png.flaticon.com/512/3774/3774299.png",
    description: "Невролог нерв системасынын ооруларын дарылоо менен алектенет."
  }
]