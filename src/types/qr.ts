// For Options
export type QRType = "url" | "text" | "wifi" | "whatsapp";

export interface QRTypeOption {
  id: QRType;
  label: string;
}

// For Content Data
export interface URLQRData {
  type: "url";
  content: {
    url: string;
  };
}

export interface TextQRData {
  type: "text";
  content: {
    text: string;
  };
}

export interface WiFiQRData {
  type: "wifi";
  content: {
    ssid: string;
    password: string;
    security: "WPA" | "WEP" | "nopass";
  };
}

export interface WhatsAppQRData {
  type: "whatsapp";
  content: {
    phone: string;
    message: string;
  };
}

export type QRData = URLQRData | TextQRData | WiFiQRData | WhatsAppQRData;

// For styles configuration
export type QRDotsType =
  "square" | "dots" | "rounded" | "classy" | "classy-rounded" | "extra-rounded";

export interface QRStyle {
  size: number;
  foregroundColor: string;
  backgroundColor: string;
  dotsType: QRDotsType;
  logo?: string;
  logoSize: number;
  logoMargin: number;
  hideBackgroundDots: boolean;
}
