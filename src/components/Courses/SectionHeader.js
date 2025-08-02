import React from 'react'
import { IoMdSettings } from "react-icons/io";
export default function SectionHeader({title,description,header}) {
  return (
    <div className='section-header'>
      <p className='practice-advice'> <IoMdSettings /> {header}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}
