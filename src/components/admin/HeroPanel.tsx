import { useEffect, useState, type FormEvent } from 'react';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { adminUpdateProfileImages } from '@/lib/api';
import type { Profile } from '@/types/portfolio';
import { ImageUploader } from './ImageUploader';

interface HeroPanelProps {
  profile: Profile;
  onSaved: (next: Profile) => void;
}

export function HeroPanel({ profile, onSaved }: HeroPanelProps) {
  const [heroImageUrl, setHeroImageUrl] = useState<string | null>(profile.hero_image_url);
  const [aboutImageUrl, setAboutImageUrl] = useState<string | null>(profile.about_image_url);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setHeroImageUrl(profile.hero_image_url);
    setAboutImageUrl(profile.about_image_url);
  }, [profile.hero_image_url, profile.about_image_url]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await adminUpdateProfileImages({
        hero_image_url: heroImageUrl,
        about_image_url: aboutImageUrl,
      });
      onSaved({
        ...profile,
        hero_image_url: updated.hero_image_url,
        about_image_url: updated.about_image_url,
      });
      toast.success('Profile images updated.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save profile images.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Profile Images</h2>
          <p className="text-sm text-muted-foreground">
            Upload, replace, or remove your Hero portrait and optional About visual via Supabase
            Storage. Hero and About text content is managed directly in frontend code (
            <span className="font-mono text-xs">src/data/staticContent.ts</span>).
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Images
        </button>
      </div>

      {/* Image Uploaders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-3xl border border-border bg-card p-6">
        <ImageUploader
          label="Hero Portrait Image"
          value={heroImageUrl}
          folder="profile"
          aspectClass="aspect-[4/5] max-h-[300px]"
          onChange={setHeroImageUrl}
        />
        <ImageUploader
          label="About Section Visual (optional)"
          value={aboutImageUrl}
          folder="profile"
          aspectClass="aspect-[4/3] max-h-[300px]"
          onChange={setAboutImageUrl}
        />
      </div>
    </form>
  );
}
