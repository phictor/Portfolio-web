/* Starts every hook. Each one looks for its own part of the page and does nothing when it isn't there. */
import { root, motion } from './services/page.js';
import { useOldLinks } from './hooks/use-old-links.js';
import { useTheme } from './hooks/use-theme.js';
import { useGlow } from './hooks/use-glow.js';
import { useSpine } from './hooks/use-spine.js';
import { useWeb } from './hooks/use-web.js';
import { useScene } from './hooks/use-scene.js';
import { useFigures } from './hooks/use-figures.js';
import { useFilter } from './hooks/use-filter.js';
import { useMenu } from './hooks/use-menu.js';
import { useMail } from './hooks/use-mail.js';
import { useFinder } from './hooks/use-finder.js';
import { useArrive } from './hooks/use-arrive.js';
import { useLife } from './hooks/use-life.js';
import { useCopy } from './hooks/use-copy.js';

root.classList.toggle('cine', motion);
[useOldLinks, useTheme, useMenu, useMail, useCopy, useFilter, useFinder, useScene, useFigures, useGlow, useSpine, useWeb, useArrive, useLife].forEach(use => use());
