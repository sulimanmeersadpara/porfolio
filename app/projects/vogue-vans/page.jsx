import CaseStudy from "../../../components/CaseStudy";

export const metadata = {
  title: "Vogue Vans | Project Case Study",
  description: "A premium van sales and maintenance website with service booking and engine sales.",
};

export default function VogueVansPage() {
  return (
    <CaseStudy
      projectId="vogue-vans"
      intro="A premium online experience for van sales and maintenance, bringing service booking and engine sales together under one brand."
      storyTitle="One online destination for vans and ongoing care"
      previewTitle="A clean, premium website built for the road ahead"
      steps={[
        {
          title: "Van sales",
          text: "A premium presentation for customers exploring vans and engine sales.",
        },
        {
          title: "Maintenance",
          text: "Service information helps customers understand the maintenance offering.",
        },
        {
          title: "Booking",
          text: "A service-booking journey creates a practical next step for visitors.",
        },
      ]}
    />
  );
}
