import React from "react";
import HeroSection from "../Home-component/HeroSection";
import BestFood from "../Home-component/BestFood";
import PizzaOffer from "../Home-component/PizzaOffer";
import DiscountOffer from "../Home-component/DiscountOffer";
import ChefSection from "../Home-component/ChefSection";
import OfferCards from "../Home-component/OfferCards";
import PopularDishes from "../Home-component/PopularDishes";

function Home() {
  
  return (
    
    <>
    <HeroSection/>
    <BestFood/>
    <OfferCards/>
    <PizzaOffer/>
    <PopularDishes/>
    <DiscountOffer/>
    <ChefSection/>
    
    
    </>
  );
}
export default Home;
