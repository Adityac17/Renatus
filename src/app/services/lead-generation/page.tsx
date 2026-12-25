import { ServicePage, serviceMetadata } from "@/components/sections/service/ServicePage";

export const metadata = serviceMetadata("lead-generation");

export default function Page() {
  return <ServicePage slug="lead-generation" />;
}
