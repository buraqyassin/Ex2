"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";
import NewsCard from "../components/NewsCard";

export default function Home() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState("github"); // github | huggingface

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const endpoint =
        source === "github" ? "/api/trending" : "/api/hf-trending";
      const res = await fetch(endpoint);
      const data = await res.json();
      setRepos(data.items);
      setLoading(false);
    }
    fetchData();
  }, [source]);

  if (loading) {
    return <p className={styles.loading}>Loading AI trends…</p>;
  }

  return (
    <main className={styles.container}>
      <div className={styles.topBar}>
        <div className={styles.toggle}>
          <button
            className={`${styles.toggleBtn} ${
              source === "github" ? styles.active : ""
            }`}
            onClick={() => setSource("github")}
          >
            GitHub
          </button>
          <button
            className={`${styles.toggleBtn} ${
              source === "huggingface" ? styles.active : ""
            }`}
            onClick={() => setSource("huggingface")}
          >
            Hugging Face
          </button>
        </div>

        <a href="/settings" className={styles.settingsLink}>
          Settings
        </a>
      </div>

      <h1 className={styles.title}>AI Trends</h1>

      {repos.map((repo) => (
        <NewsCard key={repo.id} repo={repo} />
      ))}
    </main>
  );
}
