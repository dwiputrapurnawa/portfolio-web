import { getBanyuatisMetadata } from "@/app/i18n/banyuatis-case-study";
import BanyuatisCaseStudy from "@/components/BanyuatisCaseStudy";

export const metadata = getBanyuatisMetadata("id");

export default function Page() {
  return <BanyuatisCaseStudy locale="id" />;
}
