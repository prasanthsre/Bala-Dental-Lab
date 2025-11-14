import React from "react";

  import ErrorBoundary from "./ErrorBoundary";
import Draggable3DImageRing from "./Draggable3DImageRing";
import ImageSider from "./ImageSlider/ImageSider";
 import OurInfraStructure from "./Ourinfrastructure/OurInfraStructure";
import OurTeam from "./Ourteam/OurTeam";
import Banner from "./Banner/Banner";
import Hero from "./Banner/Hero";
import Comments from "./Comment/Comments";
import ChooseUS from "../ChooseUS";
import Technology from "./Technology";
import Lab from "./Lab";
import Header from "./Header";
import ProductMenu from "../ProductMenu";
import AdvancedDental from "../home/AdvancedDental";
 import BaliCards from "../Add/BaliCards";
import CeramicCard from "../Add/CeraminCard";
import BalaDentalLab from "./BalaDentalLab";
  import Menu from "./Menu";
  import Innovative from "..//..//component/home/Innovative/Innovative";
  import Forms from "..//..//component/home/Forms";
  
 
const Home = () => {
  return (
    <div className="space-y-8">
{/*    <Banner/>   */}
   
     <Hero /> 
  
      <Menu />
  
{/*   <ProductMenu />
 */}       < ChooseUS />
{/*  <AdvancedDental />
 */}      
 <BalaDentalLab />
  <ErrorBoundary>
        <Draggable3DImageRing
          images={["/img1.jpg", "/img2.jpg", "/img3.jpg"]}
          width={400}
        />
      </ErrorBoundary>
     
       
{/*     <ProductBrandPage />

    <ProductPortfolio />  
    <ProductExplain /> */}
     
{/*       <ImageSider />
 */}      <Technology />
 <Innovative />
{/*  <Forms /> */}
      <OurInfraStructure />
      <Lab /> 
      <OurTeam />

     
    </div>
  );
};

export default Home;
