import React from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../../components/student/Footer'

const Player = () => {
  const navigate = useNavigate()
  
  const courseData = {
    title: "React Web Development",
    lessons: [
      { id: 1, title: "Introduction to React", duration: "10:00", completed: true },
      { id: 2, title: "Setting up Environment", duration: "15:30", completed: true },
      { id: 3, title: "Understanding JSX", duration: "12:45", completed: false },
    ]
  }

  return (
    <div className='min-h-screen bg-gray-50'> {/* Added bg-gray-50 to see the container */}
      <div className='p-4 md:px-36 flex flex-col md:flex-row gap-10 pt-10'>
        
        {/* Left Column */}
        <div className='flex-1'>
          <div className='w-full aspect-video bg-black rounded-xl flex items-center justify-center text-white'>
             <p>Video Player Loading...</p>
          </div>
          <h1 className='text-2xl font-semibold mt-8'>{courseData.title}</h1>
        </div>

        {/* Right Column */}
        <div className='md:w-96 w-full'>
          <div className='border rounded-xl bg-white p-5'>
            <h2 className='font-semibold mb-4'>Course Content</h2>
            {courseData.lessons.map((lesson) => (
              <div key={lesson.id} className='py-2 border-b last:border-0'>
                <p className='text-sm'>{lesson.title}</p>
              </div>
            ))}
          </div>
          <button 
            onClick={() => navigate(-1)} 
            className='w-full mt-4 p-2 bg-white border rounded shadow-sm'
          >
            Go Back
          </button>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Player