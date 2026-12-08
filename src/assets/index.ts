import heroCover1 from './images/hero_vellure_cover_1.jpg';
import heroCover2 from './images/hero_vellure_cover_2.jpg';
import heroCover3 from './images/hero_vellure_cover_3.jpg';
import brandLogo from './images/vellure_brand_logo_1790543670978.jpg';
import productNasim from './images/product_vellure_nasim.jpg';
import productAswad from './images/product_vellure_aswad.jpg';
import productAnbar from './images/product_vellure_anbar.jpg';
import productFajar from './images/product_vellure_fajar.jpg';
import productGulEZafran from './images/product_vellure_gul_e_zafran.jpg';
import productShahiOud from './images/product_vellure_shahi_oud.jpg';
import productGolapENoor from './images/product_vellure_golap_e_noor.jpg';
import productBaghENoor from './images/product_vellure_bagh_e_noor.jpg';
import productGulnaar from './images/product_vellure_gulnaar.jpg';
import productJannat from './images/product_vellure_jannat.jpg';
import productMiskAlSafa from './images/product_vellure_misk_al_safa.jpg';
import productNoorEChandan from './images/product_vellure_noor_e_chandan.jpg';
import productWardAlMalaki from './images/product_vellure_ward_al_malaki.jpg';
import productSandalSultan from './images/product_vellure_sandal_sultan.jpg';

export const ASSET_IMAGES = {
  logo: brandLogo,
  hero: heroCover1,
  hero1: heroCover1,
  hero2: heroCover2,
  hero3: heroCover3,
  nasim: productNasim,
  aswad: productAswad,
  anbar: productAnbar,
  fajar: productFajar,
  gulEZafran: productGulEZafran,
  shahiOud: productShahiOud,
  golapENoor: productGolapENoor,
  baghENoor: productBaghENoor,
  gulnaar: productGulnaar,
  jannat: productJannat,
  miskAlSafa: productMiskAlSafa,
  noorEChandan: productNoorEChandan,
  wardAlMalaki: productWardAlMalaki,
  sandalSultan: productSandalSultan,
  signatureTrio: productShahiOud,
  gentlemansEdit: productNasim,
  elegantAura: productBaghENoor,
  discoveryBox: productShahiOud,
};

export { resolveImage, resolveImages } from '../utils/resolveImage';
export default ASSET_IMAGES;
