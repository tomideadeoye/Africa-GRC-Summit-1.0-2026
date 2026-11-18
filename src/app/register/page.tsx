import type { Metadata } from "next";
import Registration from "@/components/Registration/Registration";
import Footer from "@/components/Footer/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, graph, breadcrumbNode, organizationNode, eventNode } from "@/lib/seo";

export const metadata: Metadata = {
  // Short title; layout.tsx appends "| Africa GRC Summit" via the title template.
  title: "Register — 21–22 October 2026",
  description:
    "Register for the 1st Annual Africa GRC Summit, 21–22 October 2026 at the Sheraton Lagos Hotel. Conference, Full Summit and Industry passes for boards, C-suite and risk practitioners.",
  alternates: { canonical: "/register" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/register`,
    // Short title; layout.tsx appends "| Africa GRC Summit" via the title template.
  title: "Register — 21–22 October 2026",
    description:
      "Conference, Full Summit and Industry passes for Africa's executive forum on governance, risk and compliance.",
  },
};

export default function RegisterPage() {
  return (
    <main>
      <JsonLd
        data={graph([
          organizationNode(),
          eventNode(),
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Register", path: "/register" },
          ]),
        ])}
      />
      <Registration />
      <Footer />
    </main>
  );
}
