import { LandingPage } from "@/components/landing/LandingPage";
import { mobileAppContent } from "@/content/mobile-app";
import { landingMetadata } from "@/lib/metadata";

export const metadata = landingMetadata(mobileAppContent);

export default function Page() {
  return <LandingPage content={mobileAppContent} />;
}
