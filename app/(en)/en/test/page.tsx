import PictureBook, { bookMetadata, bookViewport } from "../../../_components/picture-book";

export const metadata = bookMetadata("en");
export const viewport = bookViewport;

export default function Page() {
  return <PictureBook lang="en" />;
}
