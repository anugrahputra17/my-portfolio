import { getTranslations } from "next-intl/server";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { CTASection } from "@/components/CTASection";

export async function generateMetadata() {
  const t = await getTranslations("home");
  return {
    title: `${t("name")} — ${t("role")}`,
    description: t("tagline"),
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
