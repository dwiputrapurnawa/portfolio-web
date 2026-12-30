import { getPortfolioMetadata } from "@/app/i18n/metadata";
import PortfolioDocument from "@/components/PortfolioDocument";

export const metadata = getPortfolioMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PortfolioDocument locale="en">{children}</PortfolioDocument>;
}
