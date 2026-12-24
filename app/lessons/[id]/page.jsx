import { notFound } from "next/navigation";
import { lessons } from "../../../src/lessons";
import Editor from "../../../src/Editor";
export function generateStaticParams() {
  return lessons.map((_, i) => ({ id: String(i + 1) }));
}
export default async function Page({ params }) {
  const { id } = await params;
  const index = Number(id) - 1;
  if (String(index + 1) !== id || !lessons[index]) notFound();
  return <Editor key={index} index={index} />;
}
