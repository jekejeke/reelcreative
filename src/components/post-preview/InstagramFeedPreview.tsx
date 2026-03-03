import type { ReactNode } from "react";
import { Heart, MessageCircle, Send, Bookmark } from "lucide-react";
import type { TemplateConfig, BannerData } from "@/types/template-types";

interface InstagramFeedPreviewProps {
  config: TemplateConfig;
  data: BannerData;
  children: ReactNode; // The banner preview
}

export function InstagramFeedPreview({
  config,
  data,
  children,
}: InstagramFeedPreviewProps) {
  const caption = data.caption || config.placeholders.caption;
  const isPlaceholderCaption = !data.caption;

  return (
    <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-3 py-2.5">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 p-[2px]">
          <div className="w-full h-full rounded-full bg-white p-[1px]">
            <div
              className="w-full h-full rounded-full flex items-center justify-center text-white text-[10px] font-bold"
              style={{ backgroundColor: config.colors.primary }}
            >
              {config.tenantName.charAt(0)}
            </div>
          </div>
        </div>
        <span className="text-xs font-semibold text-black">
          {config.profileUsername}
        </span>
        <div className="ml-auto text-gray-400">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="6" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="12" cy="18" r="2" />
          </svg>
        </div>
      </div>

      {/* Banner image */}
      <div>{children}</div>

      {/* Action buttons */}
      <div className="px-3 py-2 flex items-center gap-4">
        <Heart className="h-5 w-5 text-black cursor-pointer" />
        <MessageCircle className="h-5 w-5 text-black cursor-pointer" />
        <Send className="h-5 w-5 text-black cursor-pointer" />
        <Bookmark className="h-5 w-5 text-black cursor-pointer ml-auto" />
      </div>

      {/* Likes */}
      <div className="px-3 pb-1">
        <p className="text-xs font-semibold text-black">127 vind-ik-leuks</p>
      </div>

      {/* Caption */}
      <div className="px-3 pb-3 overflow-hidden">
        <p
          className={`text-xs leading-relaxed break-words overflow-wrap-anywhere ${isPlaceholderCaption ? "text-gray-300" : "text-black"}`}
          style={{ overflowWrap: "anywhere" }}
        >
          <span className="font-semibold mr-1">{config.profileUsername}</span>
          {caption}
        </p>
      </div>
    </div>
  );
}
