import { BlogCaseArticle, caseMetadata } from "@/components/site/blog-case-studies";

export const metadata = caseMetadata("bms", "en");

export default function Page() {
  return <BlogCaseArticle caseKey="bms" language="en" />;
}
