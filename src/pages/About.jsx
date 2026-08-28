import React from 'react'

export default function About() {
  return (
    <section className="content-page">
      <p className="tagline">WHO WE ARE</p>
      <h1>About IT Solutions</h1>
      <p className="description">
        IT Solution is a modern technology company focused on creating
        beautiful, scalable and user-friendly digital development solutions.
      </p>

      <div className="info-grid">
        <div className="info-card">
          <div className="icon">🚀</div>
          <h3>Our Mission</h3>
          <p>
            To transform innovative ideas into meaningful digital development
            experiences.
          </p>
        </div>

        <div className="info-card">
          <div className="icon">💡</div>
          <h3>Our Vision</h3>
          <p>
            To become a trusted partner for businesses building
            their digital development future.
          </p>
        </div>

        <div className="info-card">
          <div className="icon">⭐</div>
          <h3>Our Values</h3>
          <p>
            Creativity, quality, collaboration and continuous
            improvement.
          </p>
        </div>

      </div>

    </section>
  );
}



