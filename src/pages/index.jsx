import { Header } from "../components/Header";
import { Page } from "@/components/Page";
import Page2 from "@/components/Page2";
import { Page3 } from "@/components/Page3";
import { Page4 } from "@/components/Page4";
import { Page5 } from "@/components/Page5";
import { Footer } from "@/components/Footer";

const Home = () => {
  return (
    <div>
      <Header />
      <Page />
      <Page2 />
      <Page3 />
      <Page4 />
      <Page5 />
      <Footer />
    </div>
  );
};

export default Home;
