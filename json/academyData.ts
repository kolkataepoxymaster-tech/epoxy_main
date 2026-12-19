import {
  BranchItem,
} from '@/typescript/interface/branch.interface';
import {
  CourseBenefitCard,
  CourseDetails,
  FaqItem,
  StatItem,
  WhyCourseItem,
} from '@/typescript/interface/course.interface';
import { HeroSlide } from '@/typescript/interface/hero.interface';
import { ProjectItem } from '@/typescript/interface/project.interface';
import { ReadinessOption, ServiceOption, SocialLinkItem } from '@/typescript/types/common.types';
import assets from './assets';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'main-banner',
    type: 'image',
    src: assets.mainBanner,
    mobileSrc: assets.heroMobile,
    alt: 'Epoxy Master Academy',
  },
  {
    id: 'assam-banner',
    type: 'image',
    src: assets.heroDesktop,
    mobileSrc: assets.heroMobile,
    alt: 'Epoxy Masterclass Assam',
  },
  {
    id: 'banner-video-1',
    type: 'video',
    src: assets.heroVideo1,
    alt: 'Epoxy Master Academy Banner Video',
  },
  {
    id: 'banner-youtube-1',
    type: 'youtube',
    src: 'https://www.youtube.com/watch?v=0G2zo8o17rs&t=329s',
    alt: 'Epoxy Master Academy Featured Video',
  },
];

export const BRANCHES_FALLBACK: BranchItem[] = [
  {
    id: 3,
    name: 'Kolkata',
    websiteUrl: 'https://epoxymasteracademy.com',
  },
  {
    id: 1,
    name: 'Assam',
    websiteUrl: 'https://epoxyacademymaster-assam.vercel.app/',
  },
];

export const MARQUEE_STRIP: string[] = [
  '1000+ Satisfied Students',
  '99% Students Success',
  'Lifetime Support',
  '100% Money-Back Guarantee',
  'Hands-On Training',
  'Business Guidance',
];

export const LANDING_STATS: StatItem[] = [
  {
    value: '250+',
    label: 'TOTAL VIDEOS',
    description: 'In-depth, step-by-step instructions on various epoxy floors.',
    starDescription: '',
  },
  {
    value: '3000+',
    label: 'SQ. FT. COATED',
    description: 'Get hands-on experience with real-world coating projects.',
    starDescription: '',
  },
  {
    value: '15+',
    label: 'SYSTEMS COVERED',
    description: 'Gain understanding of different coating systems.',
    starDescription: '',
  },
  {
    value: 'comments',
    label: 'ACTIVE COMMUNITY',
    description: 'Get access to community support and discussions.',
    starDescription: '',
  },
  {
    value: '3,547+',
    label: 'PEOPLE TRAINED',
    description: 'Learn alongside thousands of successful students.',
    starDescription: '*Includes paid and complimentary students.',
  },
  {
    value: '2026',
    label: 'UPDATES',
    description: 'Regular updates with the latest coating techniques.',
    starDescription: '',
  },
  {
    value: '₹3,578',
    label: 'AVG. EARNED PER JOB',
    description: 'Unlock financial success through training.',
    starDescription: '',
  },
  {
    value: 'Up to 40%',
    label: 'DISCOUNT',
    description: 'Exclusive discounts on Epoxy products.',
    starDescription: '',
  },
];

export const FEATURED_COURSE_FALLBACK: CourseDetails = {
  slug: '5-days-epoxy-masterclass',
  name: '5 Days Epoxy Masterclass',
  kicker: 'Most Popular',
  subtitle: 'Professional Epoxy Application Training with Theory & Hands-on Practical.',
  rating: '4.9',
  duration: '5 Days',
  mrp: 17999,
  price: 10999,
  preview: null,
  highlights: [
    'For Beginners & Applicators',
    'This course is specially designed for beginners, applicators, contractors, and individuals looking to start their career in epoxy flooring.',
    '4 Days Hands-On Training + 1 Days Hands-On Practice.',
    'Limited Seat Available',
  ],
  included: [
    'Tools Knowledge',
    'Basic Surface Preparation',
    'Single Colour Epoxy Floor',
    'Metallic Floor Application',
    '3D Digital Floor Application',
    'Pearl Floor Application',
    'Glitter Floor Application',
    'Table / Counter Top',
    'Practical Demonstration',
    'Mobile Application Support',
    'Daily Theory Session',
    'Daily Practical Session',
    '1 Day Dedicated Practical Training',
    'Certificate of Completion',
  ],
  excluded: [],
};

export const LANDING_BENEFITS: string[] = [
  'All materials and kits provided',
  'Hands-on experience with expert guidance',
  'Lifetime support for doubt clarification',
  'Job opportunities after training',
  'Certificate upon completion',
  'Business setup guidance',
  'Learning platform support',
  'Business partner scope',
];

export const WHY_TAKE_COURSE: WhyCourseItem[] = [
  {
    iconClass: 'fas fa-graduation-cap',
    title: 'Expert Training',
    description:
      "Learn from India's most experienced epoxy professionals with years of industry expertise",
  },
  {
    iconClass: 'fas fa-hands-helping',
    title: 'Hands-On Practice',
    description: 'Get real-world experience with live projects and practical training sessions',
  },
  {
    iconClass: 'fas fa-infinity',
    title: 'Lifetime Support',
    description: 'Ongoing guidance and doubt clarification even after course completion',
  },
  {
    iconClass: 'fas fa-certificate',
    title: 'Industry Certificate',
    description: 'Receive recognized certification to boost your professional credibility',
  },
  {
    iconClass: 'fas fa-briefcase',
    title: 'Business Setup Help',
    description: 'Get guidance on starting your own epoxy business and finding clients',
  },
  {
    iconClass: 'fas fa-rupee-sign',
    title: 'Affordable Pricing',
    description: 'Quality training at competitive prices with all materials included',
  },
];

export const COURSE_PAGE_BENEFITS: CourseBenefitCard[] = [
  {
    iconKey: 'tools',
    title: 'Practical Skills',
    description: 'Gain real-world epoxy expertise through focused, hands-on training.',
  },
  {
    iconKey: 'layers',
    title: 'Quality Materials',
    description: 'Learn tools, product selection, and proper material handling.',
  },
  {
    iconKey: 'briefcase',
    title: 'Business Growth',
    description: 'Build confidence for estimates, clients, and new opportunities.',
  },
  {
    iconKey: 'shield',
    title: 'Safe Practices',
    description: 'Follow industry-standard preparation and safety protocols.',
  },
];

export const OUR_SPECIALITIES: string[] = [
  'Knowledgeable team of professionals',
  'Complete client satisfaction',
  'Affordable pricing with quality products',
  'Customized solutions for every project',
  'Pan-India services available',
  'Low price guarantee',
  'Transparent, ethical business policies',
  'Wide connectivity and happy clients',
];

export const LANDING_FAQS: FaqItem[] = [
  {
    question: 'How is this different from in-person training?',
    answer:
      'Structured online modules, updated techniques, and lifetime access to training resources.',
  },
  {
    question: 'Is there still demand for installers?',
    answer:
      'Yes. Demand keeps growing with wider adoption of modern flooring and coatings.',
  },
  {
    question: 'Is it suitable for beginners?',
    answer:
      'Absolutely. The course starts with fundamentals and moves to advanced techniques.',
  },
];

export const SERVICE_OPTIONS: ServiceOption[] = [
  'Training',
  'Dealership / Franchise',
  'Service'
];

export const READINESS_OPTIONS: ReadinessOption[] = [
  'Just looking',
  'Interested',
  'Very interested',
  'Ready now',
];

export const WORKSHOP_GALLERY_IMAGES: string[] = [
  '/images/workshop1.jpeg',
  '/images/workshop2.jpeg',
  '/images/workshop3.jpeg',
];

export const STUDENT_SUCCESS_VIDEOS: string[] = [
  'https://www.facebook.com/reel/1399872178952598',
  'https://www.facebook.com/reel/4496568173949188',
  'https://www.facebook.com/reel/2039936840730762',
];

export const MASTER_TRAINER_VIDEOS: string[] = [
  'https://youtu.be/0G2zo8o17rs?si=QpGyFClW-wIdcV7w',
  'https://youtu.be/ezRFIZ4bKGA?si=kGLtL7wT8Kb3_JDF',
  'https://youtu.be/jqEUH2EzRyQ?si=xfWzw8AXLhV4uw0c',
  'https://www.youtube.com/watch?v=lAU89cTB3N0'
];

export const FOOTER_LINKS: Array<{ label: string; href: string }> = [
  { label: 'Students Login', href: 'https://epoxymasteracademy.com/student/login' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Terms of Use', href: 'https://epoxymasteracademy.com/form/terms' },
  { label: 'Disclaimer', href: 'https://epoxymasteracademy.com/form/terms' },
  { label: 'Privacy Policy', href: 'https://epoxymasteracademy.com/privacy-policy' },
  { label: 'Cookie Policy', href: 'https://epoxymasteracademy.com/form/terms' },
  { label: 'Refund Policy', href: 'https://epoxymasteracademy.com/form/terms' },
  { label: 'Coverage', href: 'https://epoxymasteracademy.com/coverage' },
  { label: 'Careers', href: 'https://epoxymasteracademy.com/career' },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    name: 'Facebook',
    iconClass: 'fab fa-facebook-f',
    className: 'social-facebook',
    url: 'https://www.facebook.com/share/1A6VBdAufn/',
  },
  {
    name: 'Instagram',
    iconClass: 'fab fa-instagram',
    className: 'social-instagram',
    url: 'https://www.instagram.com/epoxy_master_pvt_ltd?knvt=NDhramtxZzk2YThu',
  },
  {
    name: 'YouTube',
    iconClass: 'fab fa-youtube',
    className: 'social-youtube',
    url: 'https://youtube.com/@epoxymasterkolkata6079?si=d2ZI1-VD3S91Rugy',
  },
  {
    name: 'Pinterest',
    iconClass: 'fab fa-pinterest-p',
    className: 'social-pinterest',
    url: 'https://pin.it/qKlPtPAcC',
  },
  {
    name: 'WhatsApp',
    iconClass: 'fab fa-whatsapp',
    className: 'social-whatsapp',
    url: 'https://wa.me/919083189505',
  },
];

export const OUR_PROJECTS: ProjectItem[] = [
  {
    slug: 'modern-villa-epoxy-transformation',
    title: 'Epoxy Flooring',
    category: 'Residential Flooring',
    location: 'Guwahati, Assam',
    area: '2,400 sq. ft.',
    systemUsed: 'Metallic & UV-Resistant Topcoat',
    duration: '5 Days',
    summary:
      'Complete indoor-outdoor residential surface preparation and seamless high-gloss epoxy coating engineered for long-term durability and weather resistance.',
    highlights: [
      'Diamond-ground concrete surface preparation',
      'Multi-layer primer and moisture barrier',
      'Seamless mirror-finish metallic topcoat',
      'UV-stable anti-yellowing exterior protection',
    ],
    coverImage: assets.projectImg1,
    images: [
      assets.projectDetailsImg1,
      assets.projectDetailsImg2,
      assets.projectDetailsImg3,
      assets.projectDetailsImg4,
      assets.projectDetailsImg5,
      assets.projectDetailsImg6,
      assets.projectDetailsImg7,
      assets.projectDetailsImg8,
      assets.projectDetailsImg9,
      assets.projectDetailsImg10,
      assets.projectDetailsImg11,
      assets.projectDetailsImg12,
      assets.projectDetailsImg13,
      assets.projectDetailsImg14,
      assets.projectDetailsImg15,
      assets.projectDetailsImg16,
      assets.projectDetailsImg17,
      assets.projectDetailsImg18,
    ],
  },
  {
    slug: 'epoxy-table-top-flooring',
    title: 'Epoxy Table Top',
    category: 'Commercial Space',
    location: 'Silchar, Assam',
    area: '3,150 sq. ft.',
    systemUsed: '3D Pearl & Self-Leveling Epoxy',
    duration: '6 Days',
    summary:
      'Heavy-duty self-leveling pearl epoxy flooring designed for high foot-traffic retail spaces with effortless daily maintenance and rich depth.',
    highlights: [
      'Zero-joint hygienic flooring layout',
      'High abrasion and scratch resistance',
      'Custom pearl pigment dispersion',
      'Fast-cure commercial protective sealer',
    ],
    coverImage: assets.projectImg2,
    images: [
      assets.projectDetailsImg1,
      assets.projectDetailsImg2,
      assets.projectDetailsImg3,
      assets.projectDetailsImg4,
      assets.projectDetailsImg5,
      assets.projectDetailsImg6,
      assets.projectDetailsImg7,
      assets.projectDetailsImg8,
      assets.projectDetailsImg9,
      assets.projectDetailsImg10,
      assets.projectDetailsImg11,
      assets.projectDetailsImg12,
      assets.projectDetailsImg13,
      assets.projectDetailsImg14,
      assets.projectDetailsImg15,
      assets.projectDetailsImg16,
      assets.projectDetailsImg17,
      assets.projectDetailsImg18,
    ],
  },
  {
    slug: 'granules-flooring',
    title: 'Granules Flooring',
    category: 'Exterior & Texture',
    location: 'Jorhat, Assam',
    area: '2,450 sq. ft.',
    systemUsed: 'Stone Texture & Waterproof Seal',
    duration: '8 Days',
    summary:
      'Architectural stone-texture wall finish paired with waterproof terrace coating to protect exterior walls and balconies against monsoon humidity.',
    highlights: [
      'Crack-bridging elastomeric base coat',
      'Granite-inspired textured mineral finish',
      'All-weather waterproof terrace membrane',
      'Low-maintenance dust-repellent top seal',
    ],
    coverImage: assets.projectImg3,
    images: [
      assets.projectDetailsImg1,
      assets.projectDetailsImg2,
      assets.projectDetailsImg3,
      assets.projectDetailsImg4,
      assets.projectDetailsImg5,
      assets.projectDetailsImg6,
      assets.projectDetailsImg7,
      assets.projectDetailsImg8,
      assets.projectDetailsImg9,
      assets.projectDetailsImg10,
      assets.projectDetailsImg11,
      assets.projectDetailsImg12,
      assets.projectDetailsImg13,
      assets.projectDetailsImg14,
      assets.projectDetailsImg15,
      assets.projectDetailsImg16,
      assets.projectDetailsImg17,
      assets.projectDetailsImg18,
    ],
  },
  {
    slug: 'flakes-floor-coating',
    title: 'Flakes Flooring',
    category: 'Exterior & Texture',
    location: 'Jorhat, Assam',
    area: '1,650 sq. ft.',
    systemUsed: 'Stone Texture & Waterproof Seal',
    duration: '6 Days',
    summary:
      'Architectural stone-texture wall finish paired with waterproof terrace coating to protect exterior walls and balconies against monsoon humidity.',
    highlights: [
      'Crack-bridging elastomeric base coat',
      'Granite-inspired textured mineral finish',
      'All-weather waterproof terrace membrane',
      'Low-maintenance dust-repellent top seal',
    ],
    coverImage: assets.projectImg4,
    images: [
      assets.projectDetailsImg1,
      assets.projectDetailsImg2,
      assets.projectDetailsImg3,
      assets.projectDetailsImg4,
      assets.projectDetailsImg5,
      assets.projectDetailsImg6,
      assets.projectDetailsImg7,
      assets.projectDetailsImg8,
      assets.projectDetailsImg9,
      assets.projectDetailsImg10,
      assets.projectDetailsImg11,
      assets.projectDetailsImg12,
      assets.projectDetailsImg13,
      assets.projectDetailsImg14,
      assets.projectDetailsImg15,
      assets.projectDetailsImg16,
      assets.projectDetailsImg17,
      assets.projectDetailsImg18,
    ],
  },
  {
    slug: 'designer-items-flooring',
    title: 'Decorative Items',
    category: 'Exterior & Texture',
    location: 'Jorhat, Assam',
    area: '1,550 sq. ft.',
    systemUsed: 'Stone Texture & Waterproof Seal',
    duration: '3 Days',
    summary:
      'Architectural stone-texture wall finish paired with waterproof terrace coating to protect exterior walls and balconies against monsoon humidity.',
    highlights: [
      'Crack-bridging elastomeric base coat',
      'Granite-inspired textured mineral finish',
      'All-weather waterproof terrace membrane',
      'Low-maintenance dust-repellent top seal',
    ],
    coverImage: assets.projectImg5,
    images: [
      assets.projectDetailsImg1,
      assets.projectDetailsImg2,
      assets.projectDetailsImg3,
      assets.projectDetailsImg4,
      assets.projectDetailsImg5,
      assets.projectDetailsImg6,
      assets.projectDetailsImg7,
      assets.projectDetailsImg8,
      assets.projectDetailsImg9,
      assets.projectDetailsImg10,
      assets.projectDetailsImg11,
      assets.projectDetailsImg12,
      assets.projectDetailsImg13,
      assets.projectDetailsImg14,
      assets.projectDetailsImg15,
      assets.projectDetailsImg16,
      assets.projectDetailsImg17,
      assets.projectDetailsImg18,
    ],
  },
  {
    slug: 'decorative-items-and-terrace-coating',
    title: '3D Decorative Items & Terrace Coating',
    category: 'Exterior & Texture',
    location: 'Jorhat, Assam',
    area: '2,850 sq. ft.',
    systemUsed: 'Stone Texture & Waterproof Seal',
    duration: '10 Days',
    summary:
      'Architectural stone-texture wall finish paired with waterproof terrace coating to protect exterior walls and balconies against monsoon humidity.',
    highlights: [
      'Crack-bridging elastomeric base coat',
      'Granite-inspired textured mineral finish',
      'All-weather waterproof terrace membrane',
      'Low-maintenance dust-repellent top seal',
    ],
    coverImage: assets.projectImg6,
    images: [
      assets.projectDetailsImg1,
      assets.projectDetailsImg2,
      assets.projectDetailsImg3,
      assets.projectDetailsImg4,
      assets.projectDetailsImg5,
      assets.projectDetailsImg6,
      assets.projectDetailsImg7,
      assets.projectDetailsImg8,
      assets.projectDetailsImg9,
      assets.projectDetailsImg10,
      assets.projectDetailsImg11,
      assets.projectDetailsImg12,
      assets.projectDetailsImg13,
      assets.projectDetailsImg14,
      assets.projectDetailsImg15,
      assets.projectDetailsImg16,
      assets.projectDetailsImg17,
      assets.projectDetailsImg18,
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return OUR_PROJECTS.find((project) => project.slug === slug);
}
