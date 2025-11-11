import AboutOurStory from "../components/AboutOurStory";
import ContactList from "../components/ContactList";
import Gallery from "../components/Gallery";
import Hero from "../components/Hero";
import Services from "../components/Services";
import TopPrice from "../components/TopPrice";
import TopPrice2 from "../components/TopPrice2";

function HomePage() {
  return (
    <>
      <Hero />
      <AboutOurStory />
      <TopPrice />
      <TopPrice2 />
      <Services />
      <Gallery />
      <ContactList />
    </>
  );
}

export default HomePage;