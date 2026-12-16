import { BlogCaseStudies, blogMetadata } from "@/components/site/blog-case-studies";

export const metadata = blogMetadata("fr");

export default function Page() {
  return <BlogCaseStudies language="fr" />;
}
