import { ServicePage, serviceMetadata } from "@/components/sections/service/ServicePage";

export const metadata = serviceMetadata("websites");

export default function Page() {
  return <ServicePage slug="websites" />;
}
