import MarqueeComponent from "@/components/common/Marquee";
import Footer2 from "@/components/footers/Footer2";
import Header2 from "@/components/headers/Header2";
import Breadcumb2 from "@/components/portfolio/Breadcumb2";

import ProjectDetails from "@/components/portfolio/ProjectDetails";
import { allPortfolio } from "@/data/portfolio";
export const metadata = {
  title: "Project Details | A.Gabayre Portfolio",
  description: "Electrical engineering project details, MATLAB/Simulink models, and industrial automation designs by Abdiwali Hussein Mohamed.",
};

export async function generateStaticParams() {
  return allPortfolio.map((elm) => ({
    id: `${elm.id}`,
  }));
}

export default async function ProjectPageDetails(props) {
  const params = await props.params;
  return (
    <>
      <div style={{ background: "#0d0d0d", position: "relative", zIndex: 99, minHeight: "90px" }}>
        <Header2 />
      </div>
      <Breadcumb2 />
      <ProjectDetails portfolioId={params.id} />
      <MarqueeComponent />
      <Footer2 />
    </>
  );
}
