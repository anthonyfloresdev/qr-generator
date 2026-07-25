import type {
  QRData,
  URLQRData,
  TextQRData,
  WiFiQRData,
  WhatsAppQRData,
} from "@/types/qr";

export interface QRValidationResult {
  isValid: boolean;
  message?: string;
  field?: string;
}

export const validateURL = (
  content: URLQRData["content"],
): QRValidationResult => {
  const url = content.url.trim();

  if (!url) {
    return {
      isValid: false,
      field: "url",
      message: "Introduce una URL.",
    };
  }

  try {
    const parsedUrl = new URL(url);

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return {
        isValid: false,
        field: "url",
        message: "La URL debe comenzar con http:// o https://.",
      };
    }
  } catch {
    return {
      isValid: false,
      field: "url",
      message: "Introduce una URL válida.",
    };
  }

  return {
    isValid: true,
  };
};

export const validateText = (
  content: TextQRData["content"],
): QRValidationResult => {
  if (!content.text.trim()) {
    return {
      isValid: false,
      field: "text",
      message: "Introduce algún texto.",
    };
  }

  return {
    isValid: true,
  };
};

export const validateWiFi = (
  content: WiFiQRData["content"],
): QRValidationResult => {
  if (!content.ssid.trim()) {
    return {
      isValid: false,
      field: "ssid",
      message: "Introduce el nombre de la red WiFi.",
    };
  }

  if (content.security !== "nopass" && !content.password.trim()) {
    return {
      isValid: false,
      field: "password",
      message: "Introduce la contraseña de la red WiFi.",
    };
  }

  return {
    isValid: true,
  };
};

export const validateWhatsApp = (
  content: WhatsAppQRData["content"],
): QRValidationResult => {
  const phone = content.phone.replace(/\D/g, "");

  if (!phone) {
    return {
      isValid: false,
      field: "phone",
      message: "Introduce un número de teléfono.",
    };
  }

  if (phone.length < 8) {
    return {
      isValid: false,
      field: "phone",
      message: "Introduce un número de teléfono válido.",
    };
  }

  return {
    isValid: true,
  };
};

export const validateQRData = (data: QRData): QRValidationResult => {
  switch (data.type) {
    case "url":
      return validateURL(data.content);

    case "text":
      return validateText(data.content);

    case "wifi":
      return validateWiFi(data.content);

    case "whatsapp":
      return validateWhatsApp(data.content);

    default:
      return {
        isValid: false,
        message: "Los datos introducidos no son válidos.",
      };
  }
};

export const hasQRContent = (data: QRData): boolean => {
  switch (data.type) {
    case "url":
      return data.content.url.trim().length > 0;

    case "text":
      return data.content.text.trim().length > 0;

    case "wifi":
      return data.content.ssid.trim().length > 0;

    case "whatsapp":
      return data.content.phone.trim().length > 0;

    default:
      return false;
  }
};
