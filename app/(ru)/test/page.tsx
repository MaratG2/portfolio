import PictureBook, { bookMetadata, bookViewport } from "../../_components/picture-book";

export const metadata = bookMetadata("ru");
export const viewport = bookViewport;

export default function Page() {
  return <PictureBook lang="ru" />;
}
