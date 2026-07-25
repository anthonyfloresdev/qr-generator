import type { QRType, QRTypeOption } from "@/types/qr";

interface QRTypeSelectorProps {
  value: QRType;
  onChange: (type: QRType) => void;
}

const qrTypes: QRTypeOption[] = [
  {
    id: "url",
    label: "URL",
  },
  {
    id: "text",
    label: "Texto",
  },
  {
    id: "wifi",
    label: "WiFi",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
  },
];

const QRTypeSelector = ({ value, onChange }: QRTypeSelectorProps) => {
  return (
    <div className="mt-8">
      <h3 className="text-sm font-medium text-slate-200">Tipo de contenido</h3>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {qrTypes.map((type) => {
          const isSelected = value === type.id;
          return (
            <button
              key={type.id}
              type="button"
              onClick={() => onChange(type.id)}
              className={`
                cursor-pointer rounded-lg border px-3 py-2.5
                text-sm font-medium transition-colors
                focus:outline-none focus:ring-2
                focus:ring-slate-400 focus:ring-offset-2
                focus:ring-offset-slate-900
                ${
                  isSelected
                    ? "border-white bg-white text-slate-950"
                    : "border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-600 hover:bg-slate-700 hover:text-white"
                }
              `}
            >
              {type.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QRTypeSelector;
