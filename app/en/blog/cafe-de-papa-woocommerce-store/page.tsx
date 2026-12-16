import { BlogCaseArticle, caseMetadata } from "@/components/site/blog-case-studies";

export const metadata = caseMetadata("cafe", "en");

export default function Page() {
  return <BlogCaseArticle caseKey="cafe" language="en" />;
}
