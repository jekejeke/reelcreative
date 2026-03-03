import { useState, useCallback } from "react";
import type { BannerData } from "@/types/template-types";
import { EMPTY_BANNER_DATA } from "@/types/template-types";

function resizeImage(file: File, maxSize: number): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    const isPng = file.type === "image/png";
    img.onload = () => {
      URL.revokeObjectURL(url);
      const { width, height } = img;
      const scale = Math.min(1, maxSize / Math.max(width, height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(isPng ? canvas.toDataURL("image/png") : canvas.toDataURL("image/jpeg", 0.92));
    };
    img.src = url;
  });
}

export function useBannerState() {
  const [data, setData] = useState<BannerData>({ ...EMPTY_BANNER_DATA });

  const updateField = useCallback(
    <K extends keyof BannerData>(field: K, value: BannerData[K]) => {
      setData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleImageUpload = useCallback((file: File) => {
    resizeImage(file, 2000).then((dataUrl) => {
      setData((prev) => ({ ...prev, imageUrl: dataUrl }));
    });
  }, []);

  const clearImage = useCallback(() => {
    setData((prev) => ({ ...prev, imageUrl: null }));
  }, []);

  const setGeneratedContent = useCallback(
    (content: { headerText: string; subText: string; caption: string }) => {
      setData((prev) => ({
        ...prev,
        headerText: content.headerText,
        subText: content.subText,
        caption: content.caption,
      }));
    },
    []
  );

  return { data, updateField, handleImageUpload, clearImage, setGeneratedContent };
}
