import { useState, type FormEvent } from 'react';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { adminUpsertSettings } from '@/lib/api';
import type { SiteSettings } from '@/types/portfolio';

interface SettingsPanelProps {
  settings: SiteSettings;
  onSaved: (next: SiteSettings) => void;
}

const inputCls =
  'w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';

export function SettingsPanel({ settings, onSaved }: SettingsPanelProps) {
  const [form, setForm] = useState<Omit<SiteSettings, 'updated_at'>>({
    id: 1,
    default_theme: settings.default_theme,
    email: settings.email,
    whatsapp_country_code: settings.whatsapp_country_code,
    whatsapp_number: settings.whatsapp_number,
    linkedin_url: settings.linkedin_url,
    github_url: settings.github_url,
    instagram_url: settings.instagram_url,
    x_url: settings.x_url,
    youtube_url: settings.youtube_url,
    behance_url: settings.behance_url,
    footer_tagline: settings.footer_tagline,
    copyright_text: settings.copyright_text,
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.email.trim()) {
      toast.error('Contact email is required.');
      return;
    }
    setSaving(true);
    try {
      const updated = await adminUpsertSettings(form);
      onSaved(updated);
      toast.success('Site settings saved.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">General Settings</h2>
          <p className="text-sm text-muted-foreground">
            Contact details, WhatsApp enquiry number, social links, and footer content.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Settings
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 rounded-3xl border border-border bg-card p-6">
        <div className="md:col-span-2">
          <label className="mb-1.5 block text-sm font-semibold">Contact Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            className={inputCls}
            required
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold">WhatsApp Country Code</label>
          <input
            type="text"
            value={form.whatsapp_country_code}
            onChange={(e) => setForm((p) => ({ ...p, whatsapp_country_code: e.target.value }))}
            placeholder="+91"
            className={inputCls}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold">WhatsApp Number</label>
          <input
            type="tel"
            value={form.whatsapp_number}
            onChange={(e) => setForm((p) => ({ ...p, whatsapp_number: e.target.value }))}
            placeholder="Digits only (e.g. 9876543210)"
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 rounded-3xl border border-border bg-card p-6">
        <h3 className="md:col-span-2 text-base font-bold text-foreground">
          Social Profile URLs (leave blank to hide icons)
        </h3>
        <div>
          <label className="mb-1.5 block text-xs font-semibold">GitHub URL</label>
          <input
            type="url"
            value={form.github_url}
            onChange={(e) => setForm((p) => ({ ...p, github_url: e.target.value }))}
            placeholder="https://github.com/username"
            className={inputCls}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold">LinkedIn URL</label>
          <input
            type="url"
            value={form.linkedin_url}
            onChange={(e) => setForm((p) => ({ ...p, linkedin_url: e.target.value }))}
            placeholder="https://linkedin.com/in/username"
            className={inputCls}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold">Instagram URL</label>
          <input
            type="url"
            value={form.instagram_url}
            onChange={(e) => setForm((p) => ({ ...p, instagram_url: e.target.value }))}
            placeholder="https://instagram.com/username"
            className={inputCls}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold">YouTube URL</label>
          <input
            type="url"
            value={form.youtube_url}
            onChange={(e) => setForm((p) => ({ ...p, youtube_url: e.target.value }))}
            placeholder="https://youtube.com/@handle"
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 rounded-3xl border border-border bg-card p-6">
        <h3 className="md:col-span-2 text-base font-bold text-foreground">Footer &amp; Theme</h3>
        <div>
          <label className="mb-1.5 block text-xs font-semibold">Footer Tagline</label>
          <input
            type="text"
            value={form.footer_tagline}
            onChange={(e) => setForm((p) => ({ ...p, footer_tagline: e.target.value }))}
            className={inputCls}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold">Default Theme</label>
          <select
            value={form.default_theme}
            onChange={(e) =>
              setForm((p) => ({ ...p, default_theme: e.target.value as 'dark' | 'light' }))
            }
            className={inputCls}
          >
            <option value="dark">Dark Mode</option>
            <option value="light">Light Mode</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold">Copyright Text</label>
          <input
            type="text"
            value={form.copyright_text}
            onChange={(e) => setForm((p) => ({ ...p, copyright_text: e.target.value }))}
            className={inputCls}
          />
        </div>
      </div>
    </form>
  );
}
