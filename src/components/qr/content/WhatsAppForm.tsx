import { useState } from "react";

import { validateWhatsApp } from "@/lib/qr/qrValidation";
import type { WhatsAppQRData } from "@/types/qr";

interface WhatsAppFormProps {
  value: WhatsAppQRData["content"];
  onChange: (value: WhatsAppQRData["content"]) => void;
}

const WhatsAppForm = ({ value, onChange }: WhatsAppFormProps) => {
  const [touched, setTouched] = useState({
    phone: false,
  });

  const validation = validateWhatsApp(value);

  const showPhoneError = touched.phone && validation.field === "phone";

  return (
    <div className="mt-8 space-y-5">
      {/* Número de teléfono */}
      <div>
        <label
          htmlFor="whatsapp-phone"
          className="block text-sm font-medium text-slate-200"
        >
          Número de teléfono
        </label>

        <input
          id="whatsapp-phone"
          type="tel"
          value={value.phone}
          onChange={(event) =>
            onChange({
              ...value,
              phone: event.target.value,
            })
          }
          onBlur={() =>
            setTouched((previous) => ({
              ...previous,
              phone: true,
            }))
          }
          placeholder="+506 8888 8888"
          aria-invalid={showPhoneError}
          aria-describedby={
            showPhoneError
              ? "whatsapp-phone-error"
              : "whatsapp-phone-description"
          }
          className={`
            mt-2 w-full rounded-lg border bg-slate-800 px-4 py-3
            text-sm text-white placeholder:text-slate-500
            transition-colors focus:outline-none focus:ring-2
            ${
              showPhoneError
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/30"
                : "border-slate-700 focus:border-slate-500 focus:ring-slate-400"
            }
          `}
        />

        {showPhoneError ? (
          <p
            id="whatsapp-phone-error"
            className="mt-2 text-xs leading-5 text-red-400"
            role="alert"
          >
            {validation.message}
          </p>
        ) : (
          <p
            id="whatsapp-phone-description"
            className="mt-2 text-xs leading-5 text-slate-500"
          >
            Utiliza el código de país. Por ejemplo, +506 para Costa Rica.
          </p>
        )}
      </div>

      {/* Mensaje */}
      <div>
        <label
          htmlFor="whatsapp-message"
          className="block text-sm font-medium text-slate-200"
        >
          Mensaje
        </label>

        <textarea
          id="whatsapp-message"
          value={value.message}
          onChange={(event) =>
            onChange({
              ...value,
              message: event.target.value,
            })
          }
          placeholder="Hola, me gustaría obtener más información..."
          rows={4}
          className="mt-2 w-full resize-none rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-400"
        />

        <p className="mt-2 text-xs leading-5 text-slate-500">
          Puedes agregar un mensaje que se abrirá automáticamente en WhatsApp.
        </p>
      </div>
    </div>
  );
};

export default WhatsAppForm;
