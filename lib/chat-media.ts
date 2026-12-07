export type ChatMediaKind = "image" | "audio"

const CHAT_MEDIA_EXTENSIONS: Record<string, ChatMediaKind> = {
  jpg: "image",
  m4a: "audio",
}

export function isStoragePath(value: string): boolean {
  return !/^https?:\/\//i.test(value)
}

export function getChatMediaKind(path: string): ChatMediaKind | null {
  const extension = path.split(".").pop()?.toLowerCase() ?? ""
  return CHAT_MEDIA_EXTENSIONS[extension] ?? null
}

export function getMessageMediaPath(
  contentType: string,
  contentUrl: string | null
): string | null {
  if (contentType !== "message" || !contentUrl) return null
  return isStoragePath(contentUrl) ? contentUrl : null
}
