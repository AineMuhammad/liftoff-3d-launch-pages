import { LandingPage } from "@/components/landing/LandingPage";
import { saasContent } from "@/content/saas";
import { landingMetadata } from "@/lib/metadata";

export const metadata = landingMetadata(saasContent);

export default function Page() {
  return <LandingPage content={saasContent} />;
}
