import { useCallback, useRef, useState } from "react";
import { toPng } from "html-to-image";

type ExportFormat = "png" | "pdf";

export function useExport() {
  const [isExporting, setIsExporting] = useState(false);
  const isExportingRef = useRef(false);

  const exportElement = useCallback(
    async (element: HTMLElement | null, name: string, format: ExportFormat) => {
      if (!element || isExportingRef.current) return;

      isExportingRef.current = true;
      setIsExporting(true);
      try {
        const dataUrl = await toPng(element, {
          pixelRatio: 2,
          cacheBust: true,
          filter: (node: HTMLElement) => {
            return !node?.dataset?.exportIgnore;
          },
          style: {
            overflow: "visible",
          },
        });

        const timestamp = new Date().toISOString().slice(0, 10);
        const filename = `${name}-${timestamp}`;

        if (format === "png") {
          const link = document.createElement("a");
          link.download = `${filename}.png`;
          link.href = dataUrl;
          link.click();
        } else {
          const printWindow = window.open("", "_blank");
          if (!printWindow) return;
          printWindow.document.write(`
            <!DOCTYPE html>
            <html>
              <head>
                <title>${filename}</title>
                <style>
                  body { margin: 0; display: flex; justify-content: center; align-items: flex-start; }
                  img { max-width: 100%; height: auto; }
                  @media print { body { margin: 0; } }
                </style>
              </head>
              <body>
                <img src="${dataUrl}" />
                <script>
                  window.onload = function() {
                    setTimeout(function() { window.print(); }, 200);
                    window.onafterprint = function() { window.close(); };
                  };
                </script>
              </body>
            </html>
          `);
          printWindow.document.close();
        }
      } catch (err) {
        console.error("Export failed:", err);
      } finally {
        isExportingRef.current = false;
        setIsExporting(false);
      }
    },
    []
  );

  return { exportElement, isExporting };
}
