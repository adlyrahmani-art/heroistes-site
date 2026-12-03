import ExpertisePage, { expertiseMetadata } from "@/components/expertise/ExpertisePage";

export const metadata = expertiseMetadata("branding");

export default function Page() {
  return <ExpertisePage slug="branding" />;
}
