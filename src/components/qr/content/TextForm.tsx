import { useState } from "react";

import { validateText } from "@/lib/qr/qrValidation";

interface TextFormProps {
  value: string;
  onChange: (value: string) => void;
}

const TextForm = ({ value, onChange }: TextFormProps) => {
  const [touched, setTouched] = useState(false);

  const validation = validateText({
    text: value,
  });

  const showError = touched && !validation.isValid;

  return (
    <div className="mt-8">
      <label
        htmlFor="qr-text"
        className="block text-sm font-medium text-slate-200"
      >
        Texto
      </label>

      <textarea
        id="qr-text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={() => setTouched(true)}
        placeholder="Escribe el texto que quieres convertir en un código QR..."
        rows={5}
        aria-invalid={showError}
        aria-describedby={showError ? "qr-text-error" : "qr-text-description"}
        className={`
          mt-2 w-full resize-none rounded-lg border bg-slate-800 px-4 py-3
          text-sm text-white placeholder:text-slate-500 transition-colors
          focus:outline-none focus:ring-2
          ${
            showError
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/30"
              : "border-slate-700 focus:border-slate-500 focus:ring-slate-400"
          }
        `}
      />

      {showError ? (
        <p
          id="qr-text-error"
          className="mt-2 text-xs leading-5 text-red-400"
          role="alert"
        >
          {validation.message}
        </p>
      ) : (
        <p
          id="qr-text-description"
          className="mt-2 text-xs leading-5 text-slate-500"
        >
          Puedes introducir cualquier texto que quieras compartir mediante el
          código QR.
        </p>
      )}
    </div>
  );
};

export default TextForm;
