import React from 'react'
import SectionHeader from './SectionHeader'
import DataCourses from './DataCourses'
import Course from './course'
export default function Courses() {
  return (
    <section className="courses">
        <SectionHeader
        header={"Practice Advice"}
        title={"Make Online Education Accessible"}
        description={"Join our platform to access a variety of online courses. Learn at your own pace and enhance your skills with our expert-led content."}
        />
        <div className='courses-container'>
          {DataCourses.map((course) =>{
            return(
              <Course 
              key={course.id}
              img={course.img}
              title={course.title}
              description={course.description}
              department={course.department}
              price={course.price}
              discount={course.discount}
              level={course.level}
              lessons={course.lessons}
              duration={course.duration}
              rating={course.rating}
              />
            )
          })}
        </div>
    </section>
  )
}
