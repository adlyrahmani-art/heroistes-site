import ExpertisePage, { expertiseMetadata } from "@/components/expertise/ExpertisePage";

export const generateMetadata = () => expertiseMetadata("acquisition");

export default function Page() {
  return <ExpertisePage slug="acquisition" />;
}
