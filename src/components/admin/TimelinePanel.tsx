import { useState, type FormEvent } from 'react';
import { Loader2, Pencil, Plus, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import {
  adminCreateEducation,
  adminCreateExperience,
  adminDeleteEducation,
  adminDeleteExperience,
  adminUpdateEducation,
  adminUpdateExperience,
} from '@/lib/api';
import type { Education, Experience } from '@/types/portfolio';
import { ConfirmDialog } from './ConfirmDialog';

interface TimelinePanelProps {
  education: Education[];
  experience: Experience[];
  onEducationChange: (next: Education[]) => void;
  onExperienceChange: (next: Experience[]) => void;
}

const inputCls =
  'w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';

export function TimelinePanel({
  education,
  experience,
  onEducationChange,
  onExperienceChange,
}: TimelinePanelProps) {
  // Education form
  const [eduEdit, setEduEdit] = useState<Omit<Education, 'created_at'> | null>(null);
  const [savingEdu, setSavingEdu] = useState(false);

  // Experience form
  const [expEdit, setExpEdit] = useState<Omit<Experience, 'created_at'> | null>(null);
  const [savingExp, setSavingExp] = useState(false);

  // Delete dialog
  const [deleteEduTarget, setDeleteEduTarget] = useState<Education | null>(null);
  const [deleteExpTarget, setDeleteExpTarget] = useState<Experience | null>(null);
  const [deleting, setDeleting] = useState(false);

  const saveEdu = async (e: FormEvent) => {
    e.preventDefault();
    if (!eduEdit || !eduEdit.institution.trim() || !eduEdit.degree.trim()) {
      toast.error('Institution and degree are required.');
      return;
    }
    setSavingEdu(true);
    try {
      const payload = {
        institution: eduEdit.institution.trim(),
        degree: eduEdit.degree.trim(),
        field_of_study: eduEdit.field_of_study.trim(),
        start_year: eduEdit.start_year?.trim() || null,
        end_year: eduEdit.end_year?.trim() || null,
        description: eduEdit.description.trim(),
        display_order: eduEdit.display_order,
        published: eduEdit.published,
      };
      if (eduEdit.id) {
        const updated = await adminUpdateEducation(eduEdit.id, payload);
        onEducationChange(education.map((x) => (x.id === updated.id ? updated : x)));
        toast.success('Education entry updated.');
      } else {
        const created = await adminCreateEducation(payload);
        onEducationChange([...education, created]);
        toast.success('Education entry added.');
      }
      setEduEdit(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save education.');
    } finally {
      setSavingEdu(false);
    }
  };

  const saveExp = async (e: FormEvent) => {
    e.preventDefault();
    if (!expEdit || !expEdit.role.trim() || !expEdit.organization.trim()) {
      toast.error('Role and organization are required.');
      return;
    }
    setSavingExp(true);
    try {
      const payload = {
        role: expEdit.role.trim(),
        organization: expEdit.organization.trim(),
        description: expEdit.description.trim(),
        start_date: expEdit.start_date?.trim() || null,
        end_date: expEdit.end_date?.trim() || null,
        display_order: expEdit.display_order,
        published: expEdit.published,
      };
      if (expEdit.id) {
        const updated = await adminUpdateExperience(expEdit.id, payload);
        onExperienceChange(experience.map((x) => (x.id === updated.id ? updated : x)));
        toast.success('Experience entry updated.');
      } else {
        const created = await adminCreateExperience(payload);
        onExperienceChange([...experience, created]);
        toast.success('Experience entry added.');
      }
      setExpEdit(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save experience.');
    } finally {
      setSavingExp(false);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      if (deleteEduTarget) {
        await adminDeleteEducation(deleteEduTarget.id);
        onEducationChange(education.filter((x) => x.id !== deleteEduTarget.id));
        toast.success('Education entry deleted.');
        setDeleteEduTarget(null);
      } else if (deleteExpTarget) {
        await adminDeleteExperience(deleteExpTarget.id);
        onExperienceChange(experience.filter((x) => x.id !== deleteExpTarget.id));
        toast.success('Experience entry deleted.');
        setDeleteExpTarget(null);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Experience &amp; Education</h2>
        <p className="text-sm text-muted-foreground">
          Manage both columns of the Experience &amp; Education timeline section.
        </p>
      </div>

      {/* Experience Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">Experience</h3>
          <button
            type="button"
            onClick={() =>
              setExpEdit({
                id: '',
                role: '',
                organization: '',
                description: '',
                start_date: '',
                end_date: '',
                display_order: experience.length + 1,
                published: true,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Experience
          </button>
        </div>

        {expEdit && (
          <form
            onSubmit={(e) => void saveExp(e)}
            className="rounded-3xl border border-primary/50 bg-card p-5 space-y-4"
          >
            <div className="flex justify-between items-center">
              <span className="font-bold text-sm">
                {expEdit.id ? 'Edit Experience' : 'New Experience'}
              </span>
              <button type="button" onClick={() => setExpEdit(null)}>
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Role *"
                value={expEdit.role}
                onChange={(e) => setExpEdit({ ...expEdit, role: e.target.value })}
                className={inputCls}
                required
              />
              <input
                type="text"
                placeholder="Organization *"
                value={expEdit.organization}
                onChange={(e) => setExpEdit({ ...expEdit, organization: e.target.value })}
                className={inputCls}
                required
              />
              <input
                type="text"
                placeholder="Start date (optional)"
                value={expEdit.start_date ?? ''}
                onChange={(e) => setExpEdit({ ...expEdit, start_date: e.target.value })}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="End date (optional)"
                value={expEdit.end_date ?? ''}
                onChange={(e) => setExpEdit({ ...expEdit, end_date: e.target.value })}
                className={inputCls}
              />
              <textarea
                rows={2}
                placeholder="Description"
                value={expEdit.description}
                onChange={(e) => setExpEdit({ ...expEdit, description: e.target.value })}
                className={`${inputCls} sm:col-span-2`}
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setExpEdit(null)}
                className="rounded-full border border-border px-4 py-1.5 text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingExp}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-1.5 text-xs font-semibold text-primary-foreground"
              >
                {savingExp && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Save
              </button>
            </div>
          </form>
        )}

        <div className="space-y-2.5">
          {experience.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-4 rounded-3xl border border-border bg-card p-5"
            >
              <div>
                <p className="font-bold text-foreground">{item.role}</p>
                <p className="text-sm text-primary">{item.organization}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.description}</p>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setExpEdit({ ...item })}
                  className="rounded-full border border-border p-2 hover:text-primary"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteExpTarget(item)}
                  className="rounded-full border border-border p-2 text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">Education</h3>
          <button
            type="button"
            onClick={() =>
              setEduEdit({
                id: '',
                institution: '',
                degree: '',
                field_of_study: '',
                start_year: '',
                end_year: '',
                description: '',
                display_order: education.length + 1,
                published: true,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Education
          </button>
        </div>

        {eduEdit && (
          <form
            onSubmit={(e) => void saveEdu(e)}
            className="rounded-3xl border border-primary/50 bg-card p-5 space-y-4"
          >
            <div className="flex justify-between items-center">
              <span className="font-bold text-sm">
                {eduEdit.id ? 'Edit Education' : 'New Education'}
              </span>
              <button type="button" onClick={() => setEduEdit(null)}>
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Institution *"
                value={eduEdit.institution}
                onChange={(e) => setEduEdit({ ...eduEdit, institution: e.target.value })}
                className={inputCls}
                required
              />
              <input
                type="text"
                placeholder="Degree * (e.g. B.Tech)"
                value={eduEdit.degree}
                onChange={(e) => setEduEdit({ ...eduEdit, degree: e.target.value })}
                className={inputCls}
                required
              />
              <input
                type="text"
                placeholder="Field of study (e.g. Information Technology)"
                value={eduEdit.field_of_study}
                onChange={(e) => setEduEdit({ ...eduEdit, field_of_study: e.target.value })}
                className={`${inputCls} sm:col-span-2`}
              />
              <input
                type="text"
                placeholder="Start year (optional)"
                value={eduEdit.start_year ?? ''}
                onChange={(e) => setEduEdit({ ...eduEdit, start_year: e.target.value })}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="End year (optional)"
                value={eduEdit.end_year ?? ''}
                onChange={(e) => setEduEdit({ ...eduEdit, end_year: e.target.value })}
                className={inputCls}
              />
              <textarea
                rows={2}
                placeholder="Description"
                value={eduEdit.description}
                onChange={(e) => setEduEdit({ ...eduEdit, description: e.target.value })}
                className={`${inputCls} sm:col-span-2`}
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEduEdit(null)}
                className="rounded-full border border-border px-4 py-1.5 text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdu}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-1.5 text-xs font-semibold text-primary-foreground"
              >
                {savingEdu && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Save
              </button>
            </div>
          </form>
        )}

        <div className="space-y-2.5">
          {education.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-4 rounded-3xl border border-border bg-card p-5"
            >
              <div>
                <p className="font-bold text-foreground">
                  {item.degree}
                  {item.field_of_study ? ` — ${item.field_of_study}` : ''}
                </p>
                <p className="text-sm text-primary">{item.institution}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.description}</p>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setEduEdit({ ...item })}
                  className="rounded-full border border-border p-2 hover:text-primary"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteEduTarget(item)}
                  className="rounded-full border border-border p-2 text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(deleteEduTarget || deleteExpTarget)}
        title="Delete timeline entry?"
        description="This entry will be permanently removed from your portfolio."
        loading={deleting}
        onConfirm={() => void confirmDelete()}
        onCancel={() => {
          setDeleteEduTarget(null);
          setDeleteExpTarget(null);
        }}
      />
    </div>
  );
}
