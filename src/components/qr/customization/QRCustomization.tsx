import type { QRStyle } from "@/types/qr";

import QRLogoUpload from "@/components/qr/customization/QRLogoUpload";

interface QRCustomizationProps {
  style: QRStyle;
  onChange: (style: QRStyle) => void;
}

const QRCustomization = ({ style, onChange }: QRCustomizationProps) => {
  const handleChange = <K extends keyof QRStyle>(
    property: K,
    value: QRStyle[K],
  ) => {
    onChange({
      ...style,
      [property]: value,
    });
  };

  return (
    <div className="mt-8 rounded-xl border border-slate-800 bg-slate-950 p-6">
      <div>
        <h3 className="text-base font-semibold text-white">
          Personalizar código QR
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Personaliza la apariencia de tu código QR.
        </p>
      </div>

      <div className="mt-6 space-y-6">
        {/* Tamaño */}
        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="qr-size"
              className="text-sm font-medium text-slate-200"
            >
              Tamaño
            </label>

            <span className="text-sm text-slate-400">{style.size}px</span>
          </div>

          <input
            id="qr-size"
            type="range"
            min="200"
            max="600"
            step="50"
            value={style.size}
            onChange={(event) =>
              handleChange("size", Number(event.target.value))
            }
            className="mt-4 w-full cursor-pointer accent-white"
          />

          <div className="mt-2 flex justify-between text-xs text-slate-600">
            <span>200px</span>
            <span>600px</span>
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            El código QR se adaptará al espacio disponible. La resolución
            seleccionada se aplicará al descargarlo.
          </p>
        </div>

        {/* Colores */}
        <div className="grid gap-5 sm:grid-cols-2">
          {/* Color QR */}
          <div>
            <label
              htmlFor="qr-foreground-color"
              className="block text-sm font-medium text-slate-200"
            >
              Color del código
            </label>

            <div className="mt-2 flex items-center gap-3">
              <input
                id="qr-foreground-color"
                type="color"
                value={style.foregroundColor}
                onChange={(event) =>
                  handleChange("foregroundColor", event.target.value)
                }
                className="h-11 w-14 cursor-pointer rounded-lg border border-slate-700 bg-slate-800 p-1"
              />

              <span className="text-sm uppercase text-slate-400">
                {style.foregroundColor}
              </span>
            </div>
          </div>

          {/* Color fondo */}
          <div>
            <label
              htmlFor="qr-background-color"
              className="block text-sm font-medium text-slate-200"
            >
              Color de fondo
            </label>

            <div className="mt-2 flex items-center gap-3">
              <input
                id="qr-background-color"
                type="color"
                value={style.backgroundColor}
                onChange={(event) =>
                  handleChange("backgroundColor", event.target.value)
                }
                className="h-11 w-14 cursor-pointer rounded-lg border border-slate-700 bg-slate-800 p-1"
              />

              <span className="text-sm uppercase text-slate-400">
                {style.backgroundColor}
              </span>
            </div>
          </div>
        </div>

        {/* Tipo de puntos */}
        <div>
          <label
            htmlFor="qr-dots-type"
            className="block text-sm font-medium text-slate-200"
          >
            Estilo del código
          </label>

          <select
            id="qr-dots-type"
            value={style.dotsType}
            onChange={(event) =>
              handleChange(
                "dotsType",
                event.target.value as QRStyle["dotsType"],
              )
            }
            className="mt-2 w-full cursor-pointer rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white transition-colors focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <option value="square">Cuadrado</option>
            <option value="dots">Puntos</option>
            <option value="rounded">Redondeado</option>
            <option value="classy">Clásico</option>
            <option value="classy-rounded">Clásico redondeado</option>
            <option value="extra-rounded">Extra redondeado</option>
          </select>
        </div>
      </div>
      <QRLogoUpload
        value={style.logo}
        onChange={(logo) => handleChange("logo", logo)}
      />
      {style.logo && (
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="qr-logo-size"
                className="text-sm font-medium text-slate-200"
              >
                Tamaño del logo
              </label>

              <span className="text-sm text-slate-400">
                {Math.round(style.logoSize * 100)}%
              </span>
            </div>

            <input
              id="qr-logo-size"
              type="range"
              min="0.1"
              max="0.45"
              step="0.05"
              value={style.logoSize}
              onChange={(event) =>
                handleChange("logoSize", Number(event.target.value))
              }
              className="mt-4 w-full cursor-pointer accent-white"
            />

            <div className="mt-2 flex justify-between text-xs text-slate-600">
              <span>10%</span>
              <span>45%</span>
            </div>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              Controla el tamaño de la imagen en el centro del código QR.
            </p>
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="qr-logo-margin"
                className="text-sm font-medium text-slate-200"
              >
                Margen del logo
              </label>

              <span className="text-sm text-slate-400">
                {style.logoMargin}px
              </span>
            </div>

            <input
              id="qr-logo-margin"
              type="range"
              min="0"
              max="20"
              step="1"
              value={style.logoMargin}
              onChange={(event) =>
                handleChange("logoMargin", Number(event.target.value))
              }
              className="mt-4 w-full cursor-pointer accent-white"
            />

            <div className="mt-2 flex justify-between text-xs text-slate-600">
              <span>0px</span>
              <span>20px</span>
            </div>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              Añade espacio alrededor del logo para mejorar su separación
              respecto al código QR.
            </p>
          </div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <label
                htmlFor="qr-hide-background-dots"
                className="text-sm font-medium text-slate-200"
              >
                Limpiar área del logo
              </label>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Oculta los módulos del QR que quedan detrás del logo.
              </p>
            </div>

            <button
              id="qr-hide-background-dots"
              type="button"
              role="switch"
              aria-checked={style.hideBackgroundDots}
              onClick={() =>
                handleChange("hideBackgroundDots", !style.hideBackgroundDots)
              }
              className={`
              relative h-6 w-11 shrink-0 cursor-pointer rounded-full
              transition-colors
              ${style.hideBackgroundDots ? "bg-white" : "bg-slate-700"}
            `}
                      >
                        <span
                          className={`
                absolute left-1 top-1 h-4 w-4 rounded-full
                transition-transform
                ${
                  style.hideBackgroundDots
                    ? "translate-x-5 bg-slate-900"
                    : "translate-x-0 bg-slate-400"
                }
              `}
                        />
                      </button>
                    </div>
                  </div>
                )}
    </div>
  );
};

export default QRCustomization;
