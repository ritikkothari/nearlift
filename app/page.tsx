import fs from "node:fs";
import path from "node:path";
import Script from "next/script";

// The landing page markup, carried over from the design as-is.
// It is read at build time, so the page is still statically rendered.
const markup = fs.readFileSync(
  path.join(process.cwd(), "app/_content/body.html"),
  "utf8",
);

export default function Home() {
  return (
    <>
      <div
        id="nl-root"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: markup }}
      />
      {/* Provides window.claude.use() backed by this app's API routes, then loads /nearlift/app.js. */}
      <Script src="/nearlift/claude-shim.js" strategy="afterInteractive" />
    </>
  );
}
