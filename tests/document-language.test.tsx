import { render } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { expect, it, vi } from "vitest";
import { DocumentLanguage } from "@/components/site/document-language";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));

it("keeps the document language in sync across client-side navigation", () => {
  vi.mocked(usePathname).mockReturnValue("/services");
  const view = render(<DocumentLanguage />);
  expect(document.documentElement.lang).toBe("fr");
  vi.mocked(usePathname).mockReturnValue("/en/services");
  view.rerender(<DocumentLanguage />);
  expect(document.documentElement.lang).toBe("en");
  vi.mocked(usePathname).mockReturnValue("/engagement-associatif");
  view.rerender(<DocumentLanguage />);
  expect(document.documentElement.lang).toBe("fr");
});
