import CaseStudy from "../../../components/CaseStudy";

export const metadata = {
  title: "Image Gallery App | Project Case Study",
  description: "A responsive React image gallery with search, categories, and a clean layout.",
};

export default function ImageGalleryPage() {
  return (
    <CaseStudy
      projectId="image-gallery"
      intro="A personal image gallery with a clean layout that helps visitors search and browse images by category, on both large and small screens."
      storyTitle="Find a photo, explore a category, enjoy the view"
      previewTitle="A calm canvas for images"
      steps={[
        {
          title: "Search with ease",
          text: "A search interaction helps visitors get to the images they are looking for.",
        },
        {
          title: "Explore categories",
          text: "Category browsing gives the collection an easy-to-scan structure.",
        },
        {
          title: "Responsive by design",
          text: "A responsive layout keeps the gallery comfortable across screen sizes.",
        },
      ]}
    />
  );
}
