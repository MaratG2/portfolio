import Greeting, { greetingMetadata, greetingViewport } from "../_components/greeting";

export const metadata = greetingMetadata("ru");
export const viewport = greetingViewport;

export default function Home() {
  return <Greeting lang="ru" />;
}
