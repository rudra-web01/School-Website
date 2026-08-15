import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import './App.css'
import Home from './components/Home'
import AboutChairman from './components/AboutChairman'
import ContactUs from './components/ContactUs'
import SchoolLeadership from './components/SchoolLeadership'
import ScholasticHouses from './components/ScholasticHouses'
import Awards from './components/Awards'
import Media from './components/Media'
import ParentTestimonials from './components/ParentTestimonials'
import AdmissionCriteria from './components/AdmissionCriteria'
import SetupSchool from './components/SetupSchool'
import Careers from './components/Careers'
import Apply from './components/Apply'
import NewEnquiry from './components/NewEnquiry'
import AlreadyRegistered from './components/AlreadyRegistered'
import Values from './components/Values'
import Vision from './components/Vision'

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/contact-us",
    element: <ContactUs />
  },
  {
    path: "/chairman",
    element: <AboutChairman />
  },
  {
    path: "/leadership",
    element: <SchoolLeadership />
  },
  {
    path: "/houses",
    element: <ScholasticHouses />
  },
  {
    path: "/awards",
    element: <Awards />
  },
  {
    path: "/media",
    element: <Media />
  },
  {
    path: "/parent-testimonials",
    element: <ParentTestimonials />
  },
  {
    path: "/criteria",
    element: <AdmissionCriteria />
  },
  {
    path: "/setup-school",
    element: <SetupSchool />
  },
  {
    path: "/careers",
    element: <Careers />
  },
  {
    path: "/apply",
    element: <Apply />
  },
  {
    path: "/new-enquiry",
    element: <NewEnquiry />
  },
  {
    path: "/already-registered",
    element: <AlreadyRegistered />
  },
  {
    path: "/values",
    element: <Values />
  },
  {
    path: "/vision",
    element: <Vision />
  },
])

function App() {

  return (
    <div>
      <RouterProvider router = {appRouter} />
    </div>
  )
}

export default App
