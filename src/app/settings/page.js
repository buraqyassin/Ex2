"use client";

import { useState, useEffect } from "react";

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState("");

  useEffect(() => {
    const savedKey = localStorage.getItem("apiKey");
    if (savedKey) {
      setApiKey(savedKey);
    }
  }, []);

  function handleSave() {
    localStorage.setItem("apiKey", apiKey);
    alert("API key saved successfully");
  }

  return (
    <main style={{ padding: "40px", maxWidth: "600px" }}>
      <h1>Settings</h1>

      <label style={{ display: "block", marginBottom: "8px" }}>
        AI API Key
      </label>

      <input
        type="password"
        value={apiKey}
        onChange={(e) => setApiKey(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "12px",
          fontSize: "14px",
        }}
      />

      <button onClick={handleSave}>
        Save
      </button>
    </main>
  );
}
