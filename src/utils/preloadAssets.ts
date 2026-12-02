// Starts background preloading of media assets without blocking rendering.
// Fire-and-forget: failures (e.g. missing dev-time media) are ignored, since
// core/constraints says missing media during development is normal.

// Preloaded images are referenced until their load settles: an unreferenced
// Image may be garbage-collected mid-request, which aborts the download.
const pendingImages = new Set<HTMLImageElement>();
const requestedImages = new Set<string>();

export function preloadImage(absolutePath: string, priority: "auto" | "high" | "low" = "auto"): void {
  if (requestedImages.has(absolutePath)) return;
  requestedImages.add(absolutePath);

  const img = new Image();
  const release = () => pendingImages.delete(img);
  img.addEventListener("load", release, { once: true });
  img.addEventListener("error", release, { once: true });
  img.fetchPriority = priority;
  pendingImages.add(img);
  img.src = absolutePath;
}

export function preloadVideo(absolutePath: string): void {
  const video = document.createElement("video");
  video.preload = "auto";
  video.muted = true;
  video.src = absolutePath;
}

export function preloadAudio(absolutePath: string): void {
  const audio = new Audio();
  audio.preload = "auto";
  audio.src = absolutePath;
}

export function preloadAssets(images: readonly string[], videos: readonly string[]): void {
  for (const image of images) preloadImage(image);
  for (const video of videos) preloadVideo(video);
}
