import Greeting, { greetingMetadata, greetingViewport } from "../../_components/greeting";

export const metadata = greetingMetadata("en");
export const viewport = greetingViewport;

export default function Home() {
  return <Greeting lang="en" />;
}
