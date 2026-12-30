/** Shared travel imagery served as optimized JPEGs by Unsplash. */
const photo = (id: string, width = 1800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const evoqueImages = {
  hero: photo("photo-1530789253388-582c481c54b0", 2000),
  outboundFeature: photo("photo-1514282401047-d79a71a590e8"),
  testimonialsSky: photo("photo-1464822759023-fed622ff2c3b"),
  specialOffer: photo("photo-1507525428034-b723cf961d3e"),
  about: photo("photo-1493976040374-85c8e12f0c0e"),
  footer: photo("photo-1469854523086-cc02fe5d8800"),
  trip1: photo("photo-1588598198321-9735fd52455b"),
  trip2: photo("photo-1514282401047-d79a71a590e8"),
  trip3: photo("photo-1518509562904-e7ef99cdcc86"),
  trip4: photo("photo-1546708973-b339540b5162"),
  trip5: photo("photo-1493976040374-85c8e12f0c0e"),
  trip6: photo("photo-1516483638261-f4dbaf036963"),
  trip7: photo("photo-1469854523086-cc02fe5d8800"),
  tripHeroWide: photo("photo-1514282401047-d79a71a590e8", 2000),
  tripBali: photo("photo-1507525428034-b723cf961d3e"),
} as const
