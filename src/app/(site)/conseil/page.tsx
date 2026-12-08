import ExpertisePage, { expertiseMetadata } from "@/components/expertise/ExpertisePage";

export const generateMetadata = () => expertiseMetadata("conseil");

export default function Page() {
  return <ExpertisePage slug="conseil" />;
}
