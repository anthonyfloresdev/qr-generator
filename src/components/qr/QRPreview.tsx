import { useEffect, useRef } from "react";
import QRCodeStyling from "qr-code-styling";

import { getQRContent } from "@/lib/qr/qrContent";
import { hasQRContent, validateQRData } from "@/lib/qr/qrValidation";
import QRDownload from "@/components/qr/QRDownload";
import type { QRData, QRStyle } from "@/types/qr";

interface QRPreviewProps {
  data: QRData;
  style: QRStyle;
}

const QRPreview = ({ data, style }: QRPreviewProps) => {
  const qrContainerRef = useRef<HTMLDivElement>(null);
  const qrCodeRef = useRef<QRCodeStyling | null>(null);

  const validation = validateQRData(data);
  const hasContent = hasQRContent(data);

  useEffect(() => {
    if (!qrContainerRef.current) {
      return;
    }

    const qrCode = new QRCodeStyling({
      width: style.size,
      height: style.size,
      type: "svg",
      data: "",
      image: style.logo,
      imageOptions: {
        hideBackgroundDots: style.hideBackgroundDots,
        imageSize: style.logoSize,
        margin: style.logoMargin,
      },
      dotsOptions: {
        color: style.foregroundColor,
        type: style.dotsType,
      },
      backgroundOptions: {
        color: style.backgroundColor,
      },
    });

    qrCode.append(qrContainerRef.current);

    qrCodeRef.current = qrCode;
  }, []);

  useEffect(() => {
    if (!qrCodeRef.current) {
      return;
    }

    qrCodeRef.current.update({
      width: style.size,
      height: style.size,
      image: style.logo,
      imageOptions: {
        hideBackgroundDots: style.hideBackgroundDots,
        imageSize: style.logoSize,
        margin: style.logoMargin,
      },
      dotsOptions: {
        color: style.foregroundColor,
        type: style.dotsType,
      },
      backgroundOptions: {
        color: style.backgroundColor,
      },
    });
  }, [style]);

  useEffect(() => {
    if (!qrCodeRef.current) {
      return;
    }

    if (!validation.isValid) {
      qrCodeRef.current.update({
        data: "",
      });

      return;
    }

    qrCodeRef.current.update({
      data: getQRContent(data),
    });
  }, [data, validation.isValid]);

  const handleDownload = (extension: "png" | "svg" | "webp") => {
    if (!qrCodeRef.current || !validation.isValid) {
      return;
    }

    qrCodeRef.current.download({
      name: "codigo-qr",
      extension,
    });
  };

  return (
    <div className="relative flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-slate-800 bg-slate-950 p-6 sm:min-h-[400px]">
      {/* QR generado */}
      <div
        ref={qrContainerRef}
        className={`
          qr-preview w-full max-w-[min(600px,calc(100vw-3rem))]
          overflow-hidden rounded-xl bg-white p-3
          ${validation.isValid ? "block" : "hidden"}
        `}
      />

      {validation.isValid && (
        <QRDownload
          onDownload={handleDownload}
          disabled={!validation.isValid}
        />
      )}

      {/* Estado inicial */}
      {!hasContent && (
        <div className="max-w-sm text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-700 bg-slate-900">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-8 w-8 text-slate-500"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 4.5A1.5 1.5 0 0 1 5.25 3h3a1.5 1.5 0 0 1 1.5 1.5v3A1.5 1.5 0 0 1 8.25 9h-3a1.5 1.5 0 0 1-1.5-1.5v-3ZM14.25 4.5A1.5 1.5 0 0 1 15.75 3h3a1.5 1.5 0 0 1 1.5 1.5v3A1.5 1.5 0 0 1 18.75 9h-3a1.5 1.5 0 0 1-1.5-1.5v-3ZM3.75 16.5A1.5 1.5 0 0 1 5.25 15h3a1.5 1.5 0 0 1 1.5 1.5v3A1.5 1.5 0 0 1 8.25 21h-3a1.5 1.5 0 0 1-1.5-1.5v-3ZM14.25 15h1.5v1.5h-1.5V15ZM17.25 15h1.5v1.5h-1.5V15ZM14.25 18h1.5v1.5h-1.5V18ZM17.25 18h1.5v1.5h-1.5V18ZM20.25 15h.75v4.5a1.5 1.5 0 0 1-1.5 1.5H18v-1.5h1.5a.75.75 0 0 0 .75-.75V15Z"
              />
            </svg>
          </div>

          <h3 className="mt-5 text-base font-semibold text-white">
            Tu código QR aparecerá aquí
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Introduce algún contenido en el formulario para generar tu código
            QR.
          </p>
        </div>
      )}

      {/* Estado inválido */}
      {hasContent && !validation.isValid && (
        <div className="max-w-sm text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-red-900/50 bg-red-950/30">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-8 w-8 text-red-400"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m0 3.75h.007v.008H12v-.008ZM10.29 3.86 1.82 18a1.5 1.5 0 0 0 1.29 2.25h17.78A1.5 1.5 0 0 0 22.18 18L13.71 3.86a1.5 1.5 0 0 0-2.57 0Z"
              />
            </svg>
          </div>

          <h3 className="mt-5 text-base font-semibold text-white">
            No podemos generar el código QR
          </h3>

          <p className="mt-2 text-sm leading-6 text-red-400">
            {validation.message}
          </p>
        </div>
      )}
    </div>
  );
};

export default QRPreview;
