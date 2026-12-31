import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import { ZoomIn, ZoomOut } from "lucide-react";

const ZOOMS = [1, 1.5, 2, 3];

// Shows a PDF inside the page, because many phones can't show one by themselves
export function PdfReader({ file }: { file: string }) {
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [ratio, setRatio] = useState(1.414);
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(0);

  useEffect(() => {
    let stopped = false;
    let stop: (() => void) | undefined;
    const open = async () => {
      // The "legacy" build also works on older phones
      const [pdfjs, worker] = await Promise.all([
        import("pdfjs-dist/legacy/build/pdf.mjs"),
        import("pdfjs-dist/legacy/build/pdf.worker.min.mjs?url"),
      ]);
      if (stopped) return;
      pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
      const task = pdfjs.getDocument({ url: file });
      stop = () => void task.destroy();
      const doc = await task.promise;
      const { width, height } = (await doc.getPage(1)).getViewport({ scale: 1 });
      if (stopped) return;
      setRatio(height / width);
      setPdf(doc);
    };
    open().catch((err) => {
      if (stopped) return;
      console.error("Could not open the book:", err);
      setFailed(true);
    });
    return () => {
      stopped = true;
      stop?.();
    };
  }, [file]);

  if (failed) {
    return (
      <p role="alert" className="rounded-2xl border border-border bg-card p-6">
        Sorry, this book can't be shown here. Please use the Download button to read it.
      </p>
    );
  }
  if (!pdf) {
    return (
      <p role="status" className="rounded-2xl border border-border bg-card p-6">
        Opening the book...
      </p>
    );
  }
  const button = "rounded-full border border-border bg-card p-3 disabled:opacity-40";
  return (
    <>
      <div className="overflow-x-auto">
        <div className="space-y-3" style={{ width: `${(ZOOMS[zoom] ?? 1) * 100}%` }}>
          {Array.from({ length: pdf.numPages }, (_, i) => (
            <PdfPage key={i} pdf={pdf} number={i + 1} ratio={ratio} zoom={zoom} />
          ))}
        </div>
      </div>
      <div className="sticky bottom-4 z-10 mt-4 flex justify-center gap-3">
        <button
          type="button"
          aria-label="Smaller"
          className={button}
          disabled={zoom === 0}
          onClick={() => setZoom(zoom - 1)}
        >
          <ZoomOut size={20} />
        </button>
        <button
          type="button"
          aria-label="Bigger"
          className={button}
          disabled={zoom === ZOOMS.length - 1}
          onClick={() => setZoom(zoom + 1)}
        >
          <ZoomIn size={20} />
        </button>
      </div>
    </>
  );
}

function PdfPage({
  pdf,
  number,
  ratio: firstRatio,
  zoom,
}: {
  pdf: PDFDocumentProxy;
  number: number;
  ratio: number;
  zoom: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ratio, setRatio] = useState(firstRatio);

  // Draw a page only while it is near the screen, so a long book stays light on a phone
  useEffect(() => {
    const holder = box.current;
    const target = canvas.current;
    if (!holder || !target) return undefined;
    let task: RenderTask | undefined;
    let near = false;
    const draw = async () => {
      const page = await pdf.getPage(number);
      if (!near) return;
      const size = page.getViewport({ scale: 1 });
      setRatio(size.height / size.width);
      const pixels = Math.min(holder.clientWidth * Math.min(window.devicePixelRatio, 2), 2400);
      const viewport = page.getViewport({ scale: pixels / size.width });
      target.width = Math.floor(viewport.width);
      target.height = Math.floor(viewport.height);
      task = page.render({ canvas: target, viewport });
      await task.promise;
    };
    const watcher = new IntersectionObserver(
      ([entry]) => {
        const isNear = entry?.isIntersecting ?? false;
        if (isNear === near) return;
        near = isNear;
        task?.cancel();
        if (near) {
          draw().catch((err) => {
            if (err?.name !== "RenderingCancelledException") console.error(err);
          });
        } else {
          target.width = 0;
          target.height = 0;
        }
      },
      { rootMargin: "800px 0px" },
    );
    watcher.observe(holder);
    return () => {
      near = false;
      watcher.disconnect();
      task?.cancel();
    };
  }, [pdf, number, zoom]);

  return (
    <div
      ref={box}
      className="overflow-hidden rounded-lg bg-white"
      style={{ aspectRatio: 1 / ratio }}
    >
      <canvas
        ref={canvas}
        role="img"
        aria-label={`Page ${number} of ${pdf.numPages}`}
        className="h-full w-full"
      />
    </div>
  );
}
