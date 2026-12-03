import ExpertisePage, { expertiseMetadata } from "@/components/expertise/ExpertisePage";

export const metadata = expertiseMetadata("conseil");

export default function Page() {
  return <ExpertisePage slug="conseil" />;
}
