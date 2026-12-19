import PageView, { pageMetadata } from "@/components/PageView";

export const metadata = pageMetadata("the-art-of-living");

export default function Page() {
  return <PageView slug="the-art-of-living" />;
}
