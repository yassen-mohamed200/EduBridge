import React from 'react'

export default function Card({img, title, description, color, bgcolor}) {
return (
    <div className='card'>
        <span className='icon' style={{ color:color, backgroundColor: bgcolor }}>{img}</span>
        <h2>{title}</h2>
        <div className='line'></div>
        <p>{description}</p>
    </div>
)
}
