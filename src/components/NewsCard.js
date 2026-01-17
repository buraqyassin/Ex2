"use client";

import { useState } from "react";
import styles from "./NewsCard.module.css";

export default function NewsCard({ repo }) {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSummarize() {
    const apiKey = localStorage.getItem("apiKey");

    if (!apiKey) {
      alert("Please set your API key in Settings first");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: repo.description || repo.name,
          apiKey,
        }),
      });

      const data = await res.json();

      if (data.summary) {
        setSummary(data.summary);
      } else {
        setSummary("No summary returned.");
      }
    } catch (err) {
      setSummary("Summarization failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.card}>
      <h3>{repo.name}</h3>
      <p>{repo.description}</p>

      {summary && (
        <div className={styles.summary}>
          <strong>Summary:</strong>
          <p>{summary}</p>
        </div>
      )}

      <button
        onClick={handleSummarize}
        className={styles.summarizeButton}
        disabled={loading}
      >
        {loading ? "Summarizing..." : "Summarize"}
      </button>
    </div>
  );
}
