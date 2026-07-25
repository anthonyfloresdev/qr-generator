import type { QRData } from "@/types/qr";

export const getQRContent = (data: QRData): string => {
  switch (data.type) {
    case "url":
      return data.content.url;
    case "text":
      return data.content.text;
    case "wifi":
      return `WIFI:T:${data.content.security};S:${data.content.ssid};P:${data.content.password};;`;
    case "whatsapp":
      return `https://wa.me/${data.content.phone.replace(/\D/g, "")}?text=${encodeURIComponent(data.content.message)}`;
  }
};
