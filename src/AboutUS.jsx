
import React from "react";
import "./AboutUS.css";

function AboutUS() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span>WELCOME TO TASTY TOWN</span>
          <h1>Good Food Brings <br /><strong>People Together!</strong></h1>
          <p>
            We bring delicious food, amazing flavours and happy
            moments together. Every meal is an opportunity to make
            your day special.
          </p>
          <a href="#our-story">Discover Our Story →</a>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900"
            alt="Delicious food"
          />
        </div>
      </section>

      {/* Our Story */}
      <section className="our-story" id="our-story">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800"
            alt="Restaurant food"
          />
        </div>

        <div className="story-content">
          <span className="about-tag">OUR STORY</span>
          <h2>More Than Food, It's An Experience!</h2>
          <p>
            Tasty Town was created with one simple idea: making
            delicious food accessible to everyone. We bring together
            a variety of tasty dishes, from vegetarian favourites
            to non-vegetarian meals, desserts and refreshing drinks.
          </p>
          <p>
            Our aim is to make ordering food simple, convenient
            and enjoyable for every food lover.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mission-section">
        <div className="mission-card">
          <div>🎯</div>
          <h2>Our Mission</h2>
          <p>
            To make every food experience easy, enjoyable and
            memorable by bringing delicious choices closer to people.
          </p>
        </div>

        <div className="mission-card">
          <div>🌟</div>
          <h2>Our Vision</h2>
          <p>
            To become a favourite food destination where everyone
            can discover exciting flavours and enjoy great meals.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-why">
        <div className="about-heading">
          <span className="about-tag">WHY TASTY TOWN?</span>
          <h2>What Makes Us Special?</h2>
          <p>We focus on making every food experience better.</p>
        </div>

        <div className="about-features">
          <div className="feature-card">
            <span>🍕</span>
            <h3>Wide Variety</h3>
            <p>Explore veg, non-veg, desserts and refreshing drinks.</p>
          </div>

          <div className="feature-card">
            <span>❤️</span>
            <h3>Made for Food Lovers</h3>
            <p>Discover dishes that satisfy every craving.</p>
          </div>

          <div className="feature-card">
            <span>🚀</span>
            <h3>Easy Ordering</h3>
            <p>Enjoy a simple and convenient online ordering experience.</p>
          </div>

          <div className="feature-card">
            <span>😊</span>
            <h3>Customer Happiness</h3>
            <p>Your satisfaction and happiness matter to us.</p>
          </div>
        </div>
      </section>

      {/* Food Experience */}
      <section className="about-banner">
        <h2>Every Bite Tells A Delicious Story!</h2>
        <p>
          Discover your favourite dishes and make every meal
          a wonderful experience with Tasty Town.
        </p>
        <a href="/home">Explore Our Food →</a>
      </section>

      {/* Contact */}
      <section className="about-contact">
        <span className="about-tag">GET IN TOUCH</span>
        <h2>We Would Love To Hear From You!</h2>
        <p>Have questions or suggestions? We are always happy to connect.</p>
        <a href="mailto:hello@tastytown.com">✉ hello@tastytown.com</a>
      </section>

      {/* Footer */}
      <footer className="about-footer">
        <h2>Tasty <span>Town.</span></h2>
        <p>Good Food. Great Taste. Happy Moments. ❤️</p>
        <small>© 2026 Tasty Town. All Rights Reserved.</small>
      </footer>

    </div>
  );
}

export default AboutUS;
