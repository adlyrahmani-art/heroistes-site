import ExpertisePage, { expertiseMetadata } from "@/components/expertise/ExpertisePage";

export const generateMetadata = () => expertiseMetadata("branding");

export default function Page() {
  return <ExpertisePage slug="branding" />;
}
