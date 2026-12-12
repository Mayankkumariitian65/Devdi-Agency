// Centralized DEVdi WhatsApp & Contact Configuration
export const contactConfig = {
  whatsappNumber: '918797787409',
  whatsappMessage:
    'Hello DEVdi! I visited your website and would like to discuss a project.',
};

export const getWhatsAppURL = (customMessage) => {
  const message = customMessage || contactConfig.whatsappMessage;
  return `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
};
