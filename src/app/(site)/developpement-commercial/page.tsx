import ExpertisePage, { expertiseMetadata } from "@/components/expertise/ExpertisePage";

export const generateMetadata = () => expertiseMetadata("developpement-commercial");

export default function Page() {
  return <ExpertisePage slug="developpement-commercial" />;
}
