import type { Metadata } from "next";
import AboutPage from "@/components/marketing/AboutPage";
import JsonLd from "@/components/seo/JsonLd";
import { aboutPeopleSchema, breadcrumbSchema, organizationSchema } from "@/lib/schema";
import { OG_IMAGE } from "@/lib/seo";

const title = "The Team Behind Elyst AI";
const description = "The team behind Elyst AI, and how we audit, build, and hand over AI systems.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { type: "website", siteName: "Elyst AI", url: "/about", title, description, locale: "en_US", images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
};

export default function About() {
  return (
    <>
      <JsonLd data={[organizationSchema, aboutPeopleSchema, breadcrumbSchema("About", "/about")]} />
      <AboutPage />
    </>
  );
}
