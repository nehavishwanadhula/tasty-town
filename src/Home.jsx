
import React from "react";
import "./Home.css";

function Home() {
  const categories = [
    {
      name: "Veg Specials",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
      text: "Fresh & Delicious"
    },
    {
      name: "Non-Veg",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
      text: "Rich in Flavour"
    },
    {
      name: "Desserts",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600",
      text: "Sweet Happiness"
    },
    {
      name: "Cool Drinks",
      image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=500",
      text: "Refresh Yourself"
    }
  ];

  const dishes = [
    {
      name: "Royal Chicken Biryani",
      price: "₹299",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500"
    },
    {
      name: "Italian Cheese Pizza",
      price: "₹249",
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },
    {
      name: "Chocolate Cake",
      price: "₹159",
      rating: "4.7",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
    }
  ];

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="main-hero">
        <div className="hero-text">
          <span className="hero-label">🍽️ FOOD THAT MAKES YOU HAPPY</span>

          <h1>
            Eat Good.
            <br />
            Feel <span>Good.</span>
            <br />
            Live Delicious.
          </h1>

          <p>
            Explore a world of amazing flavours, delicious meals
            and unforgettable food experiences at Tasty Town.
          </p>

          <div className="hero-actions">
            <a href="#food-categories" className="primary-btn">
              Explore Menu →
            </a>
            <a href="#popular-dishes" className="secondary-btn">
              View Popular Food
            </a>
          </div>

          <div className="hero-rating">
            <span>⭐ 4.9/5</span>
            <p>Loved by food lovers</p>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
            alt="Delicious food collection"
          />

          <div className="floating-card">
            <span>🔥</span>
            <div>
              <h3>Made With Love</h3>
              <p>Every bite matters!</p>
            </div>
          </div>

          <div className="floating-price">
            <h3>Fresh</h3>
            <p>& Delicious</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="feature-strip">
        <div>
          <span>🍕</span>
          <h3>Delicious Food</h3>
          <p>For every craving</p>
        </div>

        <div>
          <span>🥗</span>
          <h3>Fresh Choices</h3>
          <p>Variety of dishes</p>
        </div>

        <div>
          <span>🚴</span>
          <h3>Easy Ordering</h3>
          <p>Simple & convenient</p>
        </div>

        <div>
          <span>❤️</span>
          <h3>Happy Moments</h3>
          <p>Made for everyone</p>
        </div>
      </section>

      {/* Categories */}
      <section className="food-categories" id="food-categories">
        <div className="home-heading">
          <span>EXPLORE OUR WORLD</span>
          <h2>What Are You Craving Today?</h2>
          <p>Whatever your mood, we have something delicious for you.</p>
        </div>

        <div className="category-grid">
          {categories.map((item, index) => (
            <div className="home-category-card" key={index}>
              <img src={item.image} alt={item.name} />

              <div className="category-overlay">
                <p>{item.text}</p>
                <h3>{item.name}</h3>
                <span>Discover More →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="popular-food" id="popular-dishes">
        <div className="home-heading">
          <span>HANDPICKED FOR YOU</span>
          <h2>Trending On Tasty Town 🔥</h2>
          <p>Discover the dishes everyone is talking about.</p>
        </div>

        <div className="dish-grid">
          {dishes.map((item, index) => (
            <div className="dish-card" key={index}>
              <div className="dish-image">
                <img src={item.image} alt={item.name} />
                <span className="dish-rating">⭐ {item.rating}</span>
              </div>

              <div className="dish-info">
                <h3>{item.name}</h3>
                <div className="dish-bottom">
                  <h4>{item.price}</h4>
                  <span>Popular Choice</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offer */}
      <section className="offer-section">
        <div className="offer-content">
          <span>🎉 SPECIAL FOOD OFFER</span>
          <h2>Good Food Deserves Great Deals!</h2>
          <p>
            Explore our delicious menu and discover something
            special for your next meal.
          </p>
          <a href="#food-categories">Explore Now →</a>
        </div>

        <div className="offer-image">
          <img
            src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800"
            alt="Fresh delicious food"
          />
        </div>
      </section>

      {/* Experience Section */}
      <section className="experience-section">
        <div className="experience-image">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900"
            alt="Food experience"
          />
        </div>

        <div className="experience-content">
          <span>THE TASTY TOWN EXPERIENCE</span>
          <h2>
            Bringing People
            <strong> Together Through Food.</strong>
          </h2>

          <p>
            From spicy favourites to sweet treats, Tasty Town
            makes it easy to discover food you love. Enjoy
            delicious choices and make every meal memorable.
          </p>

          <div className="experience-points">
            <p>✓ A wide variety of delicious dishes</p>
            <p>✓ Easy and convenient food ordering</p>
            <p>✓ Something special for every food lover</p>
          </div>

          <a href="/aboutus">Know About Us →</a>
        </div>
      </section>

      {/* Final Banner */}
      <section className="final-banner">
        <span>YOUR TABLE OF HAPPINESS</span>
        <h2>Life Is Short. Eat Something Amazing!</h2>
        <p>Make your next food moment a Tasty Town moment.</p>
        <a href="#food-categories">Find Your Favourite Food →</a>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-top">
          <div>
            <h2>Tasty <span>Town.</span></h2>
            <p>Where every flavour tells a story.</p>
          </div>

          <div className="footer-social">
            <h3>Made For Food Lovers ❤️</h3>
            <p>Delicious food. Beautiful moments.</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Tasty Town. All Rights Reserved.</p>
          <p>Eat Fresh • Stay Happy • Enjoy Life</p>
        </div>
      </footer>

    </div>
  );
}

export default Home;
