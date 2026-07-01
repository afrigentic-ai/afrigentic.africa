const DEFAULT_TEXT =
  "Your team is spending hours on tasks that should take minutes. Afrigentic builds the automations that fix that — integrated into M-Pesa, WhatsApp, and the tools you already use.";

export function useAIText() {
  return { text: DEFAULT_TEXT, loading: false };
}
