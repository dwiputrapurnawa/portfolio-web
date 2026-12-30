import { getPortfolioMetadata } from "@/app/i18n/metadata";
import PortfolioDocument from "@/components/PortfolioDocument";

export const metadata = getPortfolioMetadata("id");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PortfolioDocument locale="id">{children}</PortfolioDocument>;
}
