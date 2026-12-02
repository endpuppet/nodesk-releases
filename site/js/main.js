import { config } from "../config.js?v=d7ededb8";
import { initThemes } from "./themes.js?v=d7ededb8";
import { initMenu } from "./menu.js?v=d7ededb8";
import { initMat } from "./mat.js?v=d7ededb8";
import { initGallery } from "./gallery.js?v=d7ededb8";
import { playIntro } from "./intro.js?v=d7ededb8";
import { initAnatomy } from "./anatomy.js?v=d7ededb8";
import { initTry } from "./calm.js?v=d7ededb8";
import { initRoadmap } from "./roadmap.js?v=d7ededb8";
import { initDownload } from "./download.js?v=d7ededb8";
import { initLatest } from "./latest.js?v=d7ededb8";
import { initSpy } from "./spy.js?v=d7ededb8";
import { initLocale } from "./locale.js?v=d7ededb8";

window.__nd = 1;
initLocale();
initThemes();
const mat = initMat();
const intro = playIntro(mat);
initMenu();
initGallery(intro.gallery);
initAnatomy();
initTry();
initSpy();

// The roadmap renders first; the download card reads the build line from the same data.
const data = await initRoadmap(document.getElementById("roadmap-root"));
initLatest(document.getElementById("latest-root"), data);
initDownload(config, data);
