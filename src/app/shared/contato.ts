export const WHATSAPP_NUMERO = '5551989205206';
export const WHATSAPP_EXIBICAO = '(51) 98920-5206';
export const INSTAGRAM_USUARIO = '@studio.raupp';
export const INSTAGRAM_URL = 'https://www.instagram.com/studio.raupp/';

const MENSAGEM_PADRAO = 'Olá, Dai! Vim pelo site e gostaria de agendar uma avaliação.';

/** Link do WhatsApp já com a mensagem preenchida. */
export function linkWhatsapp(mensagem: string = MENSAGEM_PADRAO): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}
