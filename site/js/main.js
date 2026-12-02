import { config } from "../config.js?v=01e91fa5";
import { initThemes } from "./themes.js?v=01e91fa5";
import { initMenu } from "./menu.js?v=01e91fa5";
import { initMat } from "./mat.js?v=01e91fa5";
import { initGallery } from "./gallery.js?v=01e91fa5";
import { playIntro } from "./intro.js?v=01e91fa5";
import { initAnatomy } from "./anatomy.js?v=01e91fa5";
import { initTry } from "./calm.js?v=01e91fa5";
import { initRoadmap } from "./roadmap.js?v=01e91fa5";
import { initDownload } from "./download.js?v=01e91fa5";
import { initLatest } from "./latest.js?v=01e91fa5";
import { initSpy } from "./spy.js?v=01e91fa5";
import { initLocale } from "./locale.js?v=01e91fa5";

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
