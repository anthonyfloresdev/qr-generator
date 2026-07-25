import { useState } from "react";

import type { QRData, QRType, QRStyle } from "@/types/qr";

import QRPreview from "@/components/qr/QRPreview";
import QRConfiguration from "@/components/qr/configuration/QRConfiguration";

export const DEFAULT_QR_STYLE: QRStyle = {
  size: 300,
  foregroundColor: "#000000",
  backgroundColor: "#ffffff",
  dotsType: "square",
  logo: undefined,
  logoSize: 0.4,
  logoMargin: 8,
  hideBackgroundDots: true,
};

const QRGenerator = () => {
  const [qrData, setQrData] = useState<QRData>({
    type: "url",
    content: {
      url: "",
    },
  });

  const [style, setStyle] = useState<QRStyle>(DEFAULT_QR_STYLE);

  const handleTypeChange = (type: QRType) => {
    switch (type) {
      case "url":
        setQrData({
          type: "url",
          content: {
            url: "",
          },
        });
        break;

      case "text":
        setQrData({
          type: "text",
          content: {
            text: "",
          },
        });
        break;

      case "wifi":
        setQrData({
          type: "wifi",
          content: {
            ssid: "",
            password: "",
            security: "WPA",
          },
        });
        break;

      case "whatsapp":
        setQrData({
          type: "whatsapp",
          content: {
            phone: "",
            message: "",
          },
        });
        break;
    }
  };

  return (
    <section
      id="qr-generator"
      className="bg-slate-950 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Generador QR
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
            Crea y personaliza tu código QR directamente desde tu navegador.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Configuración */}
          <QRConfiguration
            data={qrData}
            style={style}
            onDataChange={setQrData}
            onStyleChange={setStyle}
            onTypeChange={handleTypeChange}
          />

          {/* Vista previa */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-xl sm:p-6">
            <h2 className="text-xl font-semibold text-white sm:text-2xl">
              Vista previa
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Tu código QR aparecerá aquí.
            </p>

            <div className="mt-6">
              <QRPreview data={qrData} style={style} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QRGenerator;
