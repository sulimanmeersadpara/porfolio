import CaseStudy from "../../../components/CaseStudy";

export const metadata = {
  title: "Range Rover Repairs | Project Case Study",
  description: "A vehicle repair and maintenance platform with service booking and tracking.",
};

export default function RangeRoverRepairsPage() {
  return (
    <CaseStudy
      projectId="range-rover-repairs"
      intro="A focused digital platform for vehicle repair and maintenance, designed to help customers understand available services and take the next step through booking and tracking."
      storyTitle="Useful steps before, during, and after a repair enquiry"
      previewTitle="An interface built around the repair journey"
      steps={[
        {
          title: "Explore services",
          text: "Present vehicle repair and maintenance information in an accessible online experience.",
        },
        {
          title: "Book a service",
          text: "Give customers a clear route to request repair and maintenance support.",
        },
        {
          title: "Track progress",
          text: "Service tracking keeps the customer journey connected beyond the initial booking.",
        },
      ]}
    />
  );
}
