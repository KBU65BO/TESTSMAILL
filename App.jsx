import { Routes, Route } from 'react-router-dom'
import Topbar from './components/Topbar.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import Team from './pages/Team.jsx'
import Guarantee from './pages/Guarantee.jsx'
import Facility from './pages/Facility.jsx'
import Appointment from './pages/Appointment.jsx'
import Testimonials from './pages/Testimonials.jsx'
import Contact from './pages/Contact.jsx'
import MapPage from './pages/Map.jsx'
import GeneralDentistry from './pages/GeneralDentistry.jsx'
import Periodontics from './pages/Periodontics.jsx'
import Restoration from './pages/Restoration.jsx'
import Veneer from './pages/Veneer.jsx'
import Implant from './pages/Implant.jsx'
import AllOn4 from './pages/AllOn4.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App(){
  return (
    <div className="app">
      <Topbar />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/guarantee" element={<Guarantee />} />
          <Route path="/team" element={<Team />} />
          <Route path="/facility" element={<Facility />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/treatments/general-dentistry" element={<GeneralDentistry />} />
          <Route path="/treatments/periodontics" element={<Periodontics />} />
          <Route path="/treatments/restoration" element={<Restoration />} />
          <Route path="/treatments/veneer" element={<Veneer />} />
          <Route path="/treatments/implant" element={<Implant />} />
          <Route path="/treatments/all-on-4" element={<AllOn4 />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
