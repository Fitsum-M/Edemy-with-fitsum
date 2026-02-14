import React from 'react'
import { Route, Routes, useMatch } from 'react-router-dom'

import Navbar from './components/student/Navbar.jsx'
import Loading from './components/student/Loading.jsx'

import Home from './page/student/Home.jsx'
import CourseList from './page/student/CourseList.jsx'
import CourseDetails from './page/student/CourseDetails.jsx'
import MyEnrollment from './page/student/MyEnrollment.jsx'
import Player from './page/student/Player.jsx'

import Educator from './page/educator/Educator.jsx'
import Dashboard from './page/educator/Dashboard.jsx'
import AddCourse from './page/educator/AddCourse.jsx'
import MyCourse from './page/educator/MyCourse.jsx'
import StudentsEnrolled from './page/educator/StudentsEnrolled.jsx'

const App = () => {
  const isEducatorRoute = useMatch('/educator/*')

  return (
    <div className='text-default min-h-screen bg-white'>
      {!isEducatorRoute && <Navbar />}

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/course-list' element={<CourseList />} />
        <Route path='/course-list/:input' element={<CourseList />} />
        <Route path='/course/:id' element={<CourseDetails />} />
        <Route path='/my-enrollments' element={<MyEnrollment />} />
        <Route path="/player" element={<Player />} />
        <Route path='/loading/:path' element={<Loading />} />

        <Route path='/educator' element={<Educator />}>
          <Route index element={<Dashboard />} />
          <Route path='add-course' element={<AddCourse />} />
          <Route path='my-courses' element={<MyCourse />} />
          <Route path='student-enrolled' element={<StudentsEnrolled />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
