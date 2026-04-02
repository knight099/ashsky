"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const total = 3;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => setCurrent(index);
  const next = () => setCurrent((current + 1) % total);
  const prev = () => setCurrent((current - 1 + total) % total);

  return (
    <section className="hero">
      <div className="carousel">
        <div 
          className="carousel-slides" 
          style={{ transform: `translateX(-${current * 100}%)`, transition: 'transform 0.6s ease' }}
        >
          <div className="carousel-slide">
            <img src="/assets/images/carousel-1.jpg" alt="ASHSKY CHEM Healthcare Solutions" />
            <div className="carousel-overlay">
              <div className="carousel-content">
                <h1>A Future For Healthcare</h1>
                <p>Leading manufacturer of in-vitro diagnostic reagents and products for hematology and clinical chemistry.</p>
                <Link href="/contact" className="btn btn-white">Contact Us</Link>
              </div>
            </div>
          </div>
          <div className="carousel-slide">
            <img src="/assets/images/carousel-2.jpg" alt="Pharmaceutical Innovation" />
            <div className="carousel-overlay">
              <div className="carousel-content">
                <h1>Precision Diagnostics</h1>
                <p>High-quality biochemistry and hematology reagents trusted by 8000+ laboratories worldwide.</p>
                <Link href="/products" className="btn btn-white">Our Products</Link>
              </div>
            </div>
          </div>
          <div className="carousel-slide">
            <img src="/assets/images/carousel-3.jpg" alt="Quality Manufacturing" />
            <div className="carousel-overlay">
              <div className="carousel-content">
                <h1>Quality You Can Trust</h1>
                <p>State-of-the-art manufacturing facility with 1.2 million litres annual production capacity.</p>
                <Link href="/manufacturing" className="btn btn-white">Learn More</Link>
              </div>
            </div>
          </div>
        </div>
        <button className="carousel-arrow prev" aria-label="Previous" onClick={prev}>&#10094;</button>
        <button className="carousel-arrow next" aria-label="Next" onClick={next}>&#10095;</button>
        <div className="carousel-dots">
          {[0, 1, 2].map((i) => (
            <div 
              key={i} 
              className={`carousel-dot ${current === i ? 'active' : ''}`} 
              onClick={() => goTo(i)}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
}
