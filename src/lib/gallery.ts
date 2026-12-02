import fs from "fs";
import path from "path";
import { getLocale } from "next-intl/server";
import type { GalleryImage } from "@/types";

const GALLERY_DIR = path.join(process.cwd(), "public", "img", "gallery");
const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

const IMAGE_DESCRIPTIONS: Record<string, [string, string]> = {
  "1.jpg": [
    "Vstup do Žižkovského tunelu s kamenným portálem a nápisem Neboj",
    "Entrance to the Žižkov Tunnel with a stone arch and the inscription Neboj"
  ],
  "10.jpg": [
    "Chodci před vstupem do Žižkovského tunelu se zrcadlovými stěnami",
    "Pedestrians outside the Žižkov Tunnel entrance with mirrored walls"
  ],
  "2.jpg": [
    "Osvětlená klenba a obložená stěna Žižkovského tunelu",
    "Illuminated vault and tiled wall of the Žižkov Tunnel"
  ],
  "3.jpg": [
    "Detail obkladů a světel v Žižkovském tunelu",
    "Close-up of tiles and lights inside the Žižkov Tunnel"
  ],
  "35.jpg": [
    "Chodci pod osvětlenou klenbou Žižkovského tunelu",
    "Pedestrians beneath the illuminated vault of the Žižkov Tunnel"
  ],
  "4.jpg": [
    "Pohled od dlažby Žižkovského tunelu směrem ke světlému východu",
    "Low view over the cobblestones of the Žižkov Tunnel towards the bright exit"
  ],
  "5.jpg": [
    "Chodci a cyklista v Žižkovském tunelu při pohledu podél stěny",
    "Pedestrians and a cyclist in the Žižkov Tunnel viewed along the wall"
  ],
  "6.jpg": [
    "Dlouhá chodba Žižkovského tunelu s řadou stropních světel",
    "Long passage of the Žižkov Tunnel with a row of ceiling lights"
  ],
  "65.jpg": [
    "Odrazy světel na zakřivené obložené stěně Žižkovského tunelu",
    "Light reflected on the curved tiled wall of the Žižkov Tunnel"
  ],
  "7.jpg": [
    "Běžci v osvětleném Žižkovském tunelu",
    "Runners in the illuminated Žižkov Tunnel"
  ],
  "8.jpg": [
    "Pohled z Žižkovského tunelu na denním světlem osvětlený východ",
    "View from inside the Žižkov Tunnel towards its sunlit exit"
  ],
  "9.jpg": [
    "Odrazy chodců ve zrcadlové stěně u vstupu do Žižkovského tunelu",
    "Reflections of pedestrians in the mirrored wall at the Žižkov Tunnel entrance"
  ]
};

/**
 * Server-only. Reads all images from public/img/gallery/ and returns
 * a sorted GalleryImage array. Alt text describes each photograph in the current language.
 *
 * Drop any image into public/img/gallery/ and it will appear automatically
 * on next build or dev hot-reload — no code changes needed.
 */
export async function getGalleryImages(): Promise<GalleryImage[]> {
  const locale = await getLocale();
  if (!fs.existsSync(GALLERY_DIR)) return [];

  return fs
    .readdirSync(GALLERY_DIR)
    .filter((f) => IMAGE_EXTENSIONS.has(path.extname(f).toLowerCase()))
    .sort()
    .map((filename) => ({
      src: `/img/gallery/${filename}`,
      alt: IMAGE_DESCRIPTIONS[filename]?.[locale === "en" ? 1 : 0]
        ?? (locale === "en" ? "Žižkov Tunnel in Prague" : "Žižkovský tunel v Praze"),
    }));
}
