import { useState, type FormEvent } from 'react';
import { ArrowDown, ArrowUp, Loader2, Pencil, Plus, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import { adminCreateService, adminDeleteService, adminUpdateService } from '@/lib/api';
import type { Service } from '@/types/portfolio';
import { ConfirmDialog } from './ConfirmDialog';

interface ServicesPanelProps {
  services: Service[];
  onChange: (next: Service[]) => void;
}

const inputCls =
  'w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';

export function ServicesPanel({ services, onChange }: ServicesPanelProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [highlightsText, setHighlightsText] = useState('');
  const [published, setPublished] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Service | null>(null);
  const [deleting, setDeleting] = useState(false);

  const openNew = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setHighlightsText('');
    setPublished(true);
    setShowForm(true);
  };

  const openEdit = (srv: Service) => {
    setEditingId(srv.id);
    setTitle(srv.title);
    setDescription(srv.description);
    setHighlightsText(srv.highlights.join('\n'));
    setPublished(srv.published);
    setShowForm(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Service title is required.');
      return;
    }
    const highlights = highlightsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    setSaving(true);
    try {
      if (editingId) {
        const updated = await adminUpdateService(editingId, {
          title: title.trim(),
          description: description.trim(),
          highlights,
          published,
        });
        onChange(services.map((s) => (s.id === updated.id ? updated : s)));
        toast.success('Service updated.');
      } else {
        const maxOrder = services.reduce((m, s) => Math.max(m, s.display_order), 0);
        const created = await adminCreateService({
          title: title.trim(),
          description: description.trim(),
          highlights,
          display_order: maxOrder + 1,
          published,
        });
        onChange([...services, created]);
        toast.success('Service added.');
      }
      setShowForm(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save service.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminDeleteService(deleteTarget.id);
      onChange(services.filter((s) => s.id !== deleteTarget.id));
      toast.success('Service deleted.');
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setDeleting(false);
    }
  };

  const move = async (idx: number, dir: -1 | 1) => {
    const swap = services[idx + dir];
    if (!swap) return;
    const current = services[idx];
    try {
      const [a, b] = await Promise.all([
        adminUpdateService(current.id, { display_order: swap.display_order }),
        adminUpdateService(swap.id, { display_order: current.display_order }),
      ]);
      onChange(
        services
          .map((s) => (s.id === a.id ? a : s.id === b.id ? b : s))
          .sort((x, y) => x.display_order - y.display_order)
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not reorder service.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Services</h2>
          <p className="text-sm text-muted-foreground">
            Edit the scroll-stacking service cards shown in &quot;What I Offer&quot;.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4" />
          Add Service
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={(e) => void handleSave(e)}
          className="rounded-3xl border border-primary/50 bg-card p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-foreground">
              {editingId ? 'Edit Service' : 'New Service'}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-full p-2 text-muted-foreground hover:bg-secondary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold">Service Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputCls}
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold">Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold">
              Bullet Highlights (one per line)
            </label>
            <textarea
              rows={4}
              value={highlightsText}
              onChange={(e) => setHighlightsText(e.target.value)}
              placeholder={'Mobile-first layouts\nCross-device support'}
              className={inputCls}
            />
          </div>
          <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="h-4 w-4 accent-[#2563EB]"
            />
            Published
          </label>
          <div className="flex justify-end gap-3 pt-2 border-t border-border">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-full border border-border px-5 py-2 text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Save Service
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {services.map((srv, idx) => (
          <div
            key={srv.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-border bg-card p-5"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-primary">0{idx + 1}</span>
                <h3 className="font-bold text-foreground">{srv.title}</h3>
                {!srv.published && (
                  <span className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground">
                    Draft
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{srv.description}</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => void move(idx, -1)}
                disabled={idx === 0}
                className="rounded-full border border-border p-2 text-muted-foreground hover:text-foreground disabled:opacity-30"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => void move(idx, 1)}
                disabled={idx === services.length - 1}
                className="rounded-full border border-border p-2 text-muted-foreground hover:text-foreground disabled:opacity-30"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => openEdit(srv)}
                className="rounded-full border border-border p-2 text-foreground hover:border-primary hover:text-primary"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(srv)}
                className="rounded-full border border-border p-2 text-red-400 hover:bg-red-500/10"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.title}"?`}
        description="This service card will be permanently deleted."
        loading={deleting}
        onConfirm={() => void handleDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
