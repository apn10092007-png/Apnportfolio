import { useRef, useState } from 'react';
import { Image as ImageIcon, Loader2, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import {
  deletePortfolioImageByUrl,
  uploadPortfolioImage,
  type MediaFolder,
} from '@/lib/storage';

interface ImageUploaderProps {
  label: string;
  value: string | null;
  folder: MediaFolder;
  aspectClass?: string;
  onChange: (newUrl: string | null) => void;
}

export function ImageUploader({
  label,
  value,
  folder,
  aspectClass = 'aspect-[16/10]',
  onChange,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      const previousUrl = value;
      const uploadedUrl = await uploadPortfolioImage(file, folder);
      onChange(uploadedUrl);
      if (previousUrl) {
        void deletePortfolioImageByUrl(previousUrl);
      }
      toast.success('Image uploaded successfully. Save changes to persist.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to upload image.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleRemove = async () => {
    const previousUrl = value;
    onChange(null);
    if (previousUrl) {
      await deletePortfolioImageByUrl(previousUrl);
    }
    toast.success('Image removed. Save changes to persist.');
  };

  return (
    <div className="space-y-2.5">
      <span className="block text-sm font-semibold text-foreground">{label}</span>

      <div
        className={`relative overflow-hidden rounded-2xl border border-dashed border-border bg-background/60 ${aspectClass} flex items-center justify-center`}
      >
        {value ? (
          <img src={value} alt={label} className="h-full w-full object-contain object-center" />
        ) : (
          <div className="flex flex-col items-center gap-2 text-muted-foreground p-4 text-center">
            <ImageIcon className="h-8 w-8 opacity-60" />
            <span className="text-xs">No image uploaded (PNG, JPG, WebP, SVG ≤ 5MB)</span>
          </div>
        )}

        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm text-white">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif"
          className="hidden"
          onChange={(e) => void handleFileChange(e.target.files?.[0])}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
        >
          <Upload className="h-3.5 w-3.5" />
          {value ? 'Replace Image' : 'Upload Image'}
        </button>

        {value && (
          <button
            type="button"
            onClick={() => void handleRemove()}
            disabled={uploading}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-red-400 hover:border-red-500/50 hover:bg-red-500/10 disabled:opacity-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Remove
          </button>
        )}
      </div>
    </div>
  );
}
