type QRDownloadExtension = "png" | "svg" | "webp";

interface QRDownloadProps {
  onDownload: (extension: QRDownloadExtension) => void;
  disabled: boolean;
}

const QRDownload = ({ onDownload, disabled }: QRDownloadProps) => {
  return (
    <div className="mt-6 w-full max-w-[600px]">
      <p className="mb-3 text-sm font-medium text-slate-200">
        Descargar código QR
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <button
          type="button"
          disabled={disabled}
          onClick={() => onDownload("png")}
          className="cursor-pointer rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          PNG
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={() => onDownload("svg")}
          className="cursor-pointer rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          SVG
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={() => onDownload("webp")}
          className="cursor-pointer rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          WebP
        </button>
      </div>
    </div>
  );
};

export default QRDownload;
