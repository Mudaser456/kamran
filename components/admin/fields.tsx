"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2, Upload } from "lucide-react";
import { DynIcon, ICON_NAMES } from "@/components/IconMap";

/* ---------- shared class helpers ---------- */
export const inputCls =
  "w-full rounded-md border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-accent";

export const btnGhost =
  "inline-flex items-center gap-1.5 rounded-md border border-white/15 px-2.5 py-1.5 text-xs font-semibold text-zinc-300 transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-30";

/* ---------- Field wrapper ---------- */
export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block text-left">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
        {label}
      </span>
      {children}
      {hint ? (
        <span className="mt-1 block text-[11px] text-zinc-500">{hint}</span>
      ) : null}
    </label>
  );
}

/* ---------- Inputs ---------- */
export function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      className={inputCls}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export function TextArea({
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <textarea
      rows={rows}
      className={inputCls}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export function NumberInput({
  value,
  onChange,
  min = 0,
  max = 100000,
  step = 1,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <input
      type="number"
      className={inputCls}
      value={Number.isFinite(value) ? value : 0}
      min={min}
      max={max}
      step={step}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}

/* ---------- Image field with upload ---------- */
export function ImageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    const fd = new FormData();
    fd.append("file", file);
    try {
      const r = await fetch("/api/uploads", { method: "POST", body: fd });
      const j = (await r.json()) as { url?: string; error?: string };
      if (r.ok && j.url) {
        onChange(j.url);
      } else {
        setError(j.error || "Upload failed");
      }
    } catch {
      setError("Upload failed");
    }
    setUploading(false);
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <Field label={label} hint={error ? "" : "Paste a URL or upload a file"}>
      <div className="flex items-start gap-3">
        <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-md border border-white/10 bg-zinc-900">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt=""
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <span className="text-[10px] text-zinc-600">No image</span>
          )}
        </div>
        <div className="flex-1 space-y-2">
          <TextInput
            value={value}
            onChange={onChange}
            placeholder="/images/example.png or https://..."
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className={btnGhost}
          >
            <Upload className="size-3.5" />
            {uploading ? "Uploading..." : "Upload image"}
          </button>
          {error ? <p className="text-xs text-red-400">{error}</p> : null}
        </div>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
        hidden
        onChange={handleFile}
      />
    </Field>
  );
}

/* ---------- Video field with upload ---------- */
export function VideoField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    const fd = new FormData();
    fd.append("file", file);
    try {
      const r = await fetch("/api/uploads", { method: "POST", body: fd });
      const j = (await r.json()) as { url?: string; error?: string };
      if (r.ok && j.url) {
        onChange(j.url);
      } else {
        setError(j.error || "Upload failed");
      }
    } catch {
      setError("Upload failed");
    }
    setUploading(false);
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <Field label={label} hint={error ? "" : "Paste a URL or upload an MP4/WebM (max 32 MB)"}>
      <div className="flex items-start gap-3">
        <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-md border border-white/10 bg-zinc-900">
          {value ? (
            <video
              src={`${value}#t=2.5`}
              muted
              playsInline
              preload="metadata"
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <span className="text-[10px] text-zinc-600">No video</span>
          )}
        </div>
        <div className="flex-1 space-y-2">
          <TextInput
            value={value}
            onChange={onChange}
            placeholder="/videos/example.mp4 or https://..."
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className={btnGhost}
          >
            <Upload className="size-3.5" />
            {uploading ? "Uploading..." : "Upload video"}
          </button>
          {error ? <p className="text-xs text-red-400">{error}</p> : null}
        </div>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="video/mp4,video/webm"
        hidden
        onChange={handleFile}
      />
    </Field>
  );
}

/* ---------- String list field (one item per line) ---------- */
export function LinesField({
  label,
  value,
  onChange,
  rows = 4,
  placeholder,
  hint = "One item per line",
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
  rows?: number;
  placeholder?: string;
  hint?: string;
}) {
  const items = Array.isArray(value) ? value : [];
  return (
    <Field label={label} hint={hint}>
      <TextArea
        value={items.join("\n")}
        onChange={(v) => onChange(v.split("\n"))}
        rows={rows}
        placeholder={placeholder}
      />
    </Field>
  );
}

/* ---------- Icon picker ---------- */
export function IconField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Field label={label}>
      <div className="flex items-center gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-white">
          <DynIcon name={value} className="size-5" />
        </span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={inputCls}
        >
          {ICON_NAMES.map((n) => (
            <option key={n} value={n} className="bg-zinc-900">
              {n}
            </option>
          ))}
        </select>
      </div>
    </Field>
  );
}

/* ---------- Card ---------- */
export function Card({
  title,
  desc,
  children,
}: {
  title?: string;
  desc?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-white/10 bg-coal/60 p-5 md:p-6">
      {title ? (
        <h3 className="font-display text-lg uppercase tracking-wide text-white">
          {title}
        </h3>
      ) : null}
      {desc ? <p className="mt-1 text-xs text-zinc-500">{desc}</p> : null}
      <div className={title || desc ? "mt-4 space-y-4" : "space-y-4"}>
        {children}
      </div>
    </section>
  );
}

/* ---------- Generic editable list ---------- */
export function ItemsList<T>({
  label,
  items,
  onChange,
  createItem,
  render,
  addLabel = "Add Item",
}: {
  label: string;
  items: T[];
  onChange: (items: T[]) => void;
  createItem: () => T;
  render: (
    item: T,
    update: (fn: (current: T) => T) => void,
    index: number,
  ) => ReactNode;
  addLabel?: string;
}) {
  function move(i: number, dir: -1 | 1) {
    const next = [...items];
    const j = i + dir;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  }
  function remove(i: number) {
    onChange(items.filter((_, idx) => idx !== i));
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          {label} ({items.length})
        </span>
        <button
          type="button"
          onClick={() => onChange([...items, createItem()])}
          className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          <Plus className="size-3.5" /> {addLabel}
        </button>
      </div>
      <div className="space-y-4">
        {items.map((item, i) => (
          <div
            key={i}
            className="rounded-lg border border-white/10 bg-white/[0.03] p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                Item #{i + 1}
              </span>
              <div className="flex gap-1">
                <button
                  type="button"
                  aria-label="Move up"
                  disabled={i === 0}
                  onClick={() => move(i, -1)}
                  className={btnGhost}
                >
                  <ArrowUp className="size-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Move down"
                  disabled={i === items.length - 1}
                  onClick={() => move(i, 1)}
                  className={btnGhost}
                >
                  <ArrowDown className="size-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Delete item"
                  onClick={() => remove(i)}
                  className="inline-flex items-center rounded-md border border-white/15 p-1.5 text-zinc-300 transition-colors hover:border-red-500/60 hover:text-red-400"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </div>
            {render(
              item,
              (fn) =>
                onChange(items.map((it, idx) => (idx === i ? fn(it) : it))),
              i,
            )}
          </div>
        ))}
        {items.length === 0 ? (
          <p className="rounded-lg border border-dashed border-white/10 p-6 text-center text-xs text-zinc-500">
            No items yet — add one.
          </p>
        ) : null}
      </div>
    </div>
  );
}
