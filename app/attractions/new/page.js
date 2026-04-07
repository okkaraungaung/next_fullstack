"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function page() {
  const [form, setForm] = useState({
    name: "",
    detail: "",
    coverimage: "",
    latitude: "",
    longitude: "",
  });
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/attractions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          latitude: form.latitude ? Number(form.latitude) : null,
          longitude: form.longitude ? Number(form.longitude) : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Create failed");
      console.log(data);

      router.push("/attractions/" + data.id);
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <div style={{ maxWidth: 640, margin: "24px auto" }}>
      <h1>Create Attraction</h1>
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={onChange}
          required
        ></input>
        <input
          name="coverimage"
          placeholder="Cover Image URL"
          value={form.coverimage}
          onChange={onChange}
          required
        ></input>
        <textarea
          name="detail"
          placeholder="Detail"
          value={form.detail}
          onChange={onChange}
          rows={4}
        ></textarea>
        <input
          name="latitude"
          placeholder="Latitude"
          value={form.latitude}
          onChange={onChange}
        ></input>
        <input
          name="longitude"
          placeholder="Longitude"
          value={form.longitude}
          onChange={onChange}
        ></input>
        <button disabled={saving}>{saving ? "Saving" : "Create"}</button>
        {error && <div style={{ color: "crimson" }}>{error}</div>}
      </form>
      <p>
        <Link href={"/attractions"}>Back</Link>
      </p>
    </div>
  );
}
