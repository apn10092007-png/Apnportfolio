import { useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  adminCreateProject,
  adminDeleteProject,
  adminUpdateProject,
  slugify,
} from '@/lib/api';
import { deletePortfolioImageByUrl } from '@/lib/storage';
import type { Project } from '@/types/portfolio';
import { ConfirmDialog } from './ConfirmDialog';
import { ImageUploader } from './ImageUploader';

interface ProjectsPanelProps {
  projects: Project[];
  onChange: (next: Project[]) => void;
}

const CATEGORIES = ['Client Project', 'Personal Project', 'Web Application', 'UI/UX Design'];

const inputCls =
  'w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';

type FormState = {
  id: string | null;
  title: string;
  slug: string;
  description: string;
  category: string;
  technologies: string[];
  techInput: string;
  project_url: string;
  thumbnail_url: string | null;
  featured: boolean;
  published: boolean;
  display_order: number;
};

export function ProjectsPanel({ projects, onChange }: ProjectsPanelProps) {
  const [editing, setEditing] = useState<FormState | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);
  const [deleting, setDeleting] = useState(false);

  const openNew = () => {
    const maxOrder = projects.reduce((m, p) => Math.max(m, p.display_order), 0);
    setEditing({
      id: null,
      title: '',
      slug: '',
      description: '',
      category: 'Client Project',
      technologies: [],
      techInput: '',
      project_url: '',
      thumbnail_url: null,
      featured: false,
      published: true,
      display_order: maxOrder + 1,
    });
  };

  const openEdit = (p: Project) => {
    setEditing({
      id: p.id,
      title: p.title,
      slug: p.slug,
      description: p.description,
      category: p.category,
      technologies: [...p.technologies],
      techInput: '',
      project_url: p.project_url,
      thumbnail_url: p.thumbnail_url,
      featured: p.featured,
      published: p.published,
      display_order: p.display_order,
    });
  };

  const addTechTag = () => {
    if (!editing) return;
    const tag = editing.techInput.trim();
    if (!tag) return;
    if (editing.technologies.includes(tag)) {
      setEditing({ ...editing, techInput: '' });
      return;
    }
    setEditing({
      ...editing,
      technologies: [...editing.technologies, tag],
      techInput: '',
    });
  };

  const removeTechTag = (tag: string) => {
    if (!editing) return;
    setEditing({
      ...editing,
      technologies: editing.technologies.filter((t) => t !== tag),
    });
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.title.trim() || !editing.project_url.trim()) {
      toast.error('Project title and URL are required.');
      return;
    }
    if (!/^https?:\/\//i.test(editing.project_url.trim())) {
      toast.error('Project URL must start with http:// or https://');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: editing.title.trim(),
        slug: slugify(editing.slug.trim() || editing.title),
        description: editing.description.trim(),
        category: editing.category.trim() || 'Personal Project',
        technologies: editing.technologies,
        project_url: editing.project_url.trim(),
        thumbnail_url: editing.thumbnail_url,
        featured: editing.featured,
        published: editing.published,
        display_order: editing.display_order,
      };

      if (editing.id) {
        const updated = await adminUpdateProject(editing.id, payload);
        onChange(
          projects
            .map((p) => (p.id === updated.id ? updated : p))
            .sort((a, b) => a.display_order - b.display_order)
        );
        toast.success('Project updated.');
      } else {
        const created = await adminCreateProject(payload);
        onChange([...projects, created].sort((a, b) => a.display_order - b.display_order));
        toast.success('Project added.');
      }
      setEditing(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminDeleteProject(deleteTarget.id);
      if (deleteTarget.thumbnail_url) {
        void deletePortfolioImageByUrl(deleteTarget.thumbnail_url);
      }
      onChange(projects.filter((p) => p.id !== deleteTarget.id));
      toast.success('Project deleted.');
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete project.');
    } finally {
      setDeleting(false);
    }
  };

  const toggleField = async (project: Project, field: 'featured' | 'published') => {
    try {
      const updated = await adminUpdateProject(project.id, { [field]: !project[field] });
      onChange(projects.map((p) => (p.id === updated.id ? updated : p)));
      toast.success(
        field === 'featured'
          ? updated.featured
            ? 'Marked as featured.'
            : 'Removed from featured.'
          : updated.published
          ? 'Project published.'
          : 'Project moved to draft.'
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Update failed.');
    }
  };

  const move = async (idx: number, direction: -1 | 1) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= projects.length) return;
    const current = projects[idx];
    const swap = projects[targetIdx];
    try {
      const [a, b] = await Promise.all([
        adminUpdateProject(current.id, { display_order: swap.display_order }),
        adminUpdateProject(swap.id, { display_order: current.display_order }),
      ]);
      onChange(
        projects
          .map((p) => (p.id === a.id ? a : p.id === b.id ? b : p))
          .sort((x, y) => x.display_order - y.display_order)
      );
      toast.success('Order updated.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not reorder.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Projects</h2>
          <p className="text-sm text-muted-foreground">
            Add unlimited projects, upload screenshots, control featured &amp; published visibility.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      {/* Add / Edit Form */}
      {editing && (
        <form
          onSubmit={(e) => void handleSave(e)}
          className="rounded-3xl border border-primary/50 bg-card p-6 space-y-5 shadow-xl"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-foreground">
              {editing.id ? 'Edit Project' : 'New Project'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-full p-2 text-muted-foreground hover:bg-secondary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <ImageUploader
                label="Project Screenshot"
                value={editing.thumbnail_url}
                folder="projects"
                onChange={(url) => setEditing((prev) => (prev ? { ...prev, thumbnail_url: url } : prev))}
              />
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-foreground">
                  Project Name *
                </label>
                <input
                  type="text"
                  value={editing.title}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      title: e.target.value,
                      slug: editing.id ? editing.slug : slugify(e.target.value),
                    })
                  }
                  className={inputCls}
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-foreground">
                  Category
                </label>
                <select
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className={inputCls}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-semibold text-foreground">
                  Live Project URL *
                </label>
                <input
                  type="url"
                  value={editing.project_url}
                  onChange={(e) => setEditing({ ...editing, project_url: e.target.value })}
                  placeholder="https://example.com"
                  className={inputCls}
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-semibold text-foreground">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className={inputCls}
                />
              </div>

              {/* Technology Tags */}
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-semibold text-foreground">
                  Technology Tags
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editing.techInput}
                    onChange={(e) => setEditing({ ...editing, techInput: e.target.value })}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addTechTag();
                      }
                    }}
                    placeholder="e.g. React, Supabase (press Enter)"
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={addTechTag}
                    className="shrink-0 rounded-2xl border border-border bg-background px-4 py-2 text-sm font-semibold hover:border-primary hover:text-primary"
                  >
                    Add
                  </button>
                </div>
                {editing.technologies.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {editing.technologies.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono text-xs text-primary dark:text-accent-foreground"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTechTag(tag)}
                          aria-label={`Remove ${tag}`}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="sm:col-span-2 flex flex-wrap items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.featured}
                    onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                    className="h-4 w-4 accent-[#2563EB]"
                  />
                  Featured project
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.published}
                    onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                    className="h-4 w-4 accent-[#2563EB]"
                  />
                  Published (visible publicly)
                </label>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t border-border">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-full border border-border px-5 py-2 text-sm font-medium hover:bg-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {editing.id ? 'Update Project' : 'Create Project'}
            </button>
          </div>
        </form>
      )}

      {/* Projects List */}
      <div className="space-y-3">
        {projects.map((project, idx) => (
          <div
            key={project.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-border bg-card p-4 sm:p-5"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-border bg-background flex items-center justify-center text-[10px] text-muted-foreground font-mono">
                {project.thumbnail_url ? (
                  <img
                    src={project.thumbnail_url}
                    alt={project.title}
                    className="h-full w-full object-contain object-center"
                  />
                ) : (
                  'No img'
                )}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold text-foreground truncate">{project.title}</h3>
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-medium text-primary dark:text-accent-foreground">
                    {project.category}
                  </span>
                  {!project.published && (
                    <span className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground">
                      Draft
                    </span>
                  )}
                </div>
                <p className="mt-1 truncate text-xs text-muted-foreground">{project.description}</p>
                <a
                  href={project.project_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-primary hover:underline"
                >
                  {project.project_url}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => void move(idx, -1)}
                disabled={idx === 0}
                title="Move up"
                className="rounded-full border border-border p-2 text-muted-foreground hover:text-foreground disabled:opacity-30"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => void move(idx, 1)}
                disabled={idx === projects.length - 1}
                title="Move down"
                className="rounded-full border border-border p-2 text-muted-foreground hover:text-foreground disabled:opacity-30"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => void toggleField(project, 'featured')}
                title={project.featured ? 'Unfeature' : 'Mark featured'}
                className={`rounded-full border p-2 transition-colors ${
                  project.featured
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                <Star className="h-3.5 w-3.5" fill={project.featured ? 'currentColor' : 'none'} />
              </button>
              <button
                type="button"
                onClick={() => void toggleField(project, 'published')}
                title={project.published ? 'Unpublish' : 'Publish'}
                className={`rounded-full border p-2 transition-colors ${
                  project.published
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                    : 'border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {project.published ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => openEdit(project)}
                title="Edit"
                className="rounded-full border border-border p-2 text-foreground hover:border-primary hover:text-primary"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(project)}
                title="Delete"
                className="rounded-full border border-border p-2 text-red-400 hover:border-red-500/50 hover:bg-red-500/10"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
        {projects.length === 0 && (
          <div className="rounded-3xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            No projects yet. Click &quot;Add Project&quot; to publish your first one.
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.title}"?`}
        description="This will permanently delete the project and remove its uploaded screenshot from storage."
        loading={deleting}
        onConfirm={() => void handleDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
