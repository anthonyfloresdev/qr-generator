import { useEffect, useRef, useState } from "react";

interface QRLogoUploadProps {
  value?: string;
  onChange: (value?: string) => void;
}

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const MAX_IMAGE_DIMENSION = 512;

const ALLOWED_FILE_TYPES = ["image/png", "image/jpeg", "image/webp"];

const QRLogoUpload = ({ value, onChange }: QRLogoUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const previousUrlRef = useRef<string | undefined>(undefined);

  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    return () => {
      if (previousUrlRef.current) {
        URL.revokeObjectURL(previousUrlRef.current);
      }
    };
  }, []);

  const optimizeImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        const image = new Image();

        image.onload = () => {
          const scale = Math.min(
            1,
            MAX_IMAGE_DIMENSION / image.width,
            MAX_IMAGE_DIMENSION / image.height,
          );

          const width = Math.round(image.width * scale);

          const height = Math.round(image.height * scale);

          const canvas = document.createElement("canvas");

          canvas.width = width;
          canvas.height = height;

          const context = canvas.getContext("2d");

          if (!context) {
            reject(new Error("No se pudo procesar la imagen."));

            return;
          }

          context.drawImage(image, 0, 0, width, height);

          canvas.toBlob(
            (blob) => {
              if (!blob) {
                reject(new Error("No se pudo optimizar la imagen."));

                return;
              }

              const optimizedUrl = URL.createObjectURL(blob);

              resolve(optimizedUrl);
            },
            "image/webp",
            0.85,
          );
        };

        image.onerror = () => {
          reject(new Error("No se pudo cargar la imagen."));
        };

        image.src = reader.result as string;
      };

      reader.onerror = () => {
        reject(new Error("No se pudo leer el archivo."));
      };

      reader.readAsDataURL(file);
    });
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setError(null);
    setIsProcessing(true);

    try {
      if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        throw new Error("Selecciona una imagen PNG, JPG o WebP.");
      }

      if (file.size > MAX_FILE_SIZE) {
        throw new Error("La imagen no puede superar los 2 MB.");
      }

      const optimizedUrl = await optimizeImage(file);

      if (previousUrlRef.current) {
        URL.revokeObjectURL(previousUrlRef.current);
      }

      previousUrlRef.current = optimizedUrl;

      onChange(optimizedUrl);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "No se pudo procesar la imagen.",
      );
    } finally {
      setIsProcessing(false);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  const handleRemove = () => {
    if (previousUrlRef.current) {
      URL.revokeObjectURL(previousUrlRef.current);

      previousUrlRef.current = undefined;
    }

    setError(null);
    onChange(undefined);
  };

  return (
    <div>
      <div>
        <h4 className="text-sm font-medium text-slate-200">Logo</h4>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          Añade una imagen al centro del código QR. La imagen se procesa
          localmente en tu navegador.
        </p>
      </div>

      {value ? (
        <div className="mt-4 flex flex-col gap-4 rounded-lg border border-slate-700 bg-slate-800 p-4 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-white p-2">
            <img
              src={value}
              alt="Vista previa del logo"
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-white">Logo seleccionado</p>

            <p className="mt-1 text-xs text-slate-500">
              Optimizado para su uso en el código QR.
            </p>

            <div className="mt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="cursor-pointer text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                Cambiar logo
              </button>

              <button
                type="button"
                onClick={handleRemove}
                className="cursor-pointer text-sm font-medium text-red-400 transition-colors hover:text-red-300"
              >
                Eliminar logo
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={isProcessing}
          onClick={() => inputRef.current?.click()}
          className="mt-4 flex w-full cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-700 bg-slate-900 px-6 py-8 text-center transition-colors hover:border-slate-500 hover:bg-slate-800 disabled:cursor-wait disabled:opacity-60"
        >
          {isProcessing ? (
            <>
              <span className="text-sm font-medium text-slate-300">
                Procesando imagen...
              </span>

              <span className="mt-1 text-xs text-slate-500">
                Optimizando el logo en tu navegador.
              </span>
            </>
          ) : (
            <>
              <span className="text-sm font-medium text-slate-300">
                Seleccionar logo
              </span>

              <span className="mt-1 text-xs text-slate-500">
                PNG, JPG o WebP · Máximo 2 MB
              </span>
            </>
          )}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />

      {error && (
        <p className="mt-2 text-xs leading-5 text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default QRLogoUpload;
