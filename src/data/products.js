const shoeSizes = ['6', '7', '8', '9', '10', '11']
const accessorySizes = ['S', 'M', 'L']
const placeholderImage = '/placeholder-shoe.svg'

export const products = [
  { id: 'volt-runner', brand: 'Strideline', name: 'Volt Runner', category: 'Running', price: 3499, mrp: 5999, image: placeholderImage, alt: 'Volt Runner sneaker placeholder', variants: { sizes: shoeSizes, colours: ['Lime', 'Black'] }, tag: 1 },
  { id: 'tempo-knit', brand: 'Strideline', name: 'Tempo Knit', category: 'Running', price: 2799, mrp: 4299, image: placeholderImage, alt: 'Tempo Knit sneaker placeholder', variants: { sizes: shoeSizes, colours: ['Grey', 'Orange'] }, tag: 2 },
  { id: 'pulse-max', brand: 'Strideline', name: 'Pulse Max', category: 'Running', price: 6499, mrp: 9999, image: placeholderImage, alt: 'Pulse Max sneaker placeholder', variants: { sizes: shoeSizes, colours: ['White', 'Lime'] }, tag: 3 },
  { id: 'alley-low', brand: 'Kerbside', name: 'Alley Low', category: 'Sneakers', price: 2299, mrp: 3499, image: placeholderImage, alt: 'Alley Low sneaker placeholder', variants: { sizes: shoeSizes, colours: ['Black', 'Off-white'] }, tag: 4 },
  { id: 'midnight-high', brand: 'Kerbside', name: 'Midnight High', category: 'Sneakers', price: 4299, mrp: 6999, image: placeholderImage, alt: 'Midnight High sneaker placeholder', variants: { sizes: shoeSizes, colours: ['Black', 'Red'] }, tag: 5 },
  { id: 'skate-vulc', brand: 'Kerbside', name: 'Skate Vulc', category: 'Sneakers', price: 1799, mrp: 2499, image: placeholderImage, alt: 'Skate Vulc sneaker placeholder', variants: { sizes: shoeSizes, colours: ['Navy', 'Cream'] }, tag: 6 },
  { id: 'court-classic', brand: 'Baseline', name: 'Court Classic', category: 'Sneakers', price: 1999, mrp: 2999, image: placeholderImage, alt: 'Court Classic sneaker placeholder', variants: { sizes: shoeSizes, colours: ['White', 'Green'] }, tag: 7 },
  { id: 'retro-trainer-86', brand: 'Baseline', name: 'Retro Trainer 86', category: 'Sneakers', price: 2599, mrp: 3999, image: placeholderImage, alt: 'Retro Trainer 86 sneaker placeholder', variants: { sizes: shoeSizes, colours: ['Grey', 'Orange'] }, tag: 8 },
  { id: 'everyday-canvas', brand: 'Baseline', name: 'Everyday Canvas', category: 'Sneakers', price: 1299, mrp: 1999, image: placeholderImage, alt: 'Everyday Canvas sneaker placeholder', variants: { sizes: shoeSizes, colours: ['Black', 'White'] }, tag: 9 },
  { id: 'trail-brute-boot', brand: 'Ridgeback', name: 'Trail Brute Boot', category: 'Boots', price: 5999, mrp: 8999, image: placeholderImage, alt: 'Trail Brute Boot placeholder', variants: { sizes: shoeSizes, colours: ['Tan', 'Black'] }, tag: 10 },
  { id: 'dune-chukka', brand: 'Ridgeback', name: 'Dune Chukka', category: 'Boots', price: 3299, mrp: 4999, image: placeholderImage, alt: 'Dune Chukka boot placeholder', variants: { sizes: shoeSizes, colours: ['Sand', 'Brown'] }, tag: 11 },
  { id: 'cloudstep-slide', brand: 'Padwell', name: 'Cloudstep Slide', category: 'Slides', price: 799, mrp: 1499, image: placeholderImage, alt: 'Cloudstep Slide placeholder', variants: { sizes: shoeSizes, colours: ['Black', 'Lime'] }, tag: 12 },
  { id: 'flip-pop-sandal', brand: 'Padwell', name: 'Flip Pop Sandal', category: 'Slides', price: 499, mrp: 999, image: placeholderImage, alt: 'Flip Pop Sandal placeholder', variants: { sizes: shoeSizes, colours: ['Orange', 'Blue'] }, tag: 13 },
  { id: 'crew-socks-3-pack', brand: 'Padwell', name: 'Crew Socks 3-Pack', category: 'Accessories', price: 349, mrp: 599, image: placeholderImage, alt: 'Crew Socks 3-Pack placeholder', variants: { sizes: accessorySizes, colours: ['White'] }, tag: 14 },
  { id: 'grail-01-limited', brand: 'Kickdrop Originals', name: 'GRAIL 01 Limited', category: 'Limited', price: 12499, mrp: 15999, image: placeholderImage, alt: 'GRAIL 01 Limited sneaker placeholder', variants: { sizes: shoeSizes, colours: ['Lime', 'Black'] }, tag: 15 },
]
