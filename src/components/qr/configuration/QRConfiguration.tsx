import { useState } from "react";

import type { QRData, QRStyle, QRType } from "@/types/qr";

import QRContentForm from "@/components/qr/QRContentForm";
import QRTypeSelector from "@/components/qr/QRTypeSelector";
import QRCustomization from "@/components/qr/customization/QRCustomization";

interface QRConfigurationProps {
  data: QRData;
  style: QRStyle;
  onDataChange: (data: QRData) => void;
  onStyleChange: (style: QRStyle) => void;
  onTypeChange: (type: QRType) => void;
}

type ConfigurationTab = "content" | "design";

const QRConfiguration = ({
  data,
  style,
  onDataChange,
  onStyleChange,
  onTypeChange,
}: QRConfigurationProps) => {
  const [activeTab, setActiveTab] = useState<ConfigurationTab>("content");

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-xl sm:p-6">
      <div>
        <h2 className="text-xl font-semibold text-white sm:text-2xl">
          Configuración
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          Personaliza el contenido y el diseño de tu código QR.
        </p>
      </div>

      {/* Tabs */}
      <div
        className="mt-6 grid grid-cols-2 rounded-xl border border-slate-800 bg-slate-950 p-1"
        role="tablist"
        aria-label="Configuración del código QR"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "content"}
          onClick={() => setActiveTab("content")}
          className={`
            rounded-lg px-4 py-2.5 text-sm font-medium
            transition-colors
            ${
              activeTab === "content"
                ? "bg-slate-800 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }
          `}
        >
          Contenido
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "design"}
          onClick={() => setActiveTab("design")}
          className={`
            rounded-lg px-4 py-2.5 text-sm font-medium
            transition-colors
            ${
              activeTab === "design"
                ? "bg-slate-800 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }
          `}
        >
          Diseño
        </button>
      </div>

      {/* Contenido */}
      {activeTab === "content" && (
        <div
          className="mt-6"
          role="tabpanel"
          aria-label="Configuración del contenido"
        >
          <QRTypeSelector value={data.type} onChange={onTypeChange} />

          <QRContentForm data={data} onChange={onDataChange} />
        </div>
      )}

      {/* Diseño */}
      {activeTab === "design" && (
        <div
          className="mt-6"
          role="tabpanel"
          aria-label="Configuración del diseño"
        >
          <QRCustomization style={style} onChange={onStyleChange} />
        </div>
      )}
    </div>
  );
};

export default QRConfiguration;
