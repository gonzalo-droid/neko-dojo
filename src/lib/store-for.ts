/** Which store the visitor's phone uses, from the User-Agent. null = desktop or unknown. */
export function storeFor(userAgent: string): "app-store" | "google-play" | null {
  if (/iPhone|iPad|iPod/i.test(userAgent)) return "app-store";
  if (/Android/i.test(userAgent)) return "google-play";
  return null;
}
