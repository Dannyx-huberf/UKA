import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Coverage from "../components/Coverage";
import Contact from "../components/Contact";

export default function Home() {
  return <><Hero /><div id="page-content"><About /><Services /><Coverage /><Contact /></div></>;
}
