"use client";

import { useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { SEEDED_ASSETS } from "@/lib/seed-data";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export type CreativeInputValue = {
  mode: "seeded" | "custom";
  seededAssetId: string | null;
  concept: string;
  copy: string;
  imageBase64?: string;
  imageName?: string;
};

export function CreativeInput({
  value,
  onChange,
}: {
  value: CreativeInputValue;
  onChange: (v: CreativeInputValue) => void;
}) {
  const [imageError, setImageError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function selectSeeded(id: string) {
    const asset = SEEDED_ASSETS.find((a) => a.id === id);
    if (!asset) return;
    onChange({
      mode: "seeded",
      seededAssetId: id,
      concept: asset.concept,
      copy: asset.copy,
      imageBase64: undefined,
      imageName: undefined,
    });
  }

  function switchToCustom() {
    onChange({
      mode: "custom",
      seededAssetId: null,
      concept: "",
      copy: "",
      imageBase64: undefined,
      imageName: undefined,
    });
  }

  function handleFile(file: File | undefined) {
    setImageError(null);
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setImageError("Please upload an image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setImageError("Image must be under 5MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(",")[1] ?? "";
      onChange({ ...value, imageBase64: base64, imageName: file.name });
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {SEEDED_ASSETS.map((asset) => {
          const selected = value.mode === "seeded" && value.seededAssetId === asset.id;
          return (
            <button
              key={asset.id}
              type="button"
              onClick={() => selectSeeded(asset.id)}
              className="text-left"
            >
              <Card
                className={cn(
                  "p-4 h-full transition-all hover:border-accent/50 cursor-pointer",
                  selected && "border-accent ring-1 ring-accent bg-surface-2",
                )}
              >
                <p className="text-sm font-semibold leading-snug">{asset.name}</p>
                <p className="mt-1.5 text-xs text-muted line-clamp-3">{asset.copy}</p>
              </Card>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs uppercase tracking-wider text-muted-2">or paste your own</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <Card
        className={cn(
          "p-4 space-y-3",
          value.mode === "custom" && "border-accent/50",
        )}
      >
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted uppercase tracking-wide">
            Concept / headline
          </label>
          <input
            type="text"
            value={value.mode === "custom" ? value.concept : ""}
            onFocus={() => {
              if (value.mode !== "custom") switchToCustom();
            }}
            onChange={(e) => onChange({ ...value, mode: "custom", seededAssetId: null, concept: e.target.value })}
            placeholder="e.g. Hark clears your inbox before your coffee's done"
            className="w-full bg-surface-2 border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent placeholder:text-muted-2"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted uppercase tracking-wide">
            Copy / script (optional)
          </label>
          <textarea
            value={value.mode === "custom" ? value.copy : ""}
            onFocus={() => {
              if (value.mode !== "custom") switchToCustom();
            }}
            onChange={(e) => onChange({ ...value, mode: "custom", seededAssetId: null, copy: e.target.value })}
            placeholder="Paste the body copy, script, or voiceover..."
            rows={3}
            className="w-full bg-surface-2 border border-border rounded-md px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent placeholder:text-muted-2"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted uppercase tracking-wide">
            Image (optional)
          </label>
          {value.imageBase64 ? (
            <div className="flex items-center gap-2 bg-surface-2 border border-border rounded-md px-3 py-2 text-sm">
              <ImagePlus className="h-4 w-4 text-accent shrink-0" />
              <span className="truncate flex-1">{value.imageName}</span>
              <button
                type="button"
                onClick={() => onChange({ ...value, imageBase64: undefined, imageName: undefined })}
                className="text-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 text-sm text-muted hover:text-foreground border border-dashed border-border rounded-md px-3 py-2 w-full justify-center transition-colors hover:border-accent/50"
            >
              <ImagePlus className="h-4 w-4" />
              Upload creative image
            </button>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              if (value.mode !== "custom") switchToCustom();
              handleFile(e.target.files?.[0]);
            }}
          />
          {imageError && <p className="text-xs text-rethink">{imageError}</p>}
        </div>
      </Card>
    </div>
  );
}
