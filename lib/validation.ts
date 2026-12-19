export const PHONE_REGEX = /^[0-9]{10}$/;
export const PINCODE_REGEX = /^[0-9]{4,10}$/;
export const EMAIL_REGEX = /^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/i;
export const GST_RATE = 0.18;

export function sanitizeDigits(value: string, maxLength?: number): string {
  const cleaned = value.replace(/[^0-9]/g, '');
  return typeof maxLength === 'number' ? cleaned.slice(0, maxLength) : cleaned;
}

export function formatInr(amount: number): string {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

export function formatInrWithSlash(amount: number): string {
  return `${formatInr(amount)}/-`;
}

export function withGst(amount: number): number {
  return Math.round((Number(amount) || 0) * (1 + GST_RATE) * 100) / 100;
}

export function parseDateOfBirth(value: string): { day: string; month: string; year: string } {
  if (!value) return { day: '', month: '', year: '' };
  const [year, month, day] = value.split('-');
  return { day: day || '', month: month || '', year: year || '' };
}

function parseYoutubeTimeParam(value: string | null): number {
  if (!value) return 0;
  const trimmed = value.trim().toLowerCase();
  if (/^\d+$/.test(trimmed)) return Number(trimmed);
  const match = trimmed.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
  if (!match) return 0;
  const hours = Number(match[1] || 0);
  const minutes = Number(match[2] || 0);
  const seconds = Number(match[3] || 0);
  return hours * 3600 + minutes * 60 + seconds;
}

export interface YoutubeEmbedOptions {
  autoplay?: boolean;
  mute?: boolean;
  playsinline?: boolean;
  rel?: 0 | 1;
}

export function toYoutubeEmbedUrl(
  url: string | null | undefined,
  options?: YoutubeEmbedOptions,
): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    let videoId = '';
    if (parsed.hostname.includes('youtu.be')) {
      videoId = parsed.pathname.replace(/^\/+/, '').split('/')[0] || '';
    } else if (parsed.pathname.includes('/embed/')) {
      videoId = parsed.pathname.split('/embed/')[1]?.split('/')[0] || '';
    } else if (parsed.pathname.includes('/shorts/')) {
      videoId = parsed.pathname.split('/shorts/')[1]?.split('/')[0] || '';
    } else {
      videoId = parsed.searchParams.get('v') || '';
    }
    if (!videoId) return null;

    const embedUrl = new URL(`https://www.youtube.com/embed/${videoId}`);
    const startSeconds =
      parseYoutubeTimeParam(parsed.searchParams.get('start')) ||
      parseYoutubeTimeParam(parsed.searchParams.get('t'));
    if (startSeconds > 0) {
      embedUrl.searchParams.set('start', String(startSeconds));
    }
    if (options?.autoplay) embedUrl.searchParams.set('autoplay', '1');
    if (options?.mute) embedUrl.searchParams.set('mute', '1');
    if (options?.playsinline) embedUrl.searchParams.set('playsinline', '1');
    if (typeof options?.rel === 'number') embedUrl.searchParams.set('rel', String(options.rel));

    return embedUrl.toString();
  } catch {
    return null;
  }
}

export interface CompressImageOptions {
  maxWidth: number;
  quality?: number;
  maxSizeKb?: number;
  fallbackQuality?: number;
  tooLargeMessage?: string;
}

export async function compressImageToBase64(
  file: File,
  {
    maxWidth,
    quality = 0.7,
    maxSizeKb,
    fallbackQuality = 0.5,
    tooLargeMessage = 'Image is too large. Please use a smaller photo.',
  }: CompressImageOptions,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        const stripPrefix = (dataUrl: string) =>
          dataUrl.replace(/^data:image\/\w+;base64,/, '');

        const encoded = canvas.toDataURL('image/jpeg', quality);
        if (maxSizeKb) {
          const sizeInKb = (encoded.length * 3) / 4 / 1024;
          if (sizeInKb > maxSizeKb) {
            const smaller = canvas.toDataURL('image/jpeg', fallbackQuality);
            const smallerKb = (smaller.length * 3) / 4 / 1024;
            if (smallerKb > maxSizeKb) {
              reject(new Error(tooLargeMessage));
              return;
            }
            resolve(stripPrefix(smaller));
            return;
          }
        }
        resolve(stripPrefix(encoded));
      };
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = String(event.target?.result || '');
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}
