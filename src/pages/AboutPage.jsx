import PageIntro from "../components/PageIntro";
import About from "../components/About";
import Experience from "../components/Experience";
import Coverage from "../components/Coverage";

export default function AboutPage() {
  return <>
    <PageIntro eyebrow="WHO WE ARE" title="Local knowledge." accent="Marine expertise." description="An independent marine consultancy and survey company supporting cargo, hull and machinery, P&I and insurance claims across Nigeria and West Africa." />
    <div id="page-content"><About /><Experience /><Coverage /></div>
  </>;
}
