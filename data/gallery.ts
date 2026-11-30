export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  date?: string;
}

// No gallery images have been published yet.
// Add gallery items here as the chapter uploads them.
export const galleryItems: GalleryItem[] = [];
