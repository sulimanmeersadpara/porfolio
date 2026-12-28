import CaseStudy from "../../../components/CaseStudy";

export const metadata = {
  title: "Vogue Fix My Motor | Project Case Study",
  description: "A modern website for a UK automobile business, built with Next.js and Tailwind CSS.",
};

export default function VogueFixMyMotorPage() {
  return (
    <CaseStudy
      projectId="vogue-fix-my-motor"
      intro="A modern digital home for a UK-based automobile business. The website brings the company online with dynamic content and a clear, contemporary interface."
      storyTitle="A clear first impression for an automotive brand"
      previewTitle="Vogue Fix My Motor, built for a business on the move"
      steps={[
        {
          title: "Modern business website",
          text: "A polished interface that introduces the automobile business and presents its online content in a consistent way.",
        },
        {
          title: "Dynamic content",
          text: "API-connected content keeps the site experience structured and supports changing business information.",
        },
        {
          title: "Responsive frontend",
          text: "Next.js and Tailwind CSS provide the foundation for a responsive website that feels at home across screen sizes.",
        },
      ]}
    />
  );
}
