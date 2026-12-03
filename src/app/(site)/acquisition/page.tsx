import ExpertisePage, { expertiseMetadata } from "@/components/expertise/ExpertisePage";

export const metadata = expertiseMetadata("acquisition");

export default function Page() {
  return <ExpertisePage slug="acquisition" />;
}
