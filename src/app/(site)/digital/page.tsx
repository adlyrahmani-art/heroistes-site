import ExpertisePage, { expertiseMetadata } from "@/components/expertise/ExpertisePage";

export const generateMetadata = () => expertiseMetadata("digital");

export default function Page() {
  return <ExpertisePage slug="digital" />;
}
