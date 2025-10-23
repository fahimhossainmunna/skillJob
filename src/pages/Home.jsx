import About from "../components/layouts/About";
import Company from "../components/layouts/Company";
import Future from "../components/layouts/Future";
import Header from "../components/layouts/Header";
import HowDoes from "../components/layouts/HowDoes";
import Listen from "../components/layouts/Testimonial";
import Opportunity from "../components/layouts/Opportunity";
import Verified from "../components/layouts/Verified";
import Footer from "../components/layouts/Footer";

const Home = () => {
  return (
    <>
      <Header />
      <Company/>
      <About/>
      <Opportunity/>
      <HowDoes/>
      <Future/>
      <Listen/>
      <Verified/>
      <Footer/>
    </>
  );
};

export default Home;
