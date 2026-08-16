import Perfume from "@/assets/Perfume.jpg";
import Webcam from "@/assets/Webcam.jpg";
import CoffeeMachine from "@/assets/coffee-machine.jpg";
import FoodTech from "@/assets/food-Tech.jpg";
import FarmHouse from "@/assets/farm-house.jpg";
import GameAsset from "@/assets/game-asset.jpg";
import Elevator from "@/assets/elevator.jpg";
import CanAndClaw from "@/assets/can and claw.jpg";
import TowerFan from "@/assets/tower fan.jpg";

// All project videos use the shared YouTube playlist instead of local mp4s
// Local video files were removed to reduce repository size.


// YouTube playlist for projects without local MP4s
export const YOUTUBE_PLAYLIST = "https://www.youtube.com/playlist?list=PLZ09Ul-rLNps";

// Map project slugs (from Supabase) to local image assets
const IMAGE_MAP: Record<string, string> = {
  // Projects (slugs expected in the CMS)
  orbital: Perfume,
  "paper-city": Webcam,
  signal: CoffeeMachine,
  "how-it-works": FoodTech,
  monsoon: FarmHouse,
  "kinetic-atlas": GameAsset,
  "the-quiet-hour": Elevator,
  lumen: CanAndClaw,
  "first-mile": TowerFan,
};

export function imageFor(slug: string) {
  return IMAGE_MAP[slug] ?? Perfume; // fallback to Perfume if missing
}

// Map project slugs to video sources. Local videos for first 6; YouTube playlist for last 3.
export type VideoSource =
  | { type: "local"; src: string }
  | { type: "youtube"; playlistUrl: string };

const VIDEO_MAP: Record<string, VideoSource> = {
  orbital: { type: "youtube", playlistUrl: YOUTUBE_PLAYLIST },
  "paper-city": { type: "youtube", playlistUrl: YOUTUBE_PLAYLIST },
  signal: { type: "youtube", playlistUrl: YOUTUBE_PLAYLIST },
  "how-it-works": { type: "youtube", playlistUrl: YOUTUBE_PLAYLIST },
  monsoon: { type: "youtube", playlistUrl: YOUTUBE_PLAYLIST },
  "kinetic-atlas": { type: "youtube", playlistUrl: YOUTUBE_PLAYLIST },
  "the-quiet-hour": { type: "youtube", playlistUrl: YOUTUBE_PLAYLIST },
  lumen: { type: "youtube", playlistUrl: YOUTUBE_PLAYLIST },
  "first-mile": { type: "youtube", playlistUrl: YOUTUBE_PLAYLIST },
};

export function videoFor(slug: string): VideoSource {
  return VIDEO_MAP[slug] ?? { type: "youtube", playlistUrl: YOUTUBE_PLAYLIST };
}

// Map service slugs to local example images to avoid using shared placeholders
const SERVICE_IMAGE_MAP: Record<string, string> = {
  "3d-animation": Perfume,
  "2d-animation": Webcam,
  "motion-graphics": GameAsset,
  "explainer-videos": FoodTech,
  "vfx-compositing": FarmHouse,
  "brand-identity-motion": CanAndClaw,
};

export function serviceImageFor(slug: string) {
  return SERVICE_IMAGE_MAP[slug] ?? Perfume;
}

// Keep a hero image export for existing pages; avoid using the old hero-reel.jpg placeholder.
export const heroReel = Perfume;

