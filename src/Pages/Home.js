import React from "react";
import Banner from "../Component/Header/Banner";
import Support from "../Component/Header/Support";
import Subscribe from "../Component/Header/Subscribe";
import FeaturedCollection from "../Component/Header/FeaturedCollection";

function Home() {
  return (
    <>
      <Banner />
      <FeaturedCollection 
  title1="LATEST" 
  title2="COLLECTION" 
  mobileLimit={6} 
  desktopLimit={10} 
  hideDescription={true} 
/>

<FeaturedCollection 
  title1="BEST" 
  title2="SELLER" 
  mobileLimit={4} 
  desktopLimit={5} 
  hideDescription={true} 
/>
      <Support />
      <Subscribe />
    </>
  );
}

export default Home;

