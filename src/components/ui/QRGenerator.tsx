"use client";

import React, { useMemo, useRef } from "react";
import { Download } from "lucide-react";

function generateQRMatrix(value: string, size = 25): boolean[][] {
  const matrix: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false)
  );
  const reserved: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false)
  );

  const drawFinder = (r0: number, c0: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = r0 + r;
        const cc = c0 + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        reserved[rr][cc] = true;
        if (r === -1 || r === 7 || c === -1 || c === 7) {
          matrix[rr][cc] = false;
        } else if (
          r === 0 ||
          r === 6 ||
          c === 0 ||
          c === 6 ||
          (r >= 2 && r <= 4 && c >= 2 && c <= 4)
        ) {
          matrix[rr][cc] = true;
        } else {
          matrix[rr][cc] = false;
        }
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    reserved[6][i] = true;
    matrix[6][i] = i % 2 === 0;
    reserved[i][6] = true;
    matrix[i][6] = i % 2 === 0;
  }

  // Alignment pattern near bottom-right
  const ar = size - 9;
  const ac = size - 9;
  for (let r = -2; r <= 2; r++) {
    for (let c = -2; c <= 2; c++) {
      reserved[ar + r][ac + c] = true;
      matrix[ar + r][ac + c] =
        Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
    }
  }

  // Deterministic PRNG seeded by value
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (reserved[r][c]) continue;
      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619);
      matrix[r][c] = ((hash >>> 0) % 100) < 48;
    }
  }

  return matrix;
}

interface QRGeneratorProps {
  value: string;
  label?: string;
  sizePx?: number;
  showDownload?: boolean;
  darkBg?: boolean;
}

export function QRGenerator({
  value,
  label,
  sizePx = 160,
  showDownload = true,
  darkBg = false,
}: QRGeneratorProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const gridSize = 25;
  const matrix = useMemo(() => generateQRMatrix(value || "AEGISPULSE", gridSize), [value]);

  const handleDownloadPNG = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const scale = 4;
    canvas.width = sizePx * scale;
    canvas.height = sizePx * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      ctx.fillStyle = darkBg ? "#0b1120" : "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      const pngUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = pngUrl;
      a.download = `${(value || "aegispulse-qr").toLowerCase().replace(/[^a-z0-9-_]/g, "-")}.png`;
      a.click();
    };
    img.src = url;
  };

  return (
    <div className="inline-flex flex-col items-center gap-3">
      <div
        className={`p-3 rounded-xl border ${
          darkBg ? "bg-[#0b1120] border-white/15" : "bg-white border-slate-200"
        } shadow-lg`}
      >
        <svg
          ref={svgRef}
          width={sizePx}
          height={sizePx}
          viewBox={`0 0 ${gridSize + 2} ${gridSize + 2}`}
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`QR Code for ${value}`}
        >
          <rect
            x="0"
            y="0"
            width={gridSize + 2}
            height={gridSize + 2}
            fill={darkBg ? "#0b1120" : "#ffffff"}
          />
          {matrix.map((row, r) =>
            row.map((cell, c) =>
              cell ? (
                <rect
                  key={`${r}-${c}`}
                  x={c + 1}
                  y={r + 1}
                  width={1}
                  height={1}
                  rx={0.15}
                  fill={darkBg ? "#f8fafc" : "#0b1120"}
                />
              ) : null
            )
          )}
        </svg>
      </div>
      {label && <span className="text-[11px] font-mono text-slate-400">{label}</span>}
      {showDownload && (
        <button
          type="button"
          onClick={handleDownloadPNG}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-600/20 text-blue-300 border border-blue-500/30 hover:bg-blue-600/30 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          Download QR (PNG)
        </button>
      )}
    </div>
  );
}
