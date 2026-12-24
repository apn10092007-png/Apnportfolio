import { requireSupabase, STORAGE_BUCKET } from './supabase';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/svg+xml',
  'image/gif',
]);

export type MediaFolder = 'profile' | 'projects' | 'assets';

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return 'Please choose a valid image file (PNG, JPG, WebP, GIF, or SVG).';
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return 'Image must be 5 MB or smaller.';
  }
  return null;
}

function getSafeExtension(file: File): string {
  const fromName = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (fromName && ['jpg', 'jpeg', 'png', 'webp', 'svg', 'gif'].includes(fromName)) {
    return fromName;
  }
  const map: Record<string, string> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/svg+xml': 'svg',
    'image/gif': 'gif',
  };
  return map[file.type] ?? 'png';
}

export async function uploadPortfolioImage(file: File, folder: MediaFolder): Promise<string> {
  const validationError = validateImageFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  const client = requireSupabase();
  const ext = getSafeExtension(file);
  const uniqueId =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const path = `${folder}/${uniqueId}.${ext}`;

  const { error } = await client.storage.from(STORAGE_BUCKET).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
    contentType: file.type,
  });

  if (error) {
    throw new Error(`Upload failed: ${error.message}`);
  }

  const { data } = client.storage.from(STORAGE_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export function extractStoragePath(publicUrl: string | null | undefined): string | null {
  if (!publicUrl) return null;
  const marker = `/storage/v1/object/public/${STORAGE_BUCKET}/`;
  const idx = publicUrl.indexOf(marker);
  if (idx === -1) return null;
  const raw = publicUrl.slice(idx + marker.length).split('?')[0];
  return raw ? decodeURIComponent(raw) : null;
}

export async function deletePortfolioImageByUrl(publicUrl: string | null | undefined): Promise<void> {
  const path = extractStoragePath(publicUrl);
  if (!path) return;
  const client = requireSupabase();
  const { error } = await client.storage.from(STORAGE_BUCKET).remove([path]);
  if (error) {
    console.warn('Could not delete old storage image:', error.message);
  }
}
