import { useState, type FormEvent } from 'react';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { adminUpsertProfile } from '@/lib/api';
import type { Profile } from '@/types/portfolio';
import { ImageUploader } from './ImageUploader';

interface HeroPanelProps {
  profile: Profile;
  onSaved: (next: Profile) => void;
}

const inputCls =
  'w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';

export function HeroPanel({ profile, onSaved }: HeroPanelProps) {
  const [form, setForm] = useState<Omit<Profile, 'updated_at'>>({
    id: 1,
    name: profile.name,
    role: profile.role,
    hero_line_1: profile.hero_line_1,
    hero_line_2: profile.hero_line_2,
    introduction: profile.introduction,
    hero_image_url: profile.hero_image_url,
    about_heading: profile.about_heading,
    about_text: profile.about_text,
    about_image_url: profile.about_image_url,
    email: profile.email,
    primary_cta_label: profile.primary_cta_label,
    primary_cta_link: profile.primary_cta_link,
    secondary_cta_label: profile.secondary_cta_label,
    secondary_cta_link: profile.secondary_cta_link,
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.role.trim()) {
      toast.error('Name and professional title are required.');
      return;
    }
    setSaving(true);
    try {
      const updated = await adminUpsertProfile(form);
      onSaved(updated);
      toast.success('Hero & About profile updated.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Hero &amp; About</h2>
          <p className="text-sm text-muted-foreground">
            Manage your headline, bio, profile portrait, and hero CTAs.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Changes
        </button>
      </div>

      {/* Image Uploaders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-3xl border border-border bg-card p-6">
        <ImageUploader
          label="Hero Portrait Image"
          value={form.hero_image_url}
          folder="profile"
          aspectClass="aspect-[4/5] max-h-[300px]"
          onChange={(url) => setForm((prev) => ({ ...prev, hero_image_url: url }))}
        />
        <ImageUploader
          label="About Section Visual (optional)"
          value={form.about_image_url}
          folder="profile"
          aspectClass="aspect-[4/3] max-h-[300px]"
          onChange={(url) => setForm((prev) => ({ ...prev, about_image_url: url }))}
        />
      </div>

      {/* Identity & Headline */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 rounded-3xl border border-border bg-card p-6">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-foreground">Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className={inputCls}
            required
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-foreground">
            Professional Title
          </label>
          <input
            type="text"
            value={form.role}
            onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
            className={inputCls}
            required
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-foreground">
            Hero Line 1
          </label>
          <input
            type="text"
            value={form.hero_line_1}
            onChange={(e) => setForm((p) => ({ ...p, hero_line_1: e.target.value }))}
            className={inputCls}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-foreground">
            Hero Line 2 (accent color)
          </label>
          <input
            type="text"
            value={form.hero_line_2}
            onChange={(e) => setForm((p) => ({ ...p, hero_line_2: e.target.value }))}
            className={inputCls}
          />
        </div>
        <div className="md:col-span-2">
          <label className="mb-1.5 block text-sm font-semibold text-foreground">
            Hero Introduction
          </label>
          <textarea
            rows={3}
            value={form.introduction}
            onChange={(e) => setForm((p) => ({ ...p, introduction: e.target.value }))}
            className={inputCls}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-foreground">
            Primary CTA Label
          </label>
          <input
            type="text"
            value={form.primary_cta_label}
            onChange={(e) => setForm((p) => ({ ...p, primary_cta_label: e.target.value }))}
            className={inputCls}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-foreground">
            Primary CTA Link
          </label>
          <input
            type="text"
            value={form.primary_cta_link}
            onChange={(e) => setForm((p) => ({ ...p, primary_cta_link: e.target.value }))}
            className={inputCls}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-foreground">
            Secondary CTA Label
          </label>
          <input
            type="text"
            value={form.secondary_cta_label}
            onChange={(e) => setForm((p) => ({ ...p, secondary_cta_label: e.target.value }))}
            className={inputCls}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-foreground">
            Secondary CTA Link
          </label>
          <input
            type="text"
            value={form.secondary_cta_link}
            onChange={(e) => setForm((p) => ({ ...p, secondary_cta_link: e.target.value }))}
            className={inputCls}
          />
        </div>
      </div>

      {/* About Section */}
      <div className="space-y-4 rounded-3xl border border-border bg-card p-6">
        <h3 className="text-lg font-bold text-foreground">About Content</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-foreground">
              About Heading
            </label>
            <input
              type="text"
              value={form.about_heading}
              onChange={(e) => setForm((p) => ({ ...p, about_heading: e.target.value }))}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-foreground">
              Profile Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className={inputCls}
            />
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-foreground">
            About Bio Text
          </label>
          <textarea
            rows={4}
            value={form.about_text}
            onChange={(e) => setForm((p) => ({ ...p, about_text: e.target.value }))}
            className={inputCls}
          />
        </div>
      </div>
    </form>
  );
}
