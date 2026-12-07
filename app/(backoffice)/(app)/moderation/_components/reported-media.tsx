import Image from "next/image"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import type { ChatMediaKind } from "@/lib/chat-media"
import type { ReportedMedia as ReportedMediaData } from "@/actions/admin/moderation-types"

type Props = {
  media: ReportedMediaData
  showLabel?: boolean
  className?: string
}

const MEDIA_LABELS: Record<ChatMediaKind, string> = {
  image: "Photo du message",
  audio: "Message vocal",
}

export function ReportedMedia({ media, showLabel = false, className }: Props) {
  return (
    <div>
      {showLabel && <Label className="text-sm font-medium">{MEDIA_LABELS[media.kind]}</Label>}
      <div className={cn(showLabel && "mt-2")}>
        {!media.url ? (
          <p className="rounded bg-muted p-3 text-sm text-muted-foreground">
            Média indisponible
          </p>
        ) : media.kind === "image" ? (
          <div
            className={cn(
              "relative h-64 w-full overflow-hidden rounded-lg border bg-muted",
              className
            )}
          >
            <Image
              src={media.url}
              alt={MEDIA_LABELS.image}
              fill
              className="object-contain"
              unoptimized
            />
          </div>
        ) : (
          <audio controls preload="none" src={media.url} className="w-full" />
        )}
      </div>
    </div>
  )
}
