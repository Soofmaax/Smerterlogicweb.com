import { BlogCaseArticle, caseMetadata } from "@/components/site/blog-case-studies";

export const metadata = caseMetadata("cafe", "fr");

export default function Page() {
  return <BlogCaseArticle caseKey="cafe" language="fr" />;
}
