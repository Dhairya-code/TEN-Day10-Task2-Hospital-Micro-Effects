/**
 * Validates and formats toast notification messages safely.
 * @param {unknown} message
 * @param {{ maxMessageLength?: number }} [options]
 * @returns {{ valid: boolean, text: string, error?: string }}
 */
export function prepareToastMessage(message, options = {}) {
  try {
    const maxLen = typeof options.maxMessageLength === 'number' && options.maxMessageLength > 0
      ? options.maxMessageLength
      : 120;

    if (typeof message !== 'string') {
      return { valid: false, text: '', error: 'Toast message must be a string.' };
    }
    const trimmed = message.trim();
    if (!trimmed) {
      return { valid: false, text: '', error: 'Toast message cannot be empty.' };
    }
    if (trimmed.length > maxLen) {
      return { valid: false, text: '', error: `Toast message exceeds ${maxLen} characters.` };
    }
    return { valid: true, text: trimmed };
  } catch (err) {
    console.error('[PrepareToastError]', err);
    return { valid: false, text: '', error: 'Unexpected toast error.' };
  }
}
