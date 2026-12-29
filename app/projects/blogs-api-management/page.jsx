import CaseStudy from "../../../components/CaseStudy";

export const metadata = {
  title: "Blogs API Management | Project Case Study",
  description: "A Django blog platform with an API, admin panel, and content management system.",
};

export default function BlogsApiManagementPage() {
  return (
    <CaseStudy
      projectId="blogs-api-management"
      intro="A blog platform that pairs a public reading experience with an API, an admin panel, and tools for managing written content."
      storyTitle="A content workflow with separate responsibilities"
      image="/blogs.png"
      previewTitle="The blog list endpoint in Django REST Framework"
      steps={[
        {
          title: "Public blog",
          text: "A visitor-facing place to browse and read published blog content.",
        },
        {
          title: "API layer",
          text: "An API supports the connection between blog content and the application.",
        },
        {
          title: "Content management",
          text: "An admin panel and CMS make it possible to manage the blog content.",
        },
      ]}
    />
  );
}
