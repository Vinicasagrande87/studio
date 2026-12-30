import { prepararIonic } from './app/shared/ionic';

prepararIonic();

// Import dinâmico de propósito: os componentes do Ionic só carregam depois da preparação acima
import('./bootstrap').then(({ iniciar }) => iniciar()).catch((err) => console.error(err));
