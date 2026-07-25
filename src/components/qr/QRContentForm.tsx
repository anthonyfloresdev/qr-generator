import type { QRData } from "@/types/qr";

import URLForm from "@/components/qr/content/URLForm";
import TextForm from "@/components/qr/content/TextForm";
import WiFiForm from "@/components/qr/content/WifiForm";
import WhatsAppForm from "@/components/qr/content/WhatsAppForm";

interface QRContentFormProps {
  data: QRData;
  onChange: (data: QRData) => void;
}

const QRContentForm = ({ data, onChange }: QRContentFormProps) => {
  switch (data.type) {
    case "url":
      return (
        <URLForm
          value={data.content.url}
          onChange={(url) =>
            onChange({
              ...data,
              content: {
                url,
              },
            })
          }
        />
      );

    case "text":
      return (
        <TextForm
          value={data.content.text}
          onChange={(text) =>
            onChange({
              ...data,
              content: {
                text,
              },
            })
          }
        />
      );

    case "wifi":
      return (
        <WiFiForm
          value={data.content}
          onChange={(content) =>
            onChange({
              ...data,
              content,
            })
          }
        />
      );

    case "whatsapp":
      return (
        <WhatsAppForm
          value={data.content}
          onChange={(content) =>
            onChange({
              ...data,
              content,
            })
          }
        />
      );

    default:
      return null;
  }
};

export default QRContentForm;
