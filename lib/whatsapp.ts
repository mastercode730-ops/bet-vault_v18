export const WHATSAPP_NUMBER = "918764465110";

export interface WhatsAppLinkOptions {
  message?: string;
  exchange?: string;
  bonusCode?: string;
  source?: string;
}

export function getWhatsAppLink(options: WhatsAppLinkOptions | string = {}): string {
  if (typeof options === "string") {
    const encodedMsg = encodeURIComponent(options);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;
  }

  const {
    message,
    exchange = "Bet Vault Obsidian Glass",
    bonusCode = "BV-VIP300",
    source = "Website Glassmorphism",
  } = options;

  if (message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  const defaultText = `Hi Bet Vault VIP Desk! I am visiting your website (${source}). I want to generate my instant betting ID for ${exchange} with bonus code ${bonusCode}. Please issue my account credentials now.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(defaultText)}`;
}
