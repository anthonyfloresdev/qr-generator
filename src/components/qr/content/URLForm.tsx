import { useState } from "react";

import { validateURL } from "@/lib/qr/qrValidation";

interface URLFormProps {
  value: string;
  onChange: (value: string) => void;
}

const URLForm = ({ value, onChange }: URLFormProps) => {
  const [touched, setTouched] = useState(false);

  const validation = validateURL({
    url: value,
  });

  const showError = touched && !validation.isValid;

  return (
    <div className="mt-8">
      <label
        htmlFor="qr-url"
        className="block text-sm font-medium text-slate-200"
      >
        URL
      </label>

      <input
        id="qr-url"
        type="url"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={() => setTouched(true)}
        placeholder="https://ejemplo.com"
        aria-invalid={showError}
        aria-describedby={showError ? "qr-url-error" : "qr-url-description"}
        className={`
          mt-2 w-full rounded-lg border bg-slate-800 px-4 py-3
          text-sm text-white placeholder:text-slate-500
          transition-colors focus:outline-none focus:ring-2
          ${
            showError
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/30"
              : "border-slate-700 focus:border-slate-500 focus:ring-slate-400"
          }
        `}
      />

      {showError ? (
        <p
          id="qr-url-error"
          className="mt-2 text-xs leading-5 text-red-400"
          role="alert"
        >
          {validation.message}
        </p>
      ) : (
        <p
          id="qr-url-description"
          className="mt-2 text-xs leading-5 text-slate-500"
        >
          Introduce la dirección web que quieres codificar en tu código QR.
        </p>
      )}
    </div>
  );
};

export default URLForm;
