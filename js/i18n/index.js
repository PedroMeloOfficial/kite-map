/* Site languages. To add one, copy en.js, translate it and register it here. */

import { settings } from '../state.js';
import en from './en.js';
import pt from './pt.js';

export const LANGUAGES = { en, pt };

/* Texts of the current language. */
export const t = () => LANGUAGES[settings.language] ?? en;

/* Texts of a spot in the current language. */
export const spotText = (spot) => spot.text[settings.language] ?? spot.text.en;
