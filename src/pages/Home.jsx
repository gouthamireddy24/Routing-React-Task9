import React from 'react'

export default function Home() {
  return (
    <section className='hero'>
        <div className='hero-content'>
            <p className='tagline'>WELCOME TO IT Solutions</p>
            <h1>Build Something
                <span>Extraodinary.</span>
            </h1>
            <p className='hero-text'>
                We create modern digital experiences that help businesses
                grow, connect with customers and turn ideas into reality.
            </p>
            <div className='hero-buttons'>
                <button className='primary-btn'>Explore Services</button>
                <button className='secondary-btn'>Learn More</button>
            </div>
        </div>
        <div className='hero-card'>
            <div className='circle'>
               ✦
            </div>
            <h2>Digital Innovation</h2>
            <p>Design • Development • Strategy</p>
        </div>
    </section>
  )
}
