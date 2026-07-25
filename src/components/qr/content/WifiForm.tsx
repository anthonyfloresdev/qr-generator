import { useState } from "react";

import { validateWiFi } from "@/lib/qr/qrValidation";
import type { WiFiQRData } from "@/types/qr";

interface WiFiFormProps {
  value: WiFiQRData["content"];
  onChange: (value: WiFiQRData["content"]) => void;
}

const WiFiForm = ({ value, onChange }: WiFiFormProps) => {
  const [touched, setTouched] = useState({
    ssid: false,
    password: false,
  });

  const validation = validateWiFi(value);

  const showSsidError = touched.ssid && validation.field === "ssid";

  const showPasswordError = touched.password && validation.field === "password";

  const handleChange = (
    field: keyof WiFiQRData["content"],
    fieldValue: string,
  ) => {
    onChange({
      ...value,
      [field]: fieldValue,
    });
  };

  const handleSsidBlur = () => {
    setTouched((previous) => ({
      ...previous,
      ssid: true,
    }));
  };

  const handlePasswordBlur = () => {
    setTouched((previous) => ({
      ...previous,
      password: true,
    }));
  };

  return (
    <div className="mt-8 space-y-5">
      {/* Nombre de la red */}
      <div>
        <label
          htmlFor="wifi-ssid"
          className="block text-sm font-medium text-slate-200"
        >
          Nombre de la red
        </label>

        <input
          id="wifi-ssid"
          type="text"
          value={value.ssid}
          onChange={(event) => handleChange("ssid", event.target.value)}
          onBlur={handleSsidBlur}
          placeholder="Mi red WiFi"
          aria-invalid={showSsidError}
          aria-describedby={
            showSsidError ? "wifi-ssid-error" : "wifi-ssid-description"
          }
          className={`
            mt-2 w-full rounded-lg border bg-slate-800 px-4 py-3
            text-sm text-white placeholder:text-slate-500
            transition-colors focus:outline-none focus:ring-2
            ${
              showSsidError
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/30"
                : "border-slate-700 focus:border-slate-500 focus:ring-slate-400"
            }
          `}
        />

        {showSsidError ? (
          <p
            id="wifi-ssid-error"
            className="mt-2 text-xs leading-5 text-red-400"
            role="alert"
          >
            {validation.message}
          </p>
        ) : (
          <p
            id="wifi-ssid-description"
            className="mt-2 text-xs leading-5 text-slate-500"
          >
            Introduce el nombre de la red WiFi que quieres compartir.
          </p>
        )}
      </div>

      {/* Contraseña */}
      <div>
        <label
          htmlFor="wifi-password"
          className="block text-sm font-medium text-slate-200"
        >
          Contraseña
        </label>

        <input
          id="wifi-password"
          type="password"
          value={value.password}
          onChange={(event) => handleChange("password", event.target.value)}
          onBlur={handlePasswordBlur}
          placeholder="Contraseña de la red"
          disabled={value.security === "nopass"}
          aria-invalid={showPasswordError}
          aria-describedby={
            showPasswordError
              ? "wifi-password-error"
              : "wifi-password-description"
          }
          className={`
            mt-2 w-full rounded-lg border bg-slate-800 px-4 py-3
            text-sm text-white placeholder:text-slate-500
            transition-colors focus:outline-none focus:ring-2
            disabled:cursor-not-allowed disabled:opacity-50
            ${
              showPasswordError
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/30"
                : "border-slate-700 focus:border-slate-500 focus:ring-slate-400"
            }
          `}
        />

        {showPasswordError ? (
          <p
            id="wifi-password-error"
            className="mt-2 text-xs leading-5 text-red-400"
            role="alert"
          >
            {validation.message}
          </p>
        ) : (
          <p
            id="wifi-password-description"
            className="mt-2 text-xs leading-5 text-slate-500"
          >
            Introduce la contraseña de la red WiFi.
          </p>
        )}
      </div>

      {/* Seguridad */}
      <div>
        <label
          htmlFor="wifi-security"
          className="block text-sm font-medium text-slate-200"
        >
          Seguridad
        </label>

        <select
          id="wifi-security"
          value={value.security}
          onChange={(event) =>
            handleChange(
              "security",
              event.target.value as WiFiQRData["content"]["security"],
            )
          }
          className="mt-2 w-full cursor-pointer rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white transition-colors focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          <option value="WPA">WPA / WPA2</option>
          <option value="WEP">WEP</option>
          <option value="nopass">Sin contraseña</option>
        </select>
      </div>
    </div>
  );
};

export default WiFiForm;
