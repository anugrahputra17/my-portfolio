import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { CTASection } from "@/components/sections/CTASection";
import { languageAlternates, localePath } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const tHome = await getTranslations({ locale, namespace: "home" });
  const tHero = await getTranslations({ locale, namespace: "hero" });

  const title = `${tHome("name")} — ${tHome("role")}`;
  const description = tHero("tagline");

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: localePath(locale, "/"),
      languages: languageAlternates("/"),
    },
    openGraph: {
      title,
      description,
      url: localePath(locale, "/"),
      type: "profile",
      firstName: "Muhammad Anugrah",
      lastName: "Putra Solehudin",
    },
  };
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExpertiseSection />
      <ProjectsSection />
      <ExperienceSection />
      <CertificationsSection />
      <CTASection />
    </>
  );
}
