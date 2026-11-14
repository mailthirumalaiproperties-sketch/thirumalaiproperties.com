// Text and photos for the main pages. Built-in content lives in defaults.json;
// anything the client saves in the admin ("Edit website") arrives through the
// CMS build data (site.content) and replaces it field by field. Empty fields
// keep the built-in text, and empty photos keep the built-in image.
//
// defaults.json is mirrored in the admin repo (admin/src/lib/website-defaults.json).
// When you change the built-in text here, copy the file there too.
import { useSite } from '../blog/data';
import DEFAULTS from './defaults.json';

import heroImg from '../assets/herobg22.png';
import serviceBuyingImg from '../assets/service_buying.png';
import bondImg from '../assets/bond.png';
import serviceNriImg from '../assets/service_nri.png';
import tesImg from '../assets/tes.png';
import serviceDocumentsImg from '../assets/service_documents.png';
import villaImg from '../assets/luxury_villa.png';
import plotImg from '../assets/empty_plot.png';
import commercialImg from '../assets/commercial_building.png';
import agriImg from '../assets/agricultural_land.png';
import mainBondImg from '../assets/mainbond.png';
import aboutImg from '../assets/about.png';
import storyImg from '../assets/about_story_living.png';
import sketchImg from '../assets/about_house_sketch-Photoroom.png';
import contactImg from '../assets/contact_living.png';

// Built-in photo for each `image` field, by its path in defaults.json.
export const DEFAULT_IMAGES = {
  'home.hero.image': heroImg,
  'home.services.items.0.image': serviceBuyingImg,
  'home.services.items.1.image': bondImg,
  'home.services.items.2.image': serviceNriImg,
  'home.testimonials.items.0.image': tesImg,
  'home.testimonials.items.1.image': serviceBuyingImg,
  'home.testimonials.items.2.image': serviceNriImg,
  'home.testimonials.items.3.image': serviceDocumentsImg,
  'properties.hero.image': serviceBuyingImg,
  'properties.types.items.0.image': tesImg,
  'properties.types.items.1.image': villaImg,
  'properties.types.items.2.image': plotImg,
  'properties.types.items.3.image': commercialImg,
  'properties.types.items.4.image': agriImg,
  'properties.cta.image': tesImg,
  'documents.hero.image': mainBondImg,
  'nri.hero.image': serviceNriImg,
  'about.hero.image': aboutImg,
  'about.story.image': storyImg,
  'about.whyUs.image': sketchImg,
  'contact.hero.image': contactImg,
};

// Lists that keep cycling the built-in photos when the client adds more items.
const CYCLE_IMAGES = { 'home.testimonials.items': 4 };

function imageFor(path) {
  if (DEFAULT_IMAGES[path]) return DEFAULT_IMAGES[path];
  const m = path.match(/^(.*)\.(\d+)\.image$/);
  if (m && CYCLE_IMAGES[m[1]]) return DEFAULT_IMAGES[`${m[1]}.${Number(m[2]) % CYCLE_IMAGES[m[1]]}.image`] ?? '';
  return '';
}

const isObject = (v) => v && typeof v === 'object' && !Array.isArray(v);

/** The shape of a default value with its text emptied (photos still fall back by path). */
function blank(def) {
  if (Array.isArray(def)) return [];
  if (isObject(def)) return Object.fromEntries(Object.entries(def).map(([k, v]) => [k, blank(v)]));
  return typeof def === 'string' ? '' : def;
}

/**
 * Overlays saved content on the defaults. Text fields: saved text unless empty.
 * Lists: the saved list replaces the default one as a whole (so a new team
 * member never inherits the old member's text); only empty photos fall back to
 * the built-in photo for that position.
 */
export function mergeContent(def, saved, path) {
  if (Array.isArray(def)) {
    if (!Array.isArray(saved)) return def.map((d, i) => mergeContent(d, undefined, `${path}.${i}`));
    const items = saved.filter((s) => !(typeof s === 'string' && !s.trim()));
    if (!isObject(def[0])) return items.filter((s) => typeof s === 'string');
    return items.map((s, i) => mergeItem(blank(def[0]), s, `${path}.${i}`));
  }
  if (isObject(def)) {
    const src = isObject(saved) ? saved : {};
    const out = {};
    for (const key of new Set([...Object.keys(def), ...Object.keys(src)])) {
      const p = `${path}.${key}`;
      if (key === 'image') out.image = (typeof src.image === 'string' && src.image) || imageFor(p);
      else out[key] = mergeContent(def[key], src[key], p);
    }
    return out;
  }
  if (typeof def === 'string' || def === undefined) return typeof saved === 'string' && saved.trim() ? saved : def ?? '';
  return saved ?? def; // numbers
}

/** One saved list item: its own text (even if empty), the blank shape for missing fields. */
function mergeItem(shape, saved, path) {
  const src = isObject(saved) ? saved : {};
  const out = {};
  for (const [key, def] of Object.entries(shape)) {
    const p = `${path}.${key}`;
    const v = src[key];
    if (key === 'image') out.image = (typeof v === 'string' && v) || imageFor(p);
    else if (Array.isArray(def)) out[key] = Array.isArray(v) ? v.filter((s) => typeof s === 'string' && s.trim()) : [];
    else if (typeof def === 'string') out[key] = typeof v === 'string' ? v : '';
    else out[key] = typeof v === typeof def ? v : def;
  }
  return out;
}

/** Content for one page: 'home', 'properties', 'documents', 'nri', 'about', 'contact' or 'footer'. */
export function useContent(page) {
  const site = useSite();
  return mergeContent(DEFAULTS[page], site.content?.[page], page);
}

// Business details come from the admin's Site settings (same values as Google's structured data).
const ORG_DEFAULTS = {
  name: 'Thirumalai Properties',
  phone: '+91 95144 76555',
  phone2: '+91 96556 11234',
  whatsapp: '919514476555',
  email: 'mail.thirumalaiproperties@gmail.com',
  streetAddress: 'No. 17, Sakthi Nagar Main Road, Saram',
  locality: 'Puducherry',
  postalCode: '605013',
  instagram: 'https://www.instagram.com/thirumalai_properties',
  youtube: 'https://www.youtube.com/@ThirumalaiProperties',
  facebook: '',
};

/** Business contact details with ready-made links. */
export function useOrg() {
  const saved = useSite().settings?.organization || {};
  const org = Object.fromEntries(Object.entries(ORG_DEFAULTS).map(([k, v]) => [k, typeof saved[k] === 'string' ? saved[k].trim() || (k === 'phone2' || k === 'facebook' ? '' : v) : v]));
  const tel = (phone) => (phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : '');
  const address = [org.streetAddress, org.locality].filter(Boolean).join(', ') + (org.postalCode ? ` - ${org.postalCode}` : '');
  return {
    ...org,
    phoneLink: tel(org.phone),
    phone2Link: tel(org.phone2),
    whatsappLink: org.whatsapp ? `https://wa.me/${org.whatsapp}` : '',
    whatsappDisplay: org.whatsapp ? `+${org.whatsapp.replace(/^(\d{2})(\d{5})(\d+)$/, '$1 $2 $3')}` : '',
    emailLink: `mailto:${org.email}`,
    address,
    mapLink: `https://maps.google.com/?q=${encodeURIComponent(address)}`,
  };
}
