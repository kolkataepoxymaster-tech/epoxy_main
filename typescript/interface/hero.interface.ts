export type HeroSlideType = 'image' | 'video' | 'youtube';

export interface HeroSlide {
  id: string;
  type?: HeroSlideType;
  src: string;
  mobileSrc?: string;
  alt?: string;
}
