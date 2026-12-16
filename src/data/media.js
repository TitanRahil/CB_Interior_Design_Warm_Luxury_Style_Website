import heroLiving from '../assets/images/hero-living.webp';
import heroLivingMobile from '../assets/images/hero-living-mobile.webp';
import blueDiamond from '../assets/images/project-blue-diamond.webp';
import elegantPinecrest from '../assets/images/project-elegant-pinecrest.webp';
import sanSalvador from '../assets/images/project-san-salvador.webp';
import brickellKitchen from '../assets/images/project-brickell-kitchen.webp';
import atlantisBrickell from '../assets/images/project-atlantis-brickell.webp';
import raleighResidence from '../assets/images/project-raleigh-residence.webp';
import studioMaterials from '../assets/images/studio-atelier-materials.webp';

export const HERO_MEDIA = {
  src: heroLiving,
  mobileSrc: heroLivingMobile,
  alt: 'Sunlit Miami gallery living room with curved ivory boucle sofa, sculpted marble coffee table, forest velvet armchairs, and black steel arched garden window',
};

export const STUDIO_MEDIA = {
  src: studioMaterials,
  alt: 'Architectural floor plans beside honed travertine stone samples, linen and velvet textile swatches, and brushed brass hardware on an oak studio table',
};

export const PROJECT_MEDIA = {
  'blue-diamond-miami-beach': {
    src: blueDiamond,
    alt: 'Blue Diamond Miami Beach oceanfront condominium living room with linen seating, travertine coffee table, and ocean horizon view',
  },
  'elegant-pinecrest-residence': {
    src: elegantPinecrest,
    alt: 'Elegant Pinecrest Residence living area with custom walnut millwork, wine storage alcove, colorful abstract art, and jewel-toned accent seating',
  },
  'private-residence-san-salvador': {
    src: sanSalvador,
    alt: 'Private Residence San Salvador formal salon and dining room featuring an emerald green focal wall, dark timber furniture, silk rug, and ruby suede dining chairs',
  },
  '1865-brickell-place': {
    src: brickellKitchen,
    alt: '1865 Brickell Place remodeled high-rise kitchen opened toward a sunlit living space and Biscayne Bay water view',
  },
  'atlantis-on-brickell-avenue': {
    src: atlantisBrickell,
    alt: 'Atlantis on Brickell Avenue circular waterfront living room with curved ivory sofa and round marble cocktail table overlooking Biscayne Bay',
  },
  'raleigh-nc-residence': {
    src: raleighResidence,
    alt: 'Raleigh North Carolina Residence transitional living and dining room with linen-reupholstered sofa and nail-head trim dining chairs',
  },
};
