import { createTranslator } from '@symfony/ux-translator';
import { loadTranslations } from '../var/translations/loader.js';

/*
 * This file is part of the Symfony UX Translator package.
 *
 * If folder "../var/translations" does not exist, or some translations are missing,
 * you must warmup your Symfony cache to refresh JavaScript translations.
 *
 * Only the translations of the page locale are downloaded. To download all your locales
 * at once, import them from "../var/translations/index.js" instead.
 *
 * If you use TypeScript, you can rename this file to "translator.ts" to take advantage of types checking.
 */

const { messages, localeFallbacks, defaultLocale } = await loadTranslations();

const translator = createTranslator({
    messages,
    localeFallbacks,
    defaultLocale,
});

export const { trans } = translator;
