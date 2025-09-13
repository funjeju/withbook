// src/utils/printWindow.ts
import React from "react";
import { createRoot } from "react-dom/client";

/** 인쇄 레이아웃 기본 스타일 (A4, 여백 12mm) */
const PRINT_STYLES = `
  @page { size: A4 portrait; margin: 12mm; }

  html, body { margin:0; padding:0; }
  body { background:#f3f4f6; } /* 밝은 회색 캔버스 */

  /* 페이지 컨테이너 */
  .a4-page {
    width: 210mm;
    min-height: 297mm;
    background: #fff;
    margin: 0 auto;         /* 가운데 정렬 */
    box-sizing: border-box;
    page-break-after: always;
  }
  .a4-page:last-child { page-break-after: auto; }

  /* 미리보기 전용 그림자 (인쇄 시 제거) */
  .print-shadow { box-shadow: 0 10px 30px rgba(0,0,0,.12); }
  @media print {
    body { background:#fff; }
    .print-shadow { box-shadow:none !important; }
  }

  /* 유틸 */
  .page-break-before { page-break-before: always; }
`;

/** 이미지/폰트 로딩을 한 번 기다림 */
async function waitForAssets(win: Window) {
  const d = win.document;
  const imgs = Array.from(d.images || []);
  await Promise.all(
    imgs.map(img => {
      if (img.complete && img.naturalWidth) return Promise.resolve(null);
      return new Promise(res => {
        img.onload = img.onerror = () => res(null);
      });
    })
  );
  // 폰트 로딩
  try {
    // @ts-ignore
    if (d.fonts?.ready) await (d.fonts as any).ready;
  } catch {}
}

function esc(s: string) {
  return (s || "").replace(/[&<>"']/g, m =>
    ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" } as any)[m]
  );
}

type PrintRequest = {
  title: string;
  /** 렌더될 React 노드(여러 페이지 포함) */
  render: () => React.ReactNode;
  /** 선택: 이미 열어둔 window를 넘기고 싶을 때 */
  targetWindow?: Window | null;
  /** @page 여백(mm) 커스텀. 기본 12 */
  pageMarginMm?: number;
};

/** 새창에 Tailwind+인쇄 CSS 주입 → React mount → print */
export async function printReactPages(req: PrintRequest) {
  const { title, render, targetWindow, pageMarginMm } = req;

  // 1) 클릭 이벤트 안에서 동기적으로 새창 오픈 (팝업 차단 회피)
  const win = targetWindow ?? window.open("", "_blank", "noopener,noreferrer,width=1024,height=800");
  if (!win) throw new Error("POPUP_BLOCKED");

  // 2) 문서 골격 작성
  const mm = Math.max(0, pageMarginMm ?? 12);
  win.document.open();
  win.document.write(`<!doctype html><html><head>
    <meta charset="utf-8" />
    <title>${esc(title)}</title>
    <!-- Tailwind CDN (프린트 전용 DOM만 스타일링) -->
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
      ${PRINT_STYLES.replace("margin: 12mm", `margin: ${mm}mm`)}
    </style>
  </head><body></body></html>`);
  win.document.close();

  // 3) React mount (새창의 DOM에 직접 렌더)
  const host = win.document.createElement("div");
  win.document.body.appendChild(host);
  const root = createRoot(host);
  root.render(render() as any);

  // 4) 자원 로딩 기다리고 인쇄
  await waitForAssets(win);
  await new Promise(r => setTimeout(r, 50)); // 레이아웃 안정화
  win.focus();

  // 인쇄 후 자동 닫기
  (win as any).onafterprint = () => {
    try { win.close(); } catch {}
  };
  win.print();
}

/** 간편 버전: 내부에서 window.open까지 처리 */
export async function smartPrint(title: string, render: () => React.ReactNode, pageMarginMm?: number) {
  return printReactPages({ title, render, pageMarginMm });
}
