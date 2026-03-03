import { toPng } from "html-to-image";

export async function exportToPng(
  element: HTMLElement,
  filename: string,
  width: number,
  height: number
): Promise<void> {
  await document.fonts.ready;

  const dataUrl = await toPng(element, {
    width,
    height,
    pixelRatio: 1,
    cacheBust: true,
    style: {
      transform: "none",
      transformOrigin: "top left",
    },
  });

  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  link.click();
}
