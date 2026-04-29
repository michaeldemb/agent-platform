export default function HomePage() {
  return (
    <main style={{ padding: "2rem", maxWidth: 960, margin: "0 auto" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
        Agent Platform
      </h1>
      <p style={{ color: "#9aa3ac", marginTop: 0 }}>
        v0.1 scaffold. Real UIs land in subsequent iterations.
      </p>

      <h2 style={{ fontSize: "1.25rem", marginTop: "2rem" }}>What works</h2>
      <ul>
        <li>Monorepo + Prisma schema</li>
        <li>Core types + policy resolver + token parsers</li>
        <li>Worker queue wiring (stub)</li>
      </ul>

      <h2 style={{ fontSize: "1.25rem", marginTop: "2rem" }}>Next</h2>
      <ul>
        <li>Auth.js + login</li>
        <li>Agents / Tools / Skills / Policies CRUD</li>
        <li>Workflow JSON CRUD</li>
        <li>Scheduler + executors</li>
        <li>Live job view (SSE)</li>
      </ul>
    </main>
  );
}
