import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Home.css";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const videoRef = useRef(null);
  const heroRef = useRef(null);
  const featuredRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const descRef = useRef(null);
  const infoRef = useRef(null);

  // State for category switcher
  const [selectedCategory, setSelectedCategory] = useState('fan');

  // Category data with links
  const categories = [
    {
      id: 'fan',
      name: 'Fan Jersey',
      title: 'Fan Jersey',
      description: 'Show your passion with authentic fan edition jerseys crafted for true supporters.',
      image: '/categories/fan-jersey.jpg',
      link: '/fan-jerseys'
    },
    {
      id: 'player',
      name: 'Player Jersey',
      title: 'Player Jersey',
      description: 'Wear what the pros wear — authentic on-field gear with professional quality.',
      image: '/categories/player-jersey.jpg',
      link: '/player-jerseys'
    },
    {
      id: 'retro',
      name: 'Retro Collection',
      title: 'Retro Collection',
      description: 'Own a piece of football history with classic retro kits from legendary eras.',
      image: '/categories/retro-collection.jpg',
      link: '/retro-collection'
    },
    {
      id: 'club',
      name: 'Shop by Club',
      title: 'Shop by Club',
      description: 'Find jerseys from your favorite clubs — from Premier League to La Liga and beyond.',
      image: '/categories/shop-by-club.jpg',
      link: '/shop-by-club'
    },
    {
      id: 'national',
      name: 'National Team',
      title: 'National Team',
      description: 'Represent your country with official national team jerseys from around the world.',
      image: '/categories/national-team.jpg',
      link: '/national-teams'
    }
  ];

  // Featured jerseys data
  const featuredJerseys = [
    {
      id: 1,
      title: "Argentina Fan Jersey",
      category: "Fan Jerseys",
      link: "/fan-jerseys",
      image: "/jerseys/argentina-fan.jpg"
    },
    {
      id: 2,
      title: "Messi Barcelona Jersey",
      category: "Player Jerseys",
      link: "/player-jerseys",
      image: "/jerseys/messi-barcelona.jpg"
    },
    {
      id: 3,
      title: "AC Milan 1990 Retro",
      category: "Retro Collection",
      link: "/retro-collection",
      image: "/jerseys/milan-retro.jpg"
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Initial Load Animations (Staggered Fade-Up)
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.3 }
      );

      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.6 }
      );

      gsap.fromTo(
        descRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.9 }
      );

      gsap.fromTo(
        infoRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 1.2 }
      );

      // Video zoom effect on scroll
      gsap.to(videoRef.current, {
        scale: 1.3,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        }
      });

      // Hero content fade out on scroll
      gsap.to(".hero-content", {
        opacity: 0,
        y: -50,
        ease: "power2.in",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "center top",
          scrub: 1,
        }
      });

      // Hero info stays visible but moves slightly
      gsap.to(infoRef.current, {
        y: -20,
        ease: "power2.in",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "center top",
          scrub: 1,
        }
      });

      // Featured section fade in
      gsap.fromTo(
        featuredRef.current,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: featuredRef.current,
            start: "top 80%",
            once: true,
          }
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Header />
      <Navbar />
      
      <div className="home-page">
        {/* Hero Section with Video */}
        <section className="hero-section" ref={heroRef}>
          <video
            ref={videoRef}
            className="hero-video"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/videos/hero-video.mp4" type="video/mp4" />
          </video>

          <div className="hero-overlay"></div>

          <div className="hero-content">
            <h1 ref={titleRef}>Authentic Football Jerseys</h1>
            <h2 ref={subtitleRef}><span>crafted for true fans.</span></h2>
            <p ref={descRef}>Premium quality, made for passion — wear your loyalty with pride.</p>
          </div>

          <div className="hero-info" ref={infoRef}>
            <div>
              <span>🚀</span>
              <span>Free shipping</span>
            </div>
            <div>
              <span>🚚</span>
              <span>Delivery within 4-5 weeks</span>
            </div>
            <div>
              <span>✨</span>
              <span>Free Customization</span>
            </div>
          </div>
        </section>

        {/* Featured Collection Section */}
        <section className="featured-section" ref={featuredRef}>
          <div className="featured-container">
            <div className="featured-header">
              <h2 className="featured-title">
                Featured <span>Collection</span>
              </h2>
              <p className="featured-subtitle">
                Explore the most loved Football Jerseys from our exclusive lineup.
              </p>
            </div>

            <div className="featured-grid">
              {featuredJerseys.map((jersey) => (
                <div key={jersey.id} className="featured-card">
                  <div className="featured-card-image">
                    <img src={jersey.image} alt={jersey.title} />
                    <div className="featured-card-overlay">
                      <h3>{jersey.title}</h3>
                      <p>{jersey.category}</p>
                      <button className="explore-btn">Explore</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Category Switcher Section (KATACHI-Style) */}
        <section className="category-section">
          <div className="category-container">
            {/* Background Image with Fade Effect */}
            <div className="category-background">
              <img 
                key={selectedCategory}
                src={categories.find(cat => cat.id === selectedCategory)?.image} 
                alt={categories.find(cat => cat.id === selectedCategory)?.title}
                className="category-bg-image"
              />
              <div className="category-overlay"></div>
            </div>

            {/* Content Overlay */}
            <div className="category-content">
              {/* Title with Arrow Link */}
              <div className="category-title-wrapper">
                <h2 className="category-title">
                  {categories.find(cat => cat.id === selectedCategory)?.title}
                </h2>
                <Link 
                  to={categories.find(cat => cat.id === selectedCategory)?.link}
                  className="category-arrow-link"
                >
                  <span>→</span>
                </Link>
              </div>
              
              <p className="category-description">
                {categories.find(cat => cat.id === selectedCategory)?.description}
              </p>

              {/* Category Tabs */}
              <div className="category-tabs">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    className={`category-tab ${selectedCategory === category.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
