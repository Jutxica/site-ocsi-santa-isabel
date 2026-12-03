"use client";

import { useState, useRef } from "react";
import { Upload, FileText } from "lucide-react";

interface UploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: string;
  accept?: string;
  isPdf?: boolean;
}

export function UploadField({
  label,
  value,
  onChange,
  folder,
  accept = "image/jpeg,image/png,image/webp,image/svg+xml",
  isPdf = false,
}: UploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("folder", folder);
      const res = await fetch("/api/cms/upload", {
        method: "POST",
        body: form,
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) {
        setError(json.error || "Erro ao carregar ficheiro.");
      } else {
        onChange(json.url);
      }
    } catch {
      setError("Falha de ligação ao carregar ficheiro.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-ink-muted">
        {label}
      </label>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        {value && !isPdf && (
          <img
            src={value}
            alt="Preview"
            className="w-16 h-12 rounded-lg object-cover border border-sand-dark bg-sand shrink-0"
          />
        )}
        {value && isPdf && (
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-forest bg-sage/60 rounded-lg shrink-0"
          >
            <FileText className="w-4 h-4" />
            PDF
          </a>
        )}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={isPdf ? "/uploads/docs/relatorio.pdf" : "/images/..."}
          className="flex-1 w-full px-3 py-2 text-xs font-mono rounded-lg border border-sand-dark bg-white text-ink"
        />
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFile}
          className="hidden"
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-forest bg-sage hover:bg-sage-mid/35 rounded-lg shrink-0 transition-colors disabled:opacity-50"
        >
          <Upload className="w-3.5 h-3.5" />
          {uploading ? "A enviar..." : "Carregar"}
        </button>
      </div>
      {error && <p className="text-xs text-[#B91C1C]">{error}</p>}
    </div>
  );
}
