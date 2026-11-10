import { LandingPage } from "@/components/landing/LandingPage";
import { eventContent } from "@/content/event";
import { landingMetadata } from "@/lib/metadata";

export const metadata = landingMetadata(eventContent);

export default function Page() {
  return <LandingPage content={eventContent} />;
}
