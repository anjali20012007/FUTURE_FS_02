import React from "react";
import Carousel from "react-bootstrap/Carousel";

export default function HeroSection() {
  return (
    <div className="mb-4">
      <Carousel fade interval={3000} pause={false}>
        <Carousel.Item>
          <img
            className="d-block w-100 hero-img"
            src="/images/HeroPic1.webp"
            alt="First slide"
          />
          <Carousel.Caption>
            <h3>Big Savings on Electronics</h3>
            <p>Grab the best deals on latest gadgets</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 hero-img"
            src="/images/HeroPic2.webp"
            alt="Second slide"
          />
          <Carousel.Caption>
            <h3>Trendy Fashion Arrivals</h3>
            <p>Upgrade your wardrobe today</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 hero-img"
            src="/images/HeroPic3.jpg"
            alt="Third slide"
          />
          <Carousel.Caption>
            <h3>Home & Kitchen Essentials</h3>
            <p>Best quality products for your home</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </div>
  );
}
