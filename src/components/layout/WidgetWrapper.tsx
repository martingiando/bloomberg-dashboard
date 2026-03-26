import { memo, useRef, useState, useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ExternalLink, Download, Image, FileText } from "lucide-react";
import { useTearOut } from "@/hooks/useTearOut";
import { useExport } from "@/hooks/useExport";
import type { WidgetId } from "@/types";

interface WidgetWrapperProps {
  title: string;
  widgetId: WidgetId;
  children: ReactNode;
}

function ExportMenu({
  anchorRef,
  onClose,
  onExport,
}: {
  anchorRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onExport: (format: "png" | "pdf") => void;
}) {
  const [pos, setPos] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (anchorRef.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      setPos({
        top: rect.bottom + 4,
        left: rect.right - 144, // 144 = w-36 = 9rem
      });
    }
  }, [anchorRef]);

  return createPortal(
    <>
      <div className="fixed inset-0 z-[9998]" onClick={onClose} />
      <div
        className="fixed z-[9999] w-36 bg-bg-widget border border-border-widget rounded-lg shadow-lg p-1.5"
        style={{ top: pos.top, left: pos.left }}
      >
        <button
          onClick={() => onExport("png")}
          className="flex items-center gap-2 w-full px-2 py-1.5 text-[11px] text-text-primary hover:bg-border-widget/50 rounded transition-colors"
        >
          <Image size={12} />
          Save as PNG
        </button>
        <button
          onClick={() => onExport("pdf")}
          className="flex items-center gap-2 w-full px-2 py-1.5 text-[11px] text-text-primary hover:bg-border-widget/50 rounded transition-colors"
        >
          <FileText size={12} />
          Print / PDF
        </button>
      </div>
    </>,
    document.body
  );
}

function WidgetWrapperInner({ title, widgetId, children }: WidgetWrapperProps) {
  const { tearOut } = useTearOut(widgetId);
  const { exportElement } = useExport();
  const cardRef = useRef<HTMLDivElement>(null);
  const exportBtnRef = useRef<HTMLButtonElement>(null);
  const [showMenu, setShowMenu] = useState(false);

  const handleExport = (format: "png" | "pdf") => {
    setShowMenu(false);
    exportElement(cardRef.current, widgetId, format);
  };

  return (
    <Card
      ref={cardRef}
      className="h-full bg-bg-widget border-border-widget flex flex-col overflow-hidden"
    >
      <CardHeader className="widget-drag-handle flex-row items-center justify-between py-2 px-4 cursor-grab active:cursor-grabbing border-b border-border-widget space-y-0">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted">
          {title}
        </h2>
        <div className="flex items-center gap-1" data-export-ignore>
          <button
            ref={exportBtnRef}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={() => setShowMenu((s) => !s)}
            className="text-text-muted hover:text-text-primary transition-colors p-1"
            title="Export widget"
          >
            <Download size={13} />
          </button>
          <button
            onMouseDown={(e) => e.stopPropagation()}
            onClick={tearOut}
            className="text-text-muted hover:text-text-primary transition-colors p-1"
            title="Open in new window"
          >
            <ExternalLink size={13} />
          </button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4 overflow-hidden">
        {children}
      </CardContent>
      {showMenu && (
        <ExportMenu
          anchorRef={exportBtnRef}
          onClose={() => setShowMenu(false)}
          onExport={handleExport}
        />
      )}
    </Card>
  );
}

export const WidgetWrapper = memo(WidgetWrapperInner);
