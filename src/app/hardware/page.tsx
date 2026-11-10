import { LandingPage } from "@/components/landing/LandingPage";
import { hardwareContent } from "@/content/hardware";
import { landingMetadata } from "@/lib/metadata";

export const metadata = landingMetadata(hardwareContent);

export default function Page() {
  return <LandingPage content={hardwareContent} />;
}
