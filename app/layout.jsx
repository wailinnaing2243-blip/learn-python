import "./style.css";
import { StudyShell } from "../src/StudyShell";
export const metadata = { title: "PyTrail — Learn Python" };
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <StudyShell>{children}</StudyShell>
      </body>
    </html>
  );
}
