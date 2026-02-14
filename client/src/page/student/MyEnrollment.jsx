import React from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../../components/student/Footer'

const MyEnrollment = () => {
  const navigate = useNavigate()

  // Expanded mock data to fill the space
  const enrolledCourses = [
    { id: 1, title: 'React Web Development', duration: '12h 30m', completed: '8/12', status: 'In Progress' },
    { id: 2, title: 'Tailwind CSS Mastery', duration: '05h 45m', completed: '10/10', status: 'Completed' },
    { id: 3, title: 'Full Stack Node.js', duration: '20h 10m', completed: '5/20', status: 'In Progress' },
    { id: 4, title: 'UI/UX Design Basics', duration: '08h 20m', completed: '8/8', status: 'Completed' },
    { id: 5, title: 'Advanced JavaScript', duration: '15h 00m', completed: '2/15', status: 'In Progress' },
    { id: 6, title: 'Introduction to Python', duration: '10h 30m', completed: '10/10', status: 'Completed' },
  ]

  return (
    <>
      {/* min-h-[70vh] ensures the content area is tall enough to push the footer down */}
      <div className='md:px-36 px-8 pt-10 pb-10 min-h-[70vh]'>
        <h1 className='text-2xl font-semibold'>My Enrollments</h1>
        <table className='md:table-auto table-fixed w-full overflow-hidden border mt-10'>
          <thead className='text-gray-900 border-b border-gray-500/20 text-sm text-left max-sm:hidden'>
            <tr>
              <th className='px-4 py-3 font-semibold truncate'>Course</th>
              <th className='px-4 py-3 font-semibold truncate'>Duration</th>
              <th className='px-4 py-3 font-semibold truncate'>Completed</th>
              <th className='px-4 py-3 font-semibold truncate'>Status</th>
            </tr>
          </thead>
          <tbody className='text-sm text-gray-700'>
            {enrolledCourses.map((course, index) => (
              <tr 
                key={index} 
                className='border-b border-gray-500/10 cursor-pointer hover:bg-gray-50'
                onClick={() => navigate('/player')}
              >
                <td className='px-4 py-3 flex items-center space-x-3 truncate'>
                  <img src="https://via.placeholder.com/80x45" alt="" className='w-20 rounded hidden sm:block' />
                  <span className='truncate font-medium'>{course.title}</span>
                </td>
                <td className='px-4 py-3'>{course.duration}</td>
                <td className='px-4 py-3'>{course.completed}</td>
                <td className='px-4 py-3'>
                  <button className='bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs'>
                    {course.status === 'Completed' ? 'Watch Again' : 'On Going'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Footer/>
    </>
  )
}

export default MyEnrollment