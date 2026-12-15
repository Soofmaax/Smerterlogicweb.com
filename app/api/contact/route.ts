import { handleContact } from "@/lib/contact-handler";

export function POST(request: Request) {
  return handleContact(request);
}
