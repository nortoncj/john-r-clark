import type { ImageMetadata } from 'astro';
import floral from '../assets/images/blue-floral-wallpaper-installation.jpg';
import bed_old from "../assets/images/old/bed-red.jpg";
import bed_new from "../assets/images/new/bed-white.jpg";
import mirror_old from "../assets/images/old/mirror-red.jpg";
import mirror_new from "../assets/images/new/mirror-white.jpg";
import tile_old from "../assets/images/old/gritty-tile.webp";
import tile_new from "../assets/images/new/new-tile.jpeg";

/**
 * Before / After pairs shown on the Gallery page.
 * To add one: drop both photos in src/assets/images/transformations/,
 * import them below, and add an entry. Remove the whole section by emptying the array.
 */
export interface Transformation {
  title: string;
  caption: string;
  alt: string;
  before: ImageMetadata;
  after: ImageMetadata;
  fakeBeforeLook?: boolean;
}

export const transformations: Transformation[] = [
  {
    // DEMO ENTRY: uses the same photo twice with a washed-out filter so you can see the slider work.
    // Replace `before` with a real "before" photo and delete `fakeBeforeLook`.
    title: 'Bathroom wallpaper',
    caption: 'Drag the slider to see the room before and after.',
    alt: 'Bathroom with blue floral wallpaper',
    before: bed_old,
    after: bed_new,
    // fakeBeforeLook: true,
  },
  {
    title: 'Living room update',
    caption: 'See the transformation of this living room.',
    alt: 'Living room before and after',
    before: mirror_old,
    after: mirror_new,
    // fakeBeforeLook: true,
  },
  {
    title: 'Bathroom Tile update',
    caption: 'See the transformation of this bathroom floor.',
    alt: 'Bathroom before and after',
    before: tile_old,
    after: tile_new,
    // fakeBeforeLook: true,
  }
];
