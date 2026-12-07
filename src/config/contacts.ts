// Global contact configuration, one source for the whole site
export const CONTACT_EMAIL = 'info@afrigentic.africa';

/** E.164, for tel: and WhatsApp links. */
export const CONTACT_PHONE = '+254741470643';

/** Human-readable grouping, for anything shown on screen. */
export const CONTACT_PHONE_DISPLAY = '+254 741 470 643';

export const WHATSAPP_URL = `https://wa.me/${CONTACT_PHONE.replace('+', '')}`;
export const MAILTO = `mailto:${CONTACT_EMAIL}`;

/** AgentX sign-up and dashboard. */
export const AGENTX_APP_URL = 'https://agentx.afrigentic.africa/';

/** WhatsApp chat with a ready message, for the hero's "Get your custom agent". */
export const CUSTOM_AGENT_URL = `${WHATSAPP_URL}?text=${encodeURIComponent("Hi Afrigentic, I'd like a custom agent for my business.")}`;
