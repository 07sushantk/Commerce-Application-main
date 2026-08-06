import React, { useEffect } from "react";
import Slider from "../components/Slider";
import "../comp_css/Slider.css";
import Atta from "../picture/Atta_and_dals.avif";
import Beauty from "../picture/Beauty_and_personal_care.avif";
import Cleaning from "../picture/Cleaning_essentials.avif";
import Home_essentials from "../picture/Home_essentials.avif";
import kids_fashion from "../picture/kids_fashion.avif";
import Kitchen_must_haves from "../picture/Kitchen_must_haves.avif";
import Laptops_and_Tablets from "../picture/Laptops_and_Tablets.avif";
import men_fashion from "../picture/men_fashion.avif";
import Oil_and_ghee from "../picture/Oil_and_ghee.avif";
import Smart_Televisions from "../picture/Smart_Televisions.avif";
import { useNavigate } from "react-router-dom";

const categories = [
  { img: Atta, label: "Atta & Dals" },
  { img: Beauty, label: "Beauty & Care" },
  { img: Cleaning, label: "Cleaning" },
  { img: Home_essentials, label: "Home Essentials" },
  { img: kids_fashion, label: "Kids Fashion" },
  { img: Kitchen_must_haves, label: "Kitchen" },
  { img: Laptops_and_Tablets, label: "Laptops & Tablets" },
  { img: men_fashion, label: "Men Fashion" },
  { img: Oil_and_ghee, label: "Oil & Ghee" },
  { img: Smart_Televisions, label: "Smart TVs" },
];

const slideImages = [
  "https://www.jiomart.com/images/cms/aw_rbslider/slides/1691935239_Freedom_Finds.jpg?im=Resize=(1680,320)",
  "https://www.jiomart.com/images/cms/aw_rbslider/slides/1691950461_Handloom_Sarees_in_Colors_of_India.jpg?im=Resize=(1680,320)",
  "https://www.jiomart.com/images/cms/aw_rbslider/slides/1691612739_Aaj_Ki_Deals_Desktop.jpg?im=Resize=(1680,320)",
];

const slideImages2 = [
  "https://www.jiomart.com/images/cms/aw_rbslider/slides/1691773740_Paytm_Wallet_1240x209.jpg?im=Resize=(1241,195)",
  "https://www.jiomart.com/images/cms/aw_rbslider/slides/1691435554_MobiKwik_1240x209.jpg?im=Resize=(1241,195)",
];

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "ShopZone | Home";
    return () => { document.title = "ShopZone"; };
  }, []);

  return (
    <>
      <Slider images={slideImages} interval={4000} />
      <div className="ImageFixed">
        <img src="https://www.jiomart.com/images/cms/aw_rbslider/slides/1691749079_Aaj_Ki_Deals.jpg?im=Resize=(1240,150)" alt="deals" />
      </div>
      <Slider images={slideImages2} interval={5000} />
      <p className="section-title">Shop by Category</p>
      <div className="cardbox">
        {categories.map((cat, i) => (
          <div className="category-card" key={i} onClick={() => navigate("/product")}>
            <img src={cat.img} alt={cat.label} />
            <p>{cat.label}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Home;
