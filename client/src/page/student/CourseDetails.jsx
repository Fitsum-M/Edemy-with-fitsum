import React, { useContext, useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import humanizeDuration from 'humanize-duration'
import { AppContext } from '../../context/AppContext'
import Loading from '../../components/student/Loading'
import { assets } from '../../assets/assets'

const CourseDetails = () => {
  const { id } = useParams()

  const {
    allCourses,
    calculateChapterTime,
    calculateCourseDuration,
    calculateNoOfLectures
  } = useContext(AppContext)

  const [courseData, setCourseData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [openChapter, setOpenChapter] = useState(null)

  useEffect(() => {
    if (!allCourses || allCourses.length === 0) return

    const course = allCourses.find(c => c._id === id)
    setCourseData(course || null)
    setLoading(false)
  }, [allCourses, id])

  // ⭐ Average rating
  const calculateRating = (course) => {
    if (!course?.courseRatings?.length) return 0
    const total = course.courseRatings.reduce((a, b) => a + b, 0)
    return (total / course.courseRatings.length).toFixed(1)
  }

  if (loading) return <Loading />
  if (!courseData) return <p className="text-center pt-20">Course not found</p>

  const averageRating = calculateRating(courseData)

  return (
    <div className='flex md:flex-row flex-col-reverse gap-10 relative md:px-36 px-8 md:pt-30 pt-20'>

      <div className='absolute top-0 left-0 w-full h-section-height -z-1 bg-gradient-to-b from-cyan-100/70'></div>

      {/* LEFT SIDE */}
      <div className='max-w-xl z-10 text-gray-500'>

        <h1 className='text-4xl font-semibold text-gray-800'>
          {courseData.courseTitle}
        </h1>

        <p
          className='pt-4 text-sm md:text-base'
          dangerouslySetInnerHTML={{
            __html: courseData.courseDescription?.slice(0, 200) || ''
          }}
        />

        {/* ⭐ Rating */}
        <div className='flex items-center gap-2 pt-3 text-sm'>
          <p>{averageRating}</p>

          <div className='flex'>
            {[...Array(5)].map((_, i) => (
              <img
                key={i}
                src={i < Math.floor(averageRating) ? assets.star : assets.star_blank}
                alt='star'
                className='w-3.5 h-3.5'
              />
            ))}
          </div>

          <p className='text-blue-600'>
            ({courseData.courseRatings.length} ratings)
          </p>
        </div>

        {/* Students */}
        <p className='text-sm'>
          {courseData.enrolledStudents.length} students
        </p>

        {/* Instructor */}
        <p className='text-sm pt-1'>
          Course by <span className='text-blue-600 underline'>John</span>
        </p>

        {/* COURSE STRUCTURE */}
        <div className='pt-10'>
          <h2 className='text-xl font-semibold text-gray-800'>
            Course Structure
          </h2>

          <div className='pt-5'>
            {courseData.courseContent.map((chapter, index) => (
              <div key={index} className='border bg-white mb-3 rounded'>

                {/* Chapter Header */}
                <div
                  onClick={() =>
                    setOpenChapter(openChapter === index ? null : index)
                  }
                  className='flex justify-between items-center px-4 py-3 cursor-pointer'
                >
                  <div className='flex items-center gap-2'>
                    <img
                      src={assets.down_arrow_icon}
                      alt='arrow'
                      className={`transition-transform ${
                        openChapter === index ? 'rotate-180' : ''
                      }`}
                    />
                    <p className='font-medium'>{chapter.chapterTitle}</p>
                  </div>

                  <p className='text-sm'>
                    {chapter.chapterContent.length} lectures •{' '}
                    {calculateChapterTime(chapter)}
                  </p>
                </div>

                {/* Lectures */}
                {openChapter === index && (
                  <ul className='border-t px-6 py-3 text-sm'>
                    {chapter.chapterContent.map((lecture, i) => (
                      <li key={i} className='flex justify-between py-1'>
                        <div className='flex gap-2 items-center'>
                          <img src={assets.play_icon} alt='' className='w-4' />
                          <p>{lecture.lectureTitle}</p>
                        </div>

                        <div className='flex gap-3 text-gray-500'>
                          {lecture.isPreviewFree && (
                            <span className='text-blue-500 cursor-pointer'>
                              Preview
                            </span>
                          )}
                          <span>
                            {humanizeDuration(
                              lecture.lectureDuration * 60 * 1000,
                              { units: ['h', 'm'] }
                            )}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT SIDE (Optional summary card later) */}
    </div>
  )
}

export default CourseDetails
