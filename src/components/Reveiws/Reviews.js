import React from 'react'
import SectionHeader from '../Courses/SectionHeader'
import DataReview from '../Reveiws/DataReview'
import Review from './Review'
export default function Reviews() {
  return (
    <div className='reviews'>
      <SectionHeader 
        header={'Reviews'}
      title={'Each And Every Client Is Important With Us.'}
        description={"Discover what Our Students Are Saying In Reviews Section!, Real Feedback From Real Students Have Experince From Our Courses."}/>
      <div className='reviews-container'>
        {DataReview.map((review)=>{
          return(
            <Review
            key={review.id}
            img={review.img}
            description={review.description}
            stars={review.stars}
            job={review.job}
            name={review.name}
            />
          )
        })}
      </div>
    </div>
  )
}
