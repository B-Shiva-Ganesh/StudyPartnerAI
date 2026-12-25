export interface ChatMessage {
  sender: "student" | "assistant";
  text: string;
}

export interface ChatCitation {
  title: string;
  url?: string;
}

export interface ActiveMaterialForChat {
  name: string;
  type: string;
  parsedText: string;
  base64Data?: string;
  mimeType?: string;
}
