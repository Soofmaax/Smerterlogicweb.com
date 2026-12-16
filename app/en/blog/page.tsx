import { BlogCaseStudies, blogMetadata } from "@/components/site/blog-case-studies";

export const metadata = blogMetadata("en");

export default function Page() {
  return <BlogCaseStudies language="en" />;
}
