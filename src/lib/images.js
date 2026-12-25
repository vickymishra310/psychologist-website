const PEXELS_HOST_SUFFIX = 'pexels.com';

export function getImageDimensions(source, fallback = { width: 940, height: 650 }) {
  try {
    const imageUrl = new URL(source, 'https://site.invalid');
    const width = Number(imageUrl.searchParams.get('w'));
    const height = Number(imageUrl.searchParams.get('h'));
    if (width > 0 && height > 0) return { width, height };
  } catch {
    // Use the supplied fallback for local or malformed source URLs.
  }
  return fallback;
}

export function getResponsiveImageSource(source, targetWidth) {
  try {
    const imageUrl = new URL(source);
    if (!imageUrl.hostname.endsWith(PEXELS_HOST_SUFFIX)) return source;

    const original = getImageDimensions(source);
    const targetHeight = Math.round((targetWidth * original.height) / original.width);
    imageUrl.searchParams.set('w', String(targetWidth));
    imageUrl.searchParams.set('h', String(targetHeight));
    return imageUrl.toString();
  } catch {
    return source;
  }
}

export function getResponsiveImageSrcSet(source) {
  const { width } = getImageDimensions(source);
  const candidates = [...new Set([480, 768, width].filter((candidate) => candidate <= width))].sort((a, b) => a - b);
  return candidates
    .map((candidate) => `${getResponsiveImageSource(source, candidate)} ${candidate}w`)
    .join(', ');
}
