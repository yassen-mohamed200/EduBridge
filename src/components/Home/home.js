import React from 'react'
import CardData from './cardData'
import Card from './card'
export default function Home() {
return (
    <section className='home'>
        <div className='container'>
            <div className='home-text'>
                <span >Join Us</span>
                <h1>Welcome to Our Community</h1>
                <p>We are excited to have you here.
                Explore our resources and connect with others.</p>
                <button type="button" className="get-started-btn btn-header">Get Started</button>
                <button type="button" className="learn-more-btn btn-header">Learn More</button>
            </div> {/* home-text */}
            <div className='home-cards'>
                {CardData.map((item)=>{
                    return <Card
                    key={item.id}
                    img={item.img}
                    title={item.title}
                    description={item.description}
                    color={item.color}
                    bgcolor={item.bgcolor}
                    />
                })}
            </div>{/* home-cards */}
        </div>{/* container */}

    </section>
)
}
