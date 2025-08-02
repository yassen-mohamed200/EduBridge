import React from 'react'

export default function Review({img,stars,job,description,name}) {
  return (
    <div className='Review'>
      <p className='stars'>{stars}</p>
      <p className='review-text'>{description}</p>
      <div className='reviewer-info'>
        <div className='reviewer-image'>
          <img src={img} alt='Reviewer' />
        </div>
        <div className='reviewer-job'>
          <h3 className='reviewer-name'>{name}</h3>
          <h2 className='reviewer-role'>{job}</h2>
        </div>
      </div>
    </div>
  )
}
