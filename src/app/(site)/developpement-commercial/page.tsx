import ExpertisePage, { expertiseMetadata } from "@/components/expertise/ExpertisePage";

export const metadata = expertiseMetadata("developpement-commercial");

export default function Page() {
  return <ExpertisePage slug="developpement-commercial" />;
}
