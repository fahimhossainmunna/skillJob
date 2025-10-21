import About from "../components/layouts/About";
import Company from "../components/layouts/Company";
import Header from "../components/layouts/Header";
import HowDoes from "../components/layouts/HowDoes";
import Opportunity from "../components/layouts/Opportunity";

const Home = () => {
  return (
    <>
      <Header />
      <Company/>
      <About/>
      <Opportunity/>
      <HowDoes/>
    </>
  );
};

export default Home;
