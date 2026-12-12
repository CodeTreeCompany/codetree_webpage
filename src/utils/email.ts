// src/utils/email.ts
// Sends the site's forms through EmailJS. The library is only downloaded when a
// visitor actually submits a form. The public key is meant to be visible in the browser.
const SERVICE_ID = 'service_irvthxe';
const PUBLIC_KEY = 'hY2LpwoPAxGjcXKrS';

export const EMAIL_TEMPLATES = {
  contact: 'template_b5g8jnk',
  newsletter: 'template_n85innp',
} as const;

export const sendEmail = async (
  template: keyof typeof EMAIL_TEMPLATES,
  params: Record<string, unknown>
): Promise<void> => {
  const { send } = await import('@emailjs/browser');
  await send(SERVICE_ID, EMAIL_TEMPLATES[template], params, { publicKey: PUBLIC_KEY });
};
