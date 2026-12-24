import { useState, type FormEvent } from 'react';
import { ArrowDown, ArrowUp, Loader2, Pencil, Plus, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import { adminCreateSkill, adminDeleteSkill, adminUpdateSkill } from '@/lib/api';
import type { Skill, SkillCategory } from '@/types/portfolio';
import { ConfirmDialog } from './ConfirmDialog';

interface SkillsPanelProps {
  skills: Skill[];
  onChange: (next: Skill[]) => void;
}

const inputCls =
  'w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';

export function SkillsPanel({ skills, onChange }: SkillsPanelProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<SkillCategory>('technical');
  const [showInMarquee, setShowInMarquee] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Skill | null>(null);
  const [deleting, setDeleting] = useState(false);

  const resetForm = () => {
    setName('');
    setCategory('technical');
    setShowInMarquee(true);
    setEditingId(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Skill name is required.');
      return;
    }
    setSaving(true);
    try {
      if (editingId) {
        const updated = await adminUpdateSkill(editingId, {
          name: name.trim(),
          category,
          show_in_marquee: showInMarquee,
        });
        onChange(skills.map((s) => (s.id === updated.id ? updated : s)));
        toast.success('Skill updated.');
      } else {
        const maxOrder = skills.reduce((m, s) => Math.max(m, s.display_order), 0);
        const created = await adminCreateSkill({
          name: name.trim(),
          category,
          show_in_marquee: showInMarquee,
          display_order: maxOrder + 1,
          published: true,
        });
        onChange([...skills, created]);
        toast.success('Skill added.');
      }
      resetForm();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save skill.');
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (skill: Skill) => {
    setEditingId(skill.id);
    setName(skill.name);
    setCategory(skill.category);
    setShowInMarquee(skill.show_in_marquee);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminDeleteSkill(deleteTarget.id);
      onChange(skills.filter((s) => s.id !== deleteTarget.id));
      toast.success('Skill deleted.');
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setDeleting(false);
    }
  };

  const move = async (skill: Skill, list: Skill[], idx: number, dir: -1 | 1) => {
    const swap = list[idx + dir];
    if (!swap) return;
    try {
      const [a, b] = await Promise.all([
        adminUpdateSkill(skill.id, { display_order: swap.display_order }),
        adminUpdateSkill(swap.id, { display_order: skill.display_order }),
      ]);
      onChange(
        skills
          .map((s) => (s.id === a.id ? a : s.id === b.id ? b : s))
          .sort((x, y) => x.display_order - y.display_order)
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not reorder skill.');
    }
  };

  const renderGroup = (title: string, cat: SkillCategory) => {
    const list = skills.filter((s) => s.category === cat);
    return (
      <div className="rounded-3xl border border-border bg-card p-5 space-y-3">
        <h3 className="text-lg font-bold text-foreground">
          {title} <span className="text-sm font-normal text-muted-foreground">({list.length})</span>
        </h3>
        <div className="space-y-2">
          {list.map((skill, idx) => (
            <div
              key={skill.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-background/60 px-4 py-2.5"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-sm font-medium text-foreground truncate">
                  {skill.name}
                </span>
                {skill.show_in_marquee && (
                  <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">
                    Marquee
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => void move(skill, list, idx, -1)}
                  disabled={idx === 0}
                  className="rounded-full p-1.5 text-muted-foreground hover:text-foreground disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => void move(skill, list, idx, 1)}
                  disabled={idx === list.length - 1}
                  className="rounded-full p-1.5 text-muted-foreground hover:text-foreground disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(skill)}
                  className="rounded-full p-1.5 text-muted-foreground hover:text-primary"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(skill)}
                  className="rounded-full p-1.5 text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
          {list.length === 0 && (
            <p className="text-xs text-muted-foreground py-3">No skills in this category yet.</p>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Skills &amp; Marquee</h2>
        <p className="text-sm text-muted-foreground">
          Manage your Technical Skills, AI Tools, and which items scroll in the homepage marquee.
        </p>
      </div>

      <form
        onSubmit={(e) => void handleSubmit(e)}
        className="rounded-3xl border border-border bg-card p-5 grid grid-cols-1 sm:grid-cols-4 gap-4 items-end"
      >
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold text-foreground">Skill Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. TypeScript"
            className={inputCls}
            required
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-foreground">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as SkillCategory)}
            className={inputCls}
          >
            <option value="technical">Technical Skills</option>
            <option value="ai_tools">AI Tools</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            {editingId ? 'Update' : 'Add'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-full border border-border p-2.5 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <label className="sm:col-span-4 inline-flex items-center gap-2 text-xs font-medium text-muted-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={showInMarquee}
            onChange={(e) => setShowInMarquee(e.target.checked)}
            className="h-4 w-4 accent-[#2563EB]"
          />
          Show this skill in the infinite scrolling marquee
        </label>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {renderGroup('Technical Skills', 'technical')}
        {renderGroup('AI Tools & Assisted Development', 'ai_tools')}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.name}"?`}
        description="This skill will be removed from both the skills section and the marquee."
        loading={deleting}
        onConfirm={() => void handleDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
