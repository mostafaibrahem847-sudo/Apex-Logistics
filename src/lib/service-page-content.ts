export type HeroContent = {
  label: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaTarget: string;
  backgroundVideoSrc?: string;
};

export type IntroStatementContent = {
  statement: string;
};

export type ServiceCardIcon = 'freight' | 'warehouse' | 'supply' | 'delivery';

export type ServicesSectionContent = {
  sectionLabel: string;
  titleLines: Array<{
    text: string;
    accent: boolean;
  }>;
  subtitle: string;
  cards: Array<{
    number: string;
    title: string;
    description: string;
    icon: ServiceCardIcon;
  }>;
};

export type StatContent = {
  value: string;
  label: string;
};

export type ImageRevealContent = {
  imageSrc: string;
  imageAlt: string;
  stats: [StatContent, StatContent, StatContent];
};

export type HorizontalScrollCardContent = {
  id: string;
  route: string;
  type: string;
  duration: string;
  image: string;
  description: string;
};

export type HorizontalScrollContent = {
  sectionLabel: string;
  title: string;
  typeLabel: string;
  durationLabel: string;
  cards: HorizontalScrollCardContent[];
};

export type TextMaskRowContent = {
  text: string;
  y: number;
  fontSize: number;
  line: 'top' | 'bottom';
  textLength?: number;
  clipWidth?: number;
  clipHeight?: number;
};

export type TextMaskContent = {
  headingLabel: string;
  videoSrc?: string;
  transformOrigin?: string;
  rows: [TextMaskRowContent, TextMaskRowContent];
};

export type ProcessContent = {
  sectionLabel: string;
  title: string;
  titleAccent: string;
  steps: Array<{
    number: string;
    title: string;
    description: string;
  }>;
};

export type QuoteSegment = {
  text: string;
  accent: boolean;
};

export type AboutContent = {
  sectionLabel: string;
  quoteSegments: QuoteSegment[];
  titleLines: [string, string];
  paragraphs: [string, string];
  imageSrc: string;
  imageAlt: string;
  stats: [StatContent, StatContent, StatContent];
};

export type CTAContent = {
  sectionLabel: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  primaryButtonText: string;
  secondaryButtonText: string;
};
