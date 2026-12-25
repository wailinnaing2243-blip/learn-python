import { notFound } from "next/navigation";
import courses from "../../../../src/courses/data.json";
import WebCourse from "../../../../src/courses/WebCourse";

export function generateStaticParams() {
  return Object.entries(courses).flatMap(([course, data]) => [
    { course, unit: [] },
    ...data.units.map((_, i) => ({ course, unit: [String(i + 1)] })),
  ]);
}
export default async function Page({ params }) {
  const { course, unit = [] } = await params;
  if (!Object.hasOwn(courses, course) || unit.length > 1) notFound();
  const index = unit.length ? Number(unit[0]) - 1 : -1;
  if (
    unit.length &&
    (!courses[course].units[index] || String(index + 1) !== unit[0])
  )
    notFound();
  return <WebCourse key={course + index} slug={course} index={index} />;
}
