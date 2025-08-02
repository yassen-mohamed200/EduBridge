import React from 'react'
import { FaStar ,FaBookOpen  } from "react-icons/fa6";
import { IoMdAlarm } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa";

export default function Course({img,title,department,price,discount,description ,duration,level,rating,lessons}) {
  return (
    <div className='course'>
      <span className='sale'>sale</span>
      <img src={img} alt={title}/>
      <div className='course-info'>
        <div className='department'>
          <p>{department}</p>
          <p className='rating'><FaStar /> {rating}</p>
          </div>
        <h3>{title}</h3>
        <p className='description'>{description}</p>
        <p className='price'>price:<del>{price}</del> <span className='discount'>{discount}</span></p>
        <p className='level'>Level: <span>{level}</span></p>
        <div className='course-details'>
          <p className='duration'><IoMdAlarm /> {duration}</p>
          <p className='lessons'><FaBookOpen />{lessons} lectures</p>

          </div>
        <button className='btn-learn-more'>Learn More <FaArrowRight /></button>
      </div>
    </div>
  )
}
