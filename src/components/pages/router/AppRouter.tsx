import { BrowserRouter,Routes,Route } from "react-router-dom"
import Home from "../../pages/home/HomePage"
import DoctorDetail from "../../pages/doctorDetail/DoctorDetail"

const AppRouter = () => {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home/>} />

        <Route path="/doctor/:id" element={<DoctorDetail/>} />

      </Routes>

    </BrowserRouter>
  )
}

export default AppRouter