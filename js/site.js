/* Starts every hook. Each one looks for its own part of the page and does nothing when it isn't there. */
import { root, motion } from './services/page.js';
import { useOldLinks } from './hooks/use-old-links.js';
import { useScene } from './hooks/use-scene.js';
import { useFigures } from './hooks/use-figures.js';
import { useFilter } from './hooks/use-filter.js';
import { useSwipe } from './hooks/use-swipe.js';
import { useMenu } from './hooks/use-menu.js';
import { useMail } from './hooks/use-mail.js';
import { useFinder } from './hooks/use-finder.js';
import { useCopy } from './hooks/use-copy.js';

root.classList.toggle('cine', motion);
[useOldLinks, useMenu, useMail, useCopy, useFilter, useFinder, useScene, useFigures, useSwipe].forEach(use => use());
