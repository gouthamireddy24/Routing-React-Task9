import React from 'react'

export default function Contact() {
  return (
    <section className='contact-page'>
        <div className='contact-info'>
            <p className='tagline'>GET IN TOUCH</p>
            <h1>Let's Work Together</h1>
            <p>
                Have an idea or project in mind? We'd love to hear from
                you and help turn your vision into reality.
            </p>
            <div className='contact-item'>
                📧 hello@nexora.com
            </div>
            <div className='contact-item'>
                📞 +91 9900881122
            </div>
            <div className='contact-item'>
                📍 Hyderabad, India
            </div>
        </div>

        <form className='contact-form'>
            <input 
            type='text'
            placeholder='Your Name'
            />
            <input 
            type='email'
            placeholder='Your Email'
            />
            <input 
            type='text'
            placeholder='Subject'
            />
            <textarea
            placeholder='Your Messade'
            rows="5">    
            </textarea>
            <button type="submit" className='primary-btn'>Send Message</button>
        </form>
    </section>
  );
}
