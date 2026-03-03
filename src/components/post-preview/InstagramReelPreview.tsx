import type { ReactNode } from "react";
import { Heart, MessageCircle, Send, Bookmark, Music } from "lucide-react";
import type { TemplateConfig, BannerData } from "@/types/template-types";

interface InstagramReelPreviewProps {
  config: TemplateConfig;
  data: BannerData;
  children: ReactNode;
}

export function InstagramReelPreview({
  config,
  data,
  children,
}: InstagramReelPreviewProps) {
  const caption = data.caption || config.placeholders.caption;
  const isPlaceholderCaption = !data.caption;

  return (
    <div className="relative bg-black rounded-lg border shadow-sm overflow-hidden">
      {/* Banner (full bleed) */}
      <div>{children}</div>

      {/* Overlay UI - positioned absolutely over the bottom */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(transparent 0%, rgba(0,0,0,0.6) 100%)",
          }}
        />

        <div className="relative flex items-end">
          {/* Left side: profile + caption */}
          <div className="flex-1 p-3 pr-12">
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[9px] font-bold"
                style={{ backgroundColor: config.colors.primary }}
              >
                {config.tenantName.charAt(0)}
              </div>
              <span className="text-white text-[10px] font-semibold">
                {config.profileUsername}
              </span>
            </div>
            <p
              className={`text-[10px] leading-relaxed line-clamp-2 ${
                isPlaceholderCaption ? "text-white/40" : "text-white/90"
              }`}
            >
              {caption}
            </p>
            <div className="flex items-center gap-1 mt-1.5 text-white/60">
              <Music className="h-2.5 w-2.5" />
              <span className="text-[9px]">Origineel geluid</span>
            </div>
          </div>

          {/* Right side: action icons */}
          <div className="flex flex-col items-center gap-3 p-3">
            <Heart className="h-5 w-5 text-white" />
            <MessageCircle className="h-5 w-5 text-white" />
            <Send className="h-5 w-5 text-white" />
            <Bookmark className="h-5 w-5 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}
