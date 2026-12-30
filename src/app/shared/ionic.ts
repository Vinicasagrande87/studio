import { initialize } from '@ionic/core/components';
import { addIcons } from 'ionicons';
import {
  addOutline,
  arrowDown,
  arrowForward,
  arrowUp,
  bagHandleOutline,
  callOutline,
  checkmarkCircle,
  flashOutline,
  heartOutline,
  homeOutline,
  imageOutline,
  leafOutline,
  locationOutline,
  logOutOutline,
  logoInstagram,
  logoWhatsapp,
  openOutline,
  personOutline,
  shieldCheckmarkOutline,
  sparklesOutline,
  starOutline,
  timeOutline,
  trashOutline,
} from 'ionicons/icons';

/** Usa o visual Material em todos os aparelhos. */
export const CONFIG_IONIC = { mode: 'md' as const };

/**
 * Define o visual e os ícones do Ionic. Precisa rodar ANTES de os componentes serem carregados:
 * o HTML já vem pronto do servidor e cada elemento <ion-*> começa a funcionar assim que é definido,
 * antes de o Angular iniciar. Sem isto o menu fica sem estilo e os ícones não aparecem.
 */
export function prepararIonic(): void {
  initialize(CONFIG_IONIC);
  addIcons({
    addOutline,
    arrowDown,
    arrowForward,
    arrowUp,
    bagHandleOutline,
    callOutline,
    checkmarkCircle,
    flashOutline,
    heartOutline,
    homeOutline,
    imageOutline,
    leafOutline,
    locationOutline,
    logOutOutline,
    logoInstagram,
    logoWhatsapp,
    openOutline,
    personOutline,
    shieldCheckmarkOutline,
    sparklesOutline,
    starOutline,
    timeOutline,
    trashOutline,
  });
}
