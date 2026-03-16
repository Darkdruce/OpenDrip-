"use client";
import { useState } from "react";

interface Contributor {
  login: string;
  score: number;
  share: number;
  commits: number;
  mergedPRs: number;
  issuesResolved: number;
}

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export default function Dashboard() {
  const [owner, setOwner] = useState("");
  const [repo, setRepo] = useState("");
  const [contributors, setContributors] = useState<Contributor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchContributors() {
    if (!owner || !repo) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API}/contributors/${owner}/${repo}`);
      if (!res.ok) throw new Error(await res.text());
      setContributors(await res.json());
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 800, margin: "0 auto", padding: 32 }}>
      <h1>🌊 OpenDrip</h1>
      <p>Continuous funding for open-source contributors.</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        <input
          placeholder="owner"
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
          style={{ padding: 8, flex: 1 }}
        />
        <input
          placeholder="repo"
          value={repo}
          onChange={(e) => setRepo(e.target.value)}
          style={{ padding: 8, flex: 1 }}
        />
        <button onClick={fetchContributors} disabled={loading} style={{ padding: "8px 16px" }}>
          {loading ? "Loading..." : "Fetch Contributors"}
        </button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {contributors.length > 0 && (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f0f0f0" }}>
              <th style={th}>Contributor</th>
              <th style={th}>Commits</th>
              <th style={th}>PRs</th>
              <th style={th}>Issues</th>
              <th style={th}>Score</th>
              <th style={th}>Share</th>
            </tr>
          </thead>
          <tbody>
            {contributors.map((c) => (
              <tr key={c.login}>
                <td style={td}>{c.login}</td>
                <td style={td}>{c.commits}</td>
                <td style={td}>{c.mergedPRs}</td>
                <td style={td}>{c.issuesResolved}</td>
                <td style={td}>{c.score.toFixed(1)}</td>
                <td style={td}>{(c.share * 100).toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}

const th: React.CSSProperties = { padding: 10, textAlign: "left", borderBottom: "1px solid #ddd" };
const td: React.CSSProperties = { padding: 10, borderBottom: "1px solid #eee" };
