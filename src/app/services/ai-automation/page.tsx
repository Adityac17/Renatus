import { ServicePage, serviceMetadata } from "@/components/sections/service/ServicePage";

export const metadata = serviceMetadata("ai-automation");

export default function Page() {
  return <ServicePage slug="ai-automation" />;
}
