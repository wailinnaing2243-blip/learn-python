import { notFound } from "next/navigation";
import WebEditor from "../../../src/courses/WebEditor";
import courses from "../../../src/courses/data.json";
export function generateStaticParams() {
  return Object.keys(courses).map((slug) => ({ slug }));
}
export default async function Page({ params }) {
  const { slug } = await params;
  if (!Object.hasOwn(courses, slug)) notFound();
  return <WebEditor key={slug} slug={slug} />;
}
