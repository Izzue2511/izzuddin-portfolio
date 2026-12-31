/** Seals a note the way SoloSimple seals a trip: the restore code makes the key, so whoever stores the bytes can't read them. */

/** The letters and digits of the app's restore codes, without the ones that look alike. */
const SIGNS = '23456789ABCDEFGHJKMNPQRSTVWXYZ';

const encode = (text: string) => new TextEncoder().encode(text);

/** Twenty signs in groups of five. */
export const makeCode = () => {
  let code = '';
  while (code.length < 20) {
    // Bytes past the last full round would make some signs likelier than others.
    const [byte] = crypto.getRandomValues(new Uint8Array(1));
    if (byte < 240) code += SIGNS[byte % SIGNS.length];
  }
  return code.match(/.{5}/g)!.join('-');
};

export const makeKey = async (code: string) => {
  const secret = await crypto.subtle.importKey('raw', encode(code.replaceAll('-', '')), 'HKDF', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'HKDF', hash: 'SHA-256', salt: encode('izzuddin-portfolio'), info: encode('note') },
    secret,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt'],
  );
};

/** The nonce, the sealed text and the tag that shows if anyone changed it, as pairs of hex digits. */
export const seal = async (text: string, key: CryptoKey, nonce = crypto.getRandomValues(new Uint8Array(12))) => {
  const sealed = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, encode(text));
  return [...nonce, ...new Uint8Array(sealed)].map((byte) => byte.toString(16).padStart(2, '0')).join(' ');
};
