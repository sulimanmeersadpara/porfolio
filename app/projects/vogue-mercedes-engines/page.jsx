import CaseStudy from "../../../components/CaseStudy";

export const metadata = {
  title: "Vogue Mercedes Engines | Project Case Study",
  description: "A Mercedes engine service centre website with repair booking and customer management.",
};

export default function VogueMercedesEnginesPage() {
  return (
    <CaseStudy
      projectId="vogue-mercedes-engines"
      intro="A dedicated website for a Mercedes engine service centre, bringing service information, repair booking, and customer management into one branded experience."
      storyTitle="Make it easier to understand the offer and take the next step"
      previewTitle="Service information meets customer journeys"
      steps={[
        {
          title: "Service discovery",
          text: "A focused digital presence for Mercedes engine services and repair information.",
        },
        {
          title: "Repair booking",
          text: "A booking journey gives customers a direct way to enquire about service and repairs.",
        },
        {
          title: "Customer management",
          text: "The site supports customer management alongside the service-centre experience.",
        },
      ]}
    />
  );
}
