// Worktops are named by their code (the photo's file name). Photos in
// countertop/trimmed/ are the originals with their white margins cut off.
// `wall: WALL` = the same decor also comes as a wall panel, so the kitchen's
// backsplash in the design studio offers only these. `gloss` = high gloss (SJAJ).
// `wood` = a wood decor, laid smaller on the backsplash so more of its grain shows.
// `scatter` = a stone: in the studio each front shows its own piece of the photo,
// so it never repeats (Room3D's scatterUV).
// `oneWay` = repeated in the studio without mirroring, so a directional
// pattern (6624's diagonal veins) keeps running the same way. `studioTile` = the
// metres one copy of the photo covers in the studio, on every surface (it wins
// over every other size, `asIs` included).
// `examples` (none yet) gives each worktop its own page, like the MDF fronts.
// `texture` = a full-slab image the design studio uses instead of `image`, for
// decors whose photo is only a small close-up sample (countertop/studio/).
const WORKTOP = { length: 4100, width: 600, thickness: 38 }
// decors that also come as wall cladding carry its size in `wall`
const WALL = { length: 4100, width: 650, thickness: 12 }

export const countertops = [
  { code: '3054', color: '#c08e5a', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/3054.webp', examples: [], dimensions: WORKTOP },
  { code: '3117 Сјај', color: '#a57350', textColor: '#f0f0f0', image: '/materials/countertop/trimmed/3117 SJAJ.webp', examples: [], dimensions: WORKTOP, gloss: true },
  { code: '3151 Сјај', color: '#9e784b', textColor: '#f0f0f0', image: '/materials/countertop/trimmed/3151 SJAJ.webp', examples: [], dimensions: WORKTOP, gloss: true },
  { code: '3155', color: '#c8b094', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/3155.webp', examples: [], dimensions: WORKTOP, wall: WALL, wood: true },
  { code: '6601', color: '#ddd6ca', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6601.webp', examples: [], dimensions: WORKTOP },
  { code: '6605', color: '#b9a37f', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6605.webp', examples: [], dimensions: WORKTOP },
  { code: '6607', color: '#9d886d', textColor: '#f0f0f0', image: '/materials/countertop/trimmed/6607.webp', examples: [], dimensions: WORKTOP, wall: WALL, wood: true },
  { code: '6608', color: '#6e5b44', textColor: '#f0f0f0', image: '/materials/countertop/trimmed/6608.webp', examples: [], dimensions: WORKTOP },
  { code: '6618', color: '#c0b7a3', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6618.webp', examples: [], dimensions: WORKTOP },
  { code: '6624', color: '#eeedeb', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6624 sjaj.webp', examples: [], dimensions: WORKTOP, matt: true, wall: WALL , oneWay: true, studioTile: 1.4 },
  { code: '6624 Сјај', color: '#f1f0ef', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6624 sjaj.webp', examples: [], dimensions: WORKTOP, gloss: true , oneWay: true, studioTile: 1.4 },
  { code: '6626', color: '#5d5f59', textColor: '#f0f0f0', image: '/materials/countertop/trimmed/6626.webp', examples: [], dimensions: WORKTOP, wall: WALL },
  { code: '6630', color: '#000000', textColor: '#f0f0f0', image: '/materials/countertop/trimmed/6630.webp', examples: [], dimensions: WORKTOP },
  { code: '6633 Сјај', color: '#333939', textColor: '#f0f0f0', image: '/materials/countertop/trimmed/6633 sjaj.webp', examples: [], dimensions: WORKTOP, gloss: true },
  { code: '6645 Сјај', color: '#afada8', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6645.webp', examples: [], dimensions: WORKTOP, gloss: true, wall: WALL },
  { code: '6648', color: '#dfdbce', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6648.webp', examples: [], dimensions: WORKTOP },
  { code: '6650', color: '#a39880', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6650.webp', examples: [], dimensions: WORKTOP },
  { code: '6652', color: '#927959', textColor: '#f0f0f0', image: '/materials/countertop/trimmed/6652.webp', examples: [], dimensions: WORKTOP },
  { code: '6654 Сјај', color: '#33281e', textColor: '#f0f0f0', image: '/materials/countertop/trimmed/6654.webp', examples: [], dimensions: WORKTOP, gloss: true },
  { code: '6660', color: '#b4a378', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6660.webp', examples: [], dimensions: WORKTOP, wall: WALL, wood: true },
  { code: '6661', color: '#080809', textColor: '#f0f0f0', image: '/materials/countertop/trimmed/6661.webp', examples: [], dimensions: WORKTOP, wall: WALL },
  { code: '6664', color: '#71797b', textColor: '#f0f0f0', image: '/materials/countertop/trimmed/6664.webp', examples: [], dimensions: WORKTOP },
  { code: '6670', color: '#bda980', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6670.webp', examples: [], dimensions: WORKTOP, wall: WALL, wood: true },
  { code: '6671 Сјај', color: '#dcdcdb', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6671 sjaj.webp', examples: [], dimensions: WORKTOP, gloss: true },
  { code: '6672 Сјај', color: '#202021', textColor: '#f0f0f0', image: '/materials/countertop/trimmed/6672.webp', examples: [], dimensions: WORKTOP, gloss: true, wall: WALL },
  { code: '6674', color: '#695c52', textColor: '#f0f0f0', image: '/materials/countertop/trimmed/6674.webp', examples: [], dimensions: WORKTOP },
  { code: '6675', color: '#aa9167', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6675.webp', examples: [], dimensions: WORKTOP, wall: WALL, wood: true },
  { code: '6676', color: '#706149', textColor: '#f0f0f0', image: '/materials/countertop/trimmed/6676.webp', examples: [], dimensions: WORKTOP },
  { code: '6677', color: '#a28c5b', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6677.webp', examples: [], dimensions: WORKTOP },
  { code: '6679', color: '#b4b1ac', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6679.webp', examples: [], dimensions: WORKTOP },
  { code: '6680', color: '#bbbab2', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6680.webp', examples: [], dimensions: WORKTOP },
  { code: '6681', color: '#bab4ab', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6681.webp', texture: '/materials/countertop/studio/6681.webp', examples: [], dimensions: WORKTOP },
  { code: '6685', color: '#b9a583', textColor: '#3a3a3a', image: '/materials/countertop/trimmed/6685.webp', examples: [], dimensions: WORKTOP, wall: WALL, wood: true },
  { code: '6688', color: '#686a69', textColor: '#f0f0f0', image: '/materials/countertop/trimmed/6688.webp', examples: [], dimensions: WORKTOP, wall: WALL, oneWay: true },
]

// MDF panels: colour photo + interior example(s), size in mm; `gloss` = high-gloss finish,
// `asIs` = a pattern (waves, marble) laid on fronts the way the photo shows it, never turned
export const mdfColors = [
  {
    name: 'HG Antrasit', code: '6022', gloss: true, color: '#282826', textColor: '#f0f0f0',
    image: '/materials/mdf/HG Antrasit 6022 1220x2800x18mm 6250den..webp',
    examples: ['/materials/mdf/HG Antrasit example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Beyaz', code: '601', gloss: true, color: '#fdfbf7', textColor: '#3a3a3a',
    image: '/materials/mdf/HG Beyaz 601 1220x2800x18mm 5200den..webp',
    examples: ['/materials/mdf/HG Beyaz 601 ezample.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Bianco', code: '647', gloss: true, color: '#fffae7', textColor: '#3a3a3a',
    image: '/materials/mdf/HG Bianco 647 1220x2800x18mm 5300den..webp',
    examples: ['/materials/mdf/HG Bianco 647 example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Bordeaux', code: '615', gloss: true, color: '#550810', textColor: '#f0f0f0',
    image: '/materials/mdf/HG Bordeaux 615 2100x2800x18.jpg',
    examples: ['/materials/mdf/Hg Bordeaux 615 example.webp'],
    dimensions: { width: 2100, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Cool Gri', code: '6017', gloss: true, color: '#515357', textColor: '#f0f0f0',
    image: '/materials/mdf/HG Cool Gri 6017 1220x2800x18mm 6250den..webp',
    examples: ['/materials/mdf/HG Cool Gri example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Cream', code: '605', gloss: true, color: '#fef7ec', textColor: '#3a3a3a',
    image: '/materials/mdf/HG Cream 605 1220x2800x18mm 5300den..webp',
    examples: ['/materials/mdf/HG Cream example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Dalgali Siyah', code: '665', gloss: true, asIs: true, color: '#0e0e0e', textColor: '#f0f0f0',
    image: '/materials/mdf/HG Dalgali Siyah 665 1220x2800x18mm 6700den.webp',
    examples: ['/materials/mdf/HG Dalgali Siyah 665 1220x2800x18mm example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Damson', code: '622', gloss: true, color: '#3d0134', textColor: '#f0f0f0',
    image: '/materials/mdf/HG Damson 622 1220x2800x18.jpg',
    examples: ['/materials/mdf/HG Damson 622 example.jpeg'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Efes Beyaz', code: '6007', gloss: true, asIs: true, color: '#f3f2ed', textColor: '#3a3a3a',
    image: '/materials/mdf/HG EfescBeyaz 6007 1220x2800x18mm 6700den.webp',
    examples: ['/materials/mdf/HG EfescBeyaz 6007 1220x2800x18mm example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Emperador', code: '651', gloss: true, color: '#463d30', textColor: '#f0f0f0',
    image: '/materials/mdf/HG Emperador 651 1220x2800x18.jpg',
    examples: ['/materials/mdf/HG Emperador 651 example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Flowered Black', code: '629', gloss: true, color: '#232323', textColor: '#f0f0f0',
    image: '/materials/mdf/HG Flowered Black 629.webp',
    // no example supplied — the colour photo stands in
    examples: ['/materials/mdf/HG Flowered Black 629.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Galaksi Beyaz', code: '670', gloss: true, color: '#f7fbfc', textColor: '#3a3a3a',
    image: '/materials/mdf/HG Galaksi Beyaz 670 1220x2800x18mm 6700den..webp',
    examples: ['/materials/mdf/HG Galaksi Beyaz example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Krom Gri', code: '6021', gloss: true, color: '#9b9893', textColor: '#3a3a3a',
    image: '/materials/mdf/HG Krom Gri 6021 1220x2800x18.jpg',
    examples: ['/materials/mdf/HG Krom Gri example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Metalic Elm', code: '603', gloss: true, color: '#1a1f18', textColor: '#f0f0f0',
    image: '/materials/mdf/HG Metalic Elm 603 1220x2800x18.jpeg',
    examples: ['/materials/mdf/HG Metalic Elm 603 example.jpg'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Metalik Antrasit', code: '608', color: '#494e4f', textColor: '#f0f0f0',
    image: '/materials/mdf/HG Metalik Antrasit 608 1220x2800x18mm 6700den..webp',
    examples: ['/materials/mdf/HG Metalik Antrasit example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Orange', code: '612', gloss: true, color: '#de6037', textColor: '#3a3a3a',
    image: '/materials/mdf/HG Orange 612 1220x2800x18.jpeg',
    // no example supplied — the colour photo stands in
    examples: ['/materials/mdf/HG Orange 612 1220x2800x18.jpeg'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Oreon Ceviz', code: '617', gloss: true, color: '#483022', textColor: '#f0f0f0',
    image: '/materials/mdf/Oreon Ceviz 617 1220x2800x18mm 5200den.jpg',
    examples: ['/materials/mdf/Oreon Ceviz 617 1220x2800x18mm example.jpg'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Rain Black', code: '624', gloss: true, color: '#4c4c4c', textColor: '#f0f0f0',
    image: '/materials/mdf/HG Rain Black 624 1220x2800x18.jpg',
    examples: ['/materials/mdf/HG Rain Black 624 example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Rain Cream', code: '646', gloss: true, color: '#9e8a78', textColor: '#3a3a3a',
    image: '/materials/mdf/HG Rain Cream 646 1220x2800x18.webp',
    // no example supplied — the colour photo stands in
    examples: ['/materials/mdf/HG Rain Cream 646 1220x2800x18.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Rain Red', code: '630', gloss: true, color: '#c63936', textColor: '#f0f0f0',
    image: '/materials/mdf/HG Rain Red 630 1200x2800x18.jpg',
    // no example supplied — the colour photo stands in
    examples: ['/materials/mdf/HG Rain Red 630 1200x2800x18.jpg'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Sahara Siyah', code: '661', gloss: true, asIs: true, color: '#232d33', textColor: '#f0f0f0',
    image: '/materials/mdf/Sahara Siyah 1220x2800x18mm 6700den.jpeg',
    examples: ['/materials/mdf/Sahara Siyah 1220x2800x18mm example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Terra Brown', code: '653', gloss: true, color: '#4f3120', textColor: '#f0f0f0',
    image: '/materials/mdf/HG Teraa Brown 653 1220x2800x18.webp',
    examples: ['/materials/mdf/HG Terra Brown 653 example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Trend Gri', code: '6020', gloss: true, color: '#cfd0c9', textColor: '#3a3a3a',
    image: '/materials/mdf/HG Trend Gri 6020 1220x2800x18mm 6700den..webp',
    examples: ['/materials/mdf/HG Trend Gri example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Vizon', code: '623', gloss: true, color: '#b9b2a0', textColor: '#3a3a3a',
    image: '/materials/mdf/HG Vizon 623 1220x2800x18mm 5300den..webp',
    examples: ['/materials/mdf/HG Vizon ezample.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Yeni Siyah', code: '6002', gloss: true, color: '#000002', textColor: '#f0f0f0',
    image: '/materials/mdf/HG Yeni Siyah 6002 1220x2800x18mm 5300den..webp',
    examples: ['/materials/mdf/HG Yeni Siyah  example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'HG Yeni Vizon', code: '878', gloss: true, color: '#a6967b', textColor: '#3a3a3a',
    image: '/materials/mdf/HG Yeni Vizon 878 1220x2800x18mm 5500den..webp',
    examples: ['/materials/mdf/HG Yeni Vizon example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Soft Touch Beyaz', code: '734', color: '#fefffa', textColor: '#3a3a3a',
    image: '/materials/mdf/Soft touch Beyaz 734 1220x2800x18mm 5300den..webp',
    examples: ['/materials/mdf/soft touch beyaz example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Soft Touch Firtina Gri', code: '726', color: '#545d64', textColor: '#f0f0f0',
    image: '/materials/mdf/Soft Touch Firtina Gri 726 1220x2800x18.jpeg',
    examples: ['/materials/mdf/soft touch firtina gri example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Soft Touch Kaya Gri', code: '728', color: '#82807e', textColor: '#f0f0f0',
    image: '/materials/mdf/Soft Touch Kaya Gri 728 1220x2800x18.png',
    examples: ['/materials/mdf/Soft Touch Kaya Gri example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Soft Touch Krem', code: '730', color: '#e3e1d1', textColor: '#3a3a3a',
    image: '/materials/mdf/Soft Touch Krem 730 1220x2800x18mm 5300den..webp',
    examples: ['/materials/mdf/soft touch krem example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Soft Touch Mocca Mat', code: '733', color: '#3e2c22', textColor: '#f0f0f0',
    image: '/materials/mdf/Soft touch mocca mat 733 1220x2800x18mm 4500den..jpg',
    examples: ['/materials/mdf/soft touch mocca mat example.jpg'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Soft Touch Relax Green', code: '735', color: '#a7c6b9', textColor: '#3a3a3a',
    image: '/materials/mdf/soft touch Relax Green 735 1220x2800x18mm 5500den..webp',
    examples: ['/materials/mdf/soft touch relax green exmple.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Soft Touch Sari', code: '739', color: '#f9ba17', textColor: '#3a3a3a',
    image: '/materials/mdf/Soft Touch Sari 739 1220x2800x18mm 5500den..webp',
    examples: ['/materials/mdf/Soft touch sari example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Soft Touch Siena', code: '737', color: '#665140', textColor: '#f0f0f0',
    image: '/materials/mdf/Soft Touch Siena 737 1220x2800x18mm 6700den..webp',
    examples: ['/materials/mdf/Soft touch siena example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Soft Touch Siyah', code: '723', color: '#000002', textColor: '#f0f0f0',
    image: '/materials/mdf/Soft Touch Siyah 723 1220x2800x18mm 5300den..webp',
    examples: ['/materials/mdf/Soft Touch Siyah  example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Soft Touch Vizon', code: '732', color: '#bea88e', textColor: '#3a3a3a',
    image: '/materials/mdf/Soft Touch Vizon 732 1220x2800x18mm 5500den..webp',
    examples: ['/materials/mdf/soft touch vizon example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Soft Touch Yeni Gri', code: '729', color: '#c3bea7', textColor: '#3a3a3a',
    image: '/materials/mdf/Soft Touch Yeni Gri 729 1220x2800x18mm 5500den..webp',
    examples: ['/materials/mdf/soft touch yeni gri example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Akra Oak', code: '3042', color: '#666259', textColor: '#f0f0f0',
    image: '/materials/mdf/Akra Oak 3042 1220x2800x18.webp',
    examples: ['/materials/mdf/Akra Oak 3042 example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Natural Touch Oak', code: '397', color: '#bd9366', textColor: '#3a3a3a',
    image: '/materials/mdf/Natural touch oak 397 1220x2800x18mm 6700den..webp',
    examples: ['/materials/mdf/Natural touch Oak example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Peru Oak', code: '3041', color: '#896a46', textColor: '#f0f0f0',
    image: '/materials/mdf/Peru Oak 3041 1220x2800x18mm 6700den..webp',
    examples: ['/materials/mdf/Peru Oak example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Picasso Bronze', code: '396', color: '#5f584b', textColor: '#f0f0f0',
    image: '/materials/mdf/Picasso Bronze 396 1220x2800x18.jpg',
    // no example supplied — the colour photo stands in, as for chipboard
    examples: ['/materials/mdf/Picasso Bronze 396 1220x2800x18.jpg'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
  {
    name: 'Stone Gray', code: '390', color: '#b7b4af', textColor: '#3a3a3a',
    image: '/materials/mdf/Stone Gray 390 1220x2800x18mm 6250den..webp',
    examples: ['/materials/mdf/Stone Gray 390 example.webp'],
    dimensions: { width: 1220, length: 2800, thickness: 18 },
  },
]

// Chipboard: colour photo + interior example (the colour photo again where no
// example was supplied), size in mm; `thicknesses` lists every thickness made
export const chipboardColors = [
  {
    name: 'Natural Antracit', code: '275', color: '#2a2c2b', textColor: '#f0f0f0',
    image: '/materials/chipboard/Antracite 275 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Natural Antracit 275 example.jpg'], exampleFill: true,
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Antik Beyaz', code: '144', color: '#e2dfdb', textColor: '#3a3a3a',
    image: '/materials/chipboard/Antik Beyaz 144 2100x2800x16.jpeg',
    examples: ['/materials/chipboard/Antik Beyaz 144 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Antracit Сјај', code: '159', gloss: true, color: '#76736c', textColor: '#f0f0f0',
    image: '/materials/chipboard/Antracit Glossy 159 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Antracit Sjaj 159 example.jpg'], exampleFill: true,
    dimensions: { width: 2100, length: 2800, thickness: 18 }, thicknesses: [18],
  },
  {
    name: 'Barok', code: '427', color: '#6b4428', textColor: '#f0f0f0',
    image: '/materials/chipboard/Barok 427 2100x2800x16.jpeg',
    examples: ['/materials/chipboard/Barok 427 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Bendir', code: '300', gloss: true, color: '#2d2e30', textColor: '#f0f0f0',
    image: '/materials/chipboard/Bendir 300 2100x2800x16 .jpg',
    examples: ['/materials/chipboard/Bendir 300 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  // the same black board in two finishes; `gloss` makes the studio render it glossy
  {
    name: 'Black МАТ', code: '2', color: '#000000', textColor: '#f0f0f0',
    image: '/materials/chipboard/Black 2 2100x2800x16.png',
    // tall kitchen photo: fill the frame, trimmed a little top and bottom
    examples: ['/materials/chipboard/Black Mat 2 example.jpeg'], exampleFill: true,
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Black Сјај', code: '2-hg', shownCode: '2', gloss: true, color: '#000000', textColor: '#f0f0f0',
    image: '/materials/chipboard/Black 2 2100x2800x16.png',
    examples: ['/materials/chipboard/Black Sjaj 2 example.jpeg'], exampleFill: true,
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Cashmere Scratch', code: '7782', color: '#d5cfc9', textColor: '#3a3a3a',
    image: '/materials/chipboard/Cashmere Scratch 7782 2070x2800x18.webp',
    examples: ['/materials/chipboard/Cashmere Scratch 7782 example.webp'], exampleFill: true,
    dimensions: { width: 2070, length: 2800, thickness: 18 }, thicknesses: [18],
  },
  {
    name: 'Country Copper', code: '7749', color: '#8e7e63', textColor: '#f0f0f0',
    image: '/materials/chipboard/Country Copper 7749 2070x2800x18.webp',
    examples: ['/materials/chipboard/Country Copper 7749 example.webp'], exampleFill: true,
    dimensions: { width: 2070, length: 2800, thickness: 18 }, thicknesses: [18],
  },
  // the same cream board in two finishes; `gloss` makes the studio render it glossy
  {
    name: 'Cream МАТ', code: '7', color: '#eae1d2', textColor: '#3a3a3a',
    image: '/materials/chipboard/Krem 7 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Cream Mat 7 example.webp'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Cream Сјај', code: '7-hg', shownCode: '7', gloss: true, color: '#eae1d2', textColor: '#3a3a3a',
    image: '/materials/chipboard/Krem 7 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Cream Sjaj 7 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Delano Oak', code: '7787', color: '#c1b084', textColor: '#3a3a3a',
    image: '/materials/chipboard/Delano Oak 7787 2070x2800x18.webp',
    examples: ['/materials/chipboard/Delano Oak 7787 example.webp'], exampleFill: true,
    dimensions: { width: 2070, length: 2800, thickness: 18 }, thicknesses: [18],
  },
  {
    name: 'Delta', code: 'A554', color: '#8c7453', textColor: '#f0f0f0',
    image: '/materials/chipboard/Delta A554 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Delta 554 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Derin Ud', code: '297', color: '#97734e', textColor: '#f0f0f0',
    image: '/materials/chipboard/Derin Ud 297 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Derin Ud 297 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Dinamik Anemon', code: '114', color: '#c5b9b4', textColor: '#3a3a3a',
    image: '/materials/chipboard/Dinamik Anemon 114 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Dinamik Anemon 114 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Dinamik Inci', code: '120', color: '#a39780', textColor: '#3a3a3a',
    image: '/materials/chipboard/Dinamik Inci 120 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Dinamik Inci 120 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Dinamik Istiridye', code: '115', color: '#6f6c5d', textColor: '#f0f0f0',
    image: '/materials/chipboard/Dinamik Istiridye 115 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Dinamik Istiridye 115 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Dinamik Kabugu', code: '119', color: '#6f6c6d', textColor: '#f0f0f0',
    image: '/materials/chipboard/Dinamik Kabugu 119 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Dinamik Kabugu 119 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Dinamik Opal', code: '67', color: '#c6b5a5', textColor: '#3a3a3a',
    image: '/materials/chipboard/Dinamik Opal 67 2100x2800x18 .jpg',
    examples: ['/materials/chipboard/Dinamik Opal 67 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 18 }, thicknesses: [18],
  },
  {
    name: 'Dinamik Sunger', code: '117', color: '#d1c2bb', textColor: '#3a3a3a',
    image: '/materials/chipboard/Dinamik Sunger 117 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Dinamik Sunger 117 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Dinamik Toga', code: '65', color: '#977a58', textColor: '#f0f0f0',
    image: '/materials/chipboard/Dinamik Toga 65 2100x2800x18.jpg',
    examples: ['/materials/chipboard/Dinamik Toga 65 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 18 }, thicknesses: [18],
  },
  {
    name: 'Dinamik Yosun', code: '113', color: '#484845', textColor: '#f0f0f0',
    image: '/materials/chipboard/Dinamik Yosun 113 2100x2800x16 .jpg',
    examples: ['/materials/chipboard/Dinamik Yosun 113 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Duz Atlas', code: '44', color: '#9d9389', textColor: '#3a3a3a',
    image: '/materials/chipboard/Duz Atlas 44 2100x2800x16 .jpg',
    examples: ['/materials/chipboard/Duz Atlas 44 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Duz Iyon', code: '48', color: '#63564d', textColor: '#f0f0f0',
    image: '/materials/chipboard/Duz Iyon 48 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Duz Iyon 48 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  // shares code 40 with Senkron Kumsal; `code` stays unique as the URL key
  {
    name: 'Duz Kumsal', code: '40-duz', shownCode: '40', color: '#cdc1b5', textColor: '#3a3a3a',
    image: '/materials/chipboard/Duz Kumsal 40 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Duz Kumsal 40 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Ebru', code: '181', color: '#d7aa81', textColor: '#3a3a3a',
    image: '/materials/chipboard/Ebru 181 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Ebru 181 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    // a stone: never turned, laid large in the studio (6 m per photo) so a front
    // shows a few calm patches of it, and `scatter`ed so each front is cut from its
    // own part of the stone — never a visible repeat
    name: 'Efes', code: '305', gloss: true, studioTile: 6, asIs: true, scatter: true, color: '#c8c1b4', textColor: '#3a3a3a',
    image: '/materials/chipboard/Efes 305 2100x2800x16 .jpg',
    examples: ['/materials/chipboard/Efes 305 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Fuji Scratch', code: '7776', color: '#574937', textColor: '#f0f0f0',
    image: '/materials/chipboard/Fuji Scratch 7776 2070x2800x18.webp',
    examples: ['/materials/chipboard/Fuji Scratch example.jpeg'], exampleFill: true,
    dimensions: { width: 2070, length: 2800, thickness: 18 }, thicknesses: [18],
  },
  {
    name: 'Gri 3414', code: '11', color: '#bebbb2', textColor: '#3a3a3a',
    image: '/materials/chipboard/Gri 11 2100x2800x16 .jpg',
    examples: ['/materials/chipboard/Gri 3414 example.webp'], exampleFill: true,
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Kelebek', code: '324', color: '#bb9d81', textColor: '#3a3a3a',
    image: '/materials/chipboard/Kelebek 324 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Kelebek 324 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Kemence', code: '294', color: '#a07f62', textColor: '#f0f0f0',
    image: '/materials/chipboard/Kemence 294 2100x2800x16:25.jpg',
    examples: ['/materials/chipboard/Kemence 294 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: '16 / 25' }, thicknesses: [16, 25],
  },
  {
    name: 'Kumtasi', code: '139', color: '#cecabe', textColor: '#3a3a3a',
    image: '/materials/chipboard/Kumtasi 139 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Kumtasi 139 example.webp'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Lidya', code: '301', color: '#684a33', textColor: '#f0f0f0',
    image: '/materials/chipboard/Lidya 301 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Lidya 301 exampe.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Lizbon', code: '143', color: '#c1bdb2', textColor: '#3a3a3a',
    image: '/materials/chipboard/Lizbon 143 2100x2800x16.png',
    examples: ['/materials/chipboard/Lizbon 143 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Lucky Oak', code: '7791', color: '#b8a482', textColor: '#3a3a3a',
    image: '/materials/chipboard/Lucky Oak 7791 2070x2800x18.webp',
    examples: ['/materials/chipboard/Lucky Oak 7791 example.webp'], exampleFill: true,
    dimensions: { width: 2070, length: 2800, thickness: 18 }, thicknesses: [18],
  },
  {
    name: 'Luminata', code: '7754', color: '#dcd9cf', textColor: '#3a3a3a',
    image: '/materials/chipboard/Luminata 7754 2070x2800x18.webp',
    examples: ['/materials/chipboard/Luminata 7754 example.webp'], exampleFill: true,
    dimensions: { width: 2070, length: 2800, thickness: 18 }, thicknesses: [18],
  },
  {
    name: 'Melange Scratch', code: '7761', color: '#dbd2c9', textColor: '#3a3a3a',
    image: '/materials/chipboard/Melange Scratch 7761 2070x2800x18.webp',
    examples: ['/materials/chipboard/Melange Scratch 7761 example.webp'], exampleFill: true,
    dimensions: { width: 2070, length: 2800, thickness: 18 }, thicknesses: [18],
  },
  {
    name: 'Metalic', code: '201', color: '#a29fa0', textColor: '#3a3a3a',
    image: '/materials/chipboard/Metalic 201 3660x1830x25.gif',
    examples: ['/materials/chipboard/Metalic 201 3660x1830x25.gif'],
    dimensions: { width: 1830, length: 3660, thickness: 25 }, thicknesses: [25],
  },
  {
    name: 'Supermat Modena', code: '140', color: '#9c7a59', textColor: '#f0f0f0',
    image: '/materials/chipboard/Modena 140 2100x2800x16.png',
    examples: ['/materials/chipboard/Modena 140 example.jpeg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Patik', code: '289', color: '#958265', textColor: '#f0f0f0',
    image: '/materials/chipboard/Patik 289 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Patik 289 example.jpeg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Peach Pink', code: 'D274', color: '#eba492', textColor: '#3a3a3a',
    image: '/materials/chipboard/Peach Pink D274 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Peach Pink D274 example.webp'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Royal Oak', code: '7789', color: '#b7a37c', textColor: '#3a3a3a',
    image: '/materials/chipboard/Royal Oak 7789 2070x2800x18.webp',
    examples: ['/materials/chipboard/Royal Oak 7789 example.jpg'], exampleFill: true,
    dimensions: { width: 2070, length: 2800, thickness: 18 }, thicknesses: [18],
  },
  {
    name: 'Safir Mese', code: '102', color: '#c5a47d', textColor: '#3a3a3a',
    image: '/materials/chipboard/Safir Mese 102 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Safir Mese 102 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: '16 / 25' }, thicknesses: [16, 25],
  },
  {
    name: 'Senkron Asya', code: '328', color: '#9f907c', textColor: '#3a3a3a',
    image: '/materials/chipboard/Senkron Asya 328 2100x2800x18.jpg',
    examples: ['/materials/chipboard/Senkron Asya 328 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 18 }, thicknesses: [18],
  },
  {
    name: 'Senkron Avstralya', code: '332', color: '#58483c', textColor: '#f0f0f0',
    image: '/materials/chipboard/Senkron Avstralya 332 2100x2800x18.jpg',
    examples: ['/materials/chipboard/Senkron Avtralya 332 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 18 }, thicknesses: [18],
  },
  {
    name: 'Senkron Dolunay', code: '161', color: '#e4d9cd', textColor: '#3a3a3a',
    image: '/materials/chipboard/Senkron Dolunay 161 2100x2800x16 .jpg',
    examples: ['/materials/chipboard/Senkron Dolunay 161 example.webp'], exampleFill: true,
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Senkron Dunya', code: '331', color: '#a58765', textColor: '#3a3a3a',
    image: '/materials/chipboard/Senkron Dunya 331 2100x2800x18.jpg',
    examples: ['/materials/chipboard/Senkron Dunya 331 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 18 }, thicknesses: [18],
  },
  {
    name: 'Senkron Kumsal', code: '40', color: '#bbb3a9', textColor: '#3a3a3a',
    image: '/materials/chipboard/Senkron Kumsal 40 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Senkron Kumsal 40 example.webp'], exampleFill: true,
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Senkron Siyah', code: '160', color: '#343435', textColor: '#f0f0f0',
    image: '/materials/chipboard/Senkron Siyah 160 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Senkron Siyah 160 example.webp'], exampleFill: true,
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Sepet', code: '293', color: '#a7896d', textColor: '#3a3a3a',
    image: '/materials/chipboard/Sepet 293 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Sepet 293 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Sofya', code: '147', color: '#c1a58f', textColor: '#3a3a3a',
    image: '/materials/chipboard/Sofya 147 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Sofya 147 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  // the same Sonomo board in two finishes; `gloss` makes the studio render it glossy
  {
    name: 'Supermat Sonomo', code: '17', color: '#c3a790', textColor: '#3a3a3a',
    image: '/materials/chipboard/Sonomo 17 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Sonomo 17 eexample.webp'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Sonomo Сјај', code: '17-hg', shownCode: '17', gloss: true, color: '#c3a790', textColor: '#3a3a3a',
    image: '/materials/chipboard/Sonomo 17 2100x2800x16.jpg',
    examples: ['/materials/chipboard/sonomo sjaj 17 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Traverten', code: '46', color: '#cec2ac', textColor: '#3a3a3a',
    image: '/materials/chipboard/Traverten 46 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Traverten 46 example.jpg'],
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  {
    name: 'Vizon Bej', code: '170', color: '#ece2d9', textColor: '#3a3a3a',
    image: '/materials/chipboard/Vizon Bej 170 2100x2800x16.jpg',
    examples: ['/materials/chipboard/Vizon Bej 170 example.jpeg'], exampleFill: true,
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
  // the same white board in two finishes; `gloss` makes the studio render it glossy
  {
    name: 'White МАТ', code: '66', color: '#ecf2f0', textColor: '#3a3a3a',
    image: '/materials/chipboard/Beyaz 66 2100x2800x16:25.jpg',
    examples: ['/materials/chipboard/Beyaz 66 mat example.jpg'], exampleFill: true,
    dimensions: { width: 2100, length: 2800, thickness: '16 / 18 / 25' }, thicknesses: [16, 18, 25],
  },
  {
    name: 'White Сјај', code: '66-hg', shownCode: '66', gloss: true, color: '#ecf2f0', textColor: '#3a3a3a',
    image: '/materials/chipboard/Beyaz 66 2100x2800x16:25.jpg',
    examples: ['/materials/chipboard/Beyaz 66 Sjaj example.jpg'], exampleFill: true,
    dimensions: { width: 2100, length: 2800, thickness: 16 }, thicknesses: [16],
  },
]

// Decorative slatted wall panels: panel photo + interior example, 2800 × 600 × 9 mm,
// except the narrow PANEL_NARROW decors (2800 × 100 × 16 mm, no price yet)
const PANEL = { length: 2800, width: 600, thickness: 9 }
const PANEL_NARROW = { length: 2800, width: 100, thickness: 16 }
// every wall panel comes in two thicknesses, priced per panel in denars
const PANEL_PRICES = [{ thickness: 9, price: 2000 }, { thickness: 16, price: 3000 }]
export const wallPanels = [
  { name: 'Acik Ceviz',              code: '239', color: '#8c715a', textColor: '#f0f0f0', image: '/materials/dekorativni dzidni paneli/Acik Ceviz 239.webp', examples: ['/materials/dekorativni dzidni paneli/Acik Ceviz 239 example.webp'], exampleFill: true, dimensions: PANEL_NARROW },
  { name: 'Teak',                    code: '248', color: '#8c6d4c', textColor: '#f0f0f0', image: '/materials/dekorativni dzidni paneli/Teak 248.webp', examples: ['/materials/dekorativni dzidni paneli/Teak 248 example.webp'], exampleFill: true, dimensions: PANEL_NARROW },
  { name: 'Antik Walnut',             code: '249',  color: '#48352b', textColor: '#f0f0f0', image: '/materials/dekorativni dzidni paneli/249_Anti_Walnut.jpg', examples: ['/materials/dekorativni dzidni paneli/Anti Walnut 249 example.webp'], exampleFill: true, dimensions: PANEL, prices: PANEL_PRICES },
  { name: 'Natural',                 code: '265',  color: '#917b65', textColor: '#f0f0f0', image: '/materials/dekorativni dzidni paneli/265_Natural.jpg', examples: ['/materials/dekorativni dzidni paneli/Natural 265 example.jpg'], exampleFill: true, dimensions: PANEL, prices: PANEL_PRICES },
  { name: 'Amalfi',                  code: '323',  color: '#5e4b41', textColor: '#f0f0f0', image: '/materials/dekorativni dzidni paneli/323_Amalfi.jpg', examples: ['/materials/dekorativni dzidni paneli/Amalfi 323 example.jpg'], exampleFill: true, dimensions: PANEL, prices: PANEL_PRICES },
  { name: 'Seul',                    code: '329',  color: '#754523', textColor: '#f0f0f0', image: '/materials/dekorativni dzidni paneli/329_Seul.jpg', examples: ['/materials/dekorativni dzidni paneli/Seul 329 example.jpg'], exampleFill: true, dimensions: PANEL, prices: PANEL_PRICES },
  { name: 'Asos',                    code: '334',  color: '#92806e', textColor: '#f0f0f0', image: '/materials/dekorativni dzidni paneli/334_Asos.jpg', examples: ['/materials/dekorativni dzidni paneli/Asos 334 example.webp'], exampleFill: true, dimensions: PANEL, prices: PANEL_PRICES },
  { name: 'Bianco',                  code: '336',  color: '#949492', textColor: '#3a3a3a', image: '/materials/dekorativni dzidni paneli/336_Bianco.jpg', examples: ['/materials/dekorativni dzidni paneli/Bianco 336 example.webp'], exampleFill: true, dimensions: PANEL, prices: PANEL_PRICES },
  { name: 'Black Mat',               code: '723', color: '#141414', textColor: '#f0f0f0', image: '/materials/dekorativni dzidni paneli/Black Mat 723.webp', examples: ['/materials/dekorativni dzidni paneli/Black Mat 723 example.avif'], exampleFill: true, dimensions: PANEL_NARROW },
  { name: 'Soft Touch Firtina Gri',  code: '733',  color: '#2b2b2b', textColor: '#f0f0f0', image: '/materials/dekorativni dzidni paneli/733_Soft_Touch_Firtina_Gri.jpg', examples: ['/materials/dekorativni dzidni paneli/Soft touch firtina gri 776 example.jpeg'], exampleFill: true, dimensions: PANEL, prices: PANEL_PRICES },
  { name: 'Peru Mese',               code: '3041', color: '#7b6446', textColor: '#f0f0f0', image: '/materials/dekorativni dzidni paneli/Peru Mese 3041.webp', examples: ['/materials/dekorativni dzidni paneli/Peru Mese 3041 example.webp'], exampleFill: true, dimensions: PANEL_NARROW },
]

// Glass in an aluminium frame: three glass colours, each made with a black,
// anthracite or white frame. `price` is per m² for the set (glass and frame).
// No product codes, so `code` is only the URL key. The photos show a black frame.
const glass = (name, key, color, file, example) => ({
  name, code: key, urlKeyOnly: true, color, image: `/materials/glass/${file}`, examples: [`/materials/glass/${example}`], exampleFill: true, glass: true, price: 3800,
})
export const glassFronts = [
  glass('Кафено стакло',   'kafeno',   '#5a4334', 'kafeno staklo.webp',   'стакло рамка brown exampe.jpeg'),
  glass('Црно стакло',     'crno',     '#1e1f21', 'crno staklo.webp',     'стакло рамка black example.jpeg'),
  glass('Проѕирно стакло', 'prozirno', '#cfd9de', 'prozirno staklo.webp', 'стакло рамка transparent example.jpeg'),
]

export const sinks = [
  { name: 'Arona Black Matt',    code: 'ARONA-BM',   color: '#1c1a1a', image: '/materials/sinks/arona black matt.avif',   dimensions: { length: 760, width: 440, depth: 178 } },
  { name: 'Arona White',         code: 'ARONA-W',    color: '#f4f0ec', image: '/materials/sinks/arona white.avif',         dimensions: { length: 760, width: 440, depth: 178 } },
  { name: 'Edyta Black Matt',    code: 'EDYTA-BM',   color: '#1c1a1a', image: '/materials/sinks/edyta black matt.avif',   dimensions: { length: 790, width: 510, depth: 214 } },
  { name: 'Edyta Dark Beige',    code: 'EDYTA-DB',   color: '#8c7860', image: '/materials/sinks/edyta dark beige.webp',   dimensions: { length: 790, width: 510, depth: 214 } },
  { name: 'Ewelina Black Matt',  code: 'EWEL-BM',    color: '#1c1a1a', image: '/materials/sinks/ewelina black matt.avif', dimensions: { length: 780, width: 500, depth: 203 } },
  { name: 'Ewelina Gray',        code: 'EWEL-GR',    color: '#7a7878', image: '/materials/sinks/ewelina gray.avif',       dimensions: { length: 780, width: 500, depth: 203 } },
  { name: 'Ewelina White',       code: 'EWEL-W',     color: '#f4f0ec', image: '/materials/sinks/ewelina white.avif',      dimensions: { length: 780, width: 500, depth: 203 } },
  { name: 'HD 7550R',            code: 'HD-7550R',   color: '#c9a04a', image: '/materials/sinks/hd 7550r.webp',          dimensions: { length: 750, width: 500, depth: 230 } },
  { name: 'HD 7550R Black',      code: 'HD-7550R-B', color: '#2a2828', image: '/materials/sinks/hd 7550r black.webp',    dimensions: { length: 750, width: 500, depth: 230 } },
  { name: 'Ines Black Matt',     code: 'INES-BM',    color: '#1c1a1a', image: '/materials/sinks/ines black matt.avif',    dimensions: { length: 780, width: 500, depth: 201 } },
  { name: 'Ines Dark Beige',     code: 'INES-DB',    color: '#8c7860', image: '/materials/sinks/ines dark beige.avif',    dimensions: { length: 780, width: 500, depth: 201 } },
  { name: 'Ines Gray Granit',    code: 'INES-GG',    color: '#706868', image: '/materials/sinks/ines gray granit.avif',   dimensions: { length: 780, width: 500, depth: 201 } },
  { name: 'Joanna Black Matt',   code: 'JOAN-BM',    color: '#1c1a1a', image: '/materials/sinks/joanna black matt.avif',  dimensions: { length: 550, width: 460, depth: 196 } },
  { name: 'Lena Black Matt',     code: 'LENA-BM',    color: '#1c1a1a', image: '/materials/sinks/lena black matt.avif',    dimensions: { diameter: 500, depth: 194 } },
  { name: 'Lena Dark Beige',     code: 'LENA-DB',    color: '#8c7860', image: '/materials/sinks/lena dark beige.avif',    dimensions: { diameter: 500, depth: 194 } },
  { name: 'Selena Black Matt',   code: 'SEL-BM',     color: '#1c1a1a', image: '/materials/sinks/selena black matt.avif',  dimensions: { length: 530, width: 500, depth: 204 } },
  { name: 'Selena Gray Granit',  code: 'SEL-GG',     color: '#706868', image: '/materials/sinks/selena gray granit.avif', dimensions: { length: 530, width: 500, depth: 204 } },
  { name: 'Selena White',        code: 'SEL-W',      color: '#f4f0ec', image: '/materials/sinks/selena white.avif',       dimensions: { length: 530, width: 500, depth: 204 } },
  { name: 'Vesta Gray',          code: 'VEST-GR',    color: '#7a7878', image: '/materials/sinks/vesta black matt.avif',   dimensions: { length: 400, width: 500, depth: 192 } },
  { name: 'Vesta Dark Beige',    code: 'VEST-DB',    color: '#8c7860', image: '/materials/sinks/vesta dark beige.avif',   dimensions: { length: 400, width: 500, depth: 192 } },
  { name: 'Vesta White',         code: 'VEST-W',     color: '#f4f0ec', image: '/materials/sinks/vesta white.avif',        dimensions: { length: 400, width: 500, depth: 192 } },
]
// price in denars per model, the same for every colour of it
const SINK_PRICES = { Arona: 8000, Selena: 7490, Edyta: 13800, Ewelina: 10990, HD: 34000, Ines: 9200, Joanna: 10880, Lena: 6850, Vesta: 7490 }
for (const s of sinks) s.price = SINK_PRICES[s.name.split(' ')[0]]

export const faucets = [
  { name: 'Andra Black',  code: 'ANDRA-B',  color: '#1c1a1a', image: '/materials/faucets/andra black.avif',  dimensions: { length: null, width: null, height: null } },
  { name: 'Cami Black',   code: 'CAMI-B',   color: '#1c1a1a', image: '/materials/faucets/cami black.avif',   dimensions: { length: null, width: null, height: null } },
  { name: 'Lola Black',   code: 'LOLA-B',   color: '#1c1a1a', image: '/materials/faucets/lola black.avif',   dimensions: { length: null, width: null, height: null } },
  { name: 'Lola Gray',    code: 'LOLA-GR',  color: '#7a7878', image: '/materials/faucets/lola gray.avif',    dimensions: { length: null, width: null, height: null } },
  { name: 'Lola White',   code: 'LOLA-W',   color: '#f4f0ec', image: '/materials/faucets/lola white.avif',   dimensions: { length: null, width: null, height: null } },
  { name: 'Nemezija Black', code: 'NEMEZIJA-B', color: '#2a2424', image: '/materials/faucets/nemezija black.avif', dimensions: { length: null, width: null, height: null } },
  { name: 'Nemezija Gray',  code: 'NEMEZIJA-GR', color: '#7a7878', image: '/materials/faucets/nemezija gray.avif',  dimensions: { length: null, width: null, height: null } },
  { name: 'Nemezija White', code: 'NEMEZIJA-W',  color: '#f4f0ec', image: '/materials/faucets/nemezija white.avif', dimensions: { length: null, width: null, height: null } },
  { name: 'Solo Beige',   code: 'SOLO-BE',  color: '#c8b898', image: '/materials/faucets/solo beige.avif',   dimensions: { length: null, width: null, height: null } },
  { name: 'Solo Gray',    code: 'SOLO-GR',  color: '#7a7878', image: '/materials/faucets/solo gray.avif',    dimensions: { length: null, width: null, height: null } },
  { name: 'Solo White',   code: 'SOLO-W',   color: '#f4f0ec', image: '/materials/faucets/solo white.avif',   dimensions: { length: null, width: null, height: null } },
]

// price in denars per model, the same for every colour of it
const FAUCET_PRICES = { Andra: 5450, Cami: 4900, Lola: 4150, Nemezija: 4700, Solo: 4150 }
for (const f of faucets) f.price = FAUCET_PRICES[f.name.split(' ')[0]]


// Laminate flooring, one folder per thickness (public/materials/flooring/laminat <mm>mm).
// No product codes yet, so `code` is just the URL key (name + thickness).
// File names are kept exactly as delivered (some have stray spaces).
// `xl` = the XL range (large stone-look planks); the flooring page has an XL filter.
// `chevron` = a chevron decor (the Pruva range): the 3D studio rebuilds the
// pattern from whole pieces of the photo instead of cutting straight planks.
// Measured from each photo, in its pixels: `cw` column width, `h` how far apart
// the piece edges are down a column, and per column [left x, slope, first edge y]
// (an edge runs from (x, y) to (x + cw, y − slope·cw)).
// `pattern` = a decor printed as one continuous pattern (the Defne Coz cubes):
// the studio lays the photo as is, its width covering that many metres.
// `thicknesses` = every thickness a decor is made in (shown as e.g. "8/12 mm"),
// when it comes in more than its folder's one.
const laminate = (mm, name, color, file, example, extra = {}) => {
  const dir = `/materials/flooring/laminat ${mm}mm`
  return {
    name, code: `${name.toLowerCase().replace(/\s+/g, '-')}-${mm}`, urlKeyOnly: true, color,
    textColor: parseInt(color.slice(1, 3), 16) > 140 ? '#3a3a3a' : '#f0f0f0',
    image: `${dir}/${file}`, examples: [`${dir}/${example}`],
    dimensions: { thickness: mm }, thicknesses: [mm],
    ...extra,
  }
}
export const laminates = [
  // 8 mm
  laminate(8, 'Alara Mese', '#a49280', 'ALARA 8mm.jpg', 'ALARA MESE 8mm example.jpg'),
  laminate(8, 'Amazon Oak', '#8d735a', 'AMAZON OAK 8mm.jpg', 'AMAZON OAK 8mm example.webp'),
  laminate(8, 'Antalya Cam', '#d9d2c9', 'ANTALYA CAM 8mm.webp', 'ANTALYA CAM 8mm example.webp'),
  laminate(8, 'Colorado', '#875f47', 'COLORADO 8mm .webp', 'COLORADO 8mm example.webp'),
  laminate(8, 'Elbruz', '#8f8b85', 'ELBRUZ 8mm.webp', 'ELBRUZ 8mm example.webp', { thicknesses: [8, 12] }),
  laminate(8, 'Florida', '#b6aba2', 'FLORIDA 8mm.webp', 'FLORIDA 8mm example.webp'),
  laminate(8, 'Gala Mese', '#dbc8ae', 'GALA MESE 8mm.webp', 'GALA MESE 8mm example.webp'),
  laminate(8, 'Gri Mese', '#d0c7be', 'GRI MESE 8mm.webp', 'GRI MESE 8mm example.webp'),
  laminate(8, 'Kaledonya', '#a69173', 'KALEDONYA 8mm.webp', 'KALEDONYA 8mm example.webp', { thicknesses: [8, 12] }),
  laminate(8, 'Kanyon Mese', '#d4c8be', 'KANYON MESE 8mm.webp', 'KANYON MESE 8mm example.webp'),
  laminate(8, 'Kemer Cam', '#dae0d6', 'KEMER CAM 8mm.webp', 'KEMER CAM 8mm example.webp'),
  laminate(8, 'Labrador', '#b59d81', 'LABRADOR 8mm.webp', 'LABRADOR 8mm example.webp'),
  laminate(8, 'Lena', '#c2b4a4', 'LENA 8mm.webp', 'LENA 8mm example.webp'),
  laminate(8, 'Logan', '#a4988b', 'LOGAN 8mm.webp', 'LOGAN 8mm example.webp'),
  laminate(8, 'Lugano', '#b2a591', 'LUGANO 8mm.webp', 'LUGANO 8mm example.jpg'),
  laminate(8, 'Minori', '#dddbd7', 'MINORI 8mm.webp', 'MINORI 8mm example.webp'),
  laminate(8, 'Natura Mese', '#af8d6d', 'NATURA MESE 8mm.webp', 'NATURA MESE 8mm example.webp'),
  laminate(8, 'Niksar', '#604429', 'NIKSAR 8mm.webp', 'NIKSAR 8mm example.webp'),
  laminate(8, 'Nil Line', '#e5e0da', 'NIL LINE 8mm.webp', 'NIL LINE 8mm example.jpg'),
  laminate(8, 'Olimpos Mese', '#9e7f65', 'OLIMPOS MESE 8mm.webp', 'OLIMPOS MESE 8mm example.webp'),
  laminate(8, 'Padova', '#93755f', 'PADOVA 8mm .webp', 'PADOVA 8mm example.webp'),
  laminate(8, 'Pasifik Cam', '#d7d4d2', 'PASIFIK CAM 8mm.webp', 'PASIFIK CAM 8mm example.webp'),
  laminate(8, 'Patara', '#dfdfe1', 'PATARA 8mm.webp', 'PATARA 8mm example.webp'),
  laminate(8, 'Patricia', '#a48465', 'PATRICIA 8mm.webp', 'PATRICIA 8mm example.webp'),
  laminate(8, 'Porto', '#cbc9c5', 'PORTO 8mm.webp', 'PORTO 8mm example.webp'),
  laminate(8, 'Pruva Ales', '#e7e0e3', 'PRUVA ALES 8mm.webp', 'PRUVA ALES 8mm example.webp', {
    chevron: { cw: 139, h: 92.4, cols: [[136, 0.87, 17.5], [275, -0.87, 18.5], [414, 0.87, 25], [553, -0.87, 33], [692, 0.87, 91], [831, -0.87, 76.5]] },
  }),
  laminate(8, 'Pruva Cenova', '#cfb889', 'PRUVA CENOVA 8mm .jpg', 'PRUVA CENOVA 8mm example.jpg', {
    chevron: { cw: 199.5, h: 133.7, cols: [[0, -0.87, 19.5], [199.5, 0.87, 49], [399, -0.87, 12], [598.5, 0.87, 55.5], [798, -0.87, 7]] },
  }),
  laminate(8, 'Pruva Parima', '#b8aa99', 'PRUVA PARIMA 8mm.jpg', 'PRUVA PARIMA 8mm example.jpg', {
    chevron: { cw: 184, h: 122.4, cols: [[52, -0.87, 94], [236, 0.87, 11], [420, -0.87, 92.5], [604, 0.87, 9], [788, -0.87, 94.5]] },
  }),
  laminate(8, 'Ravello', '#cdcbc2', 'RAVELLO 8mm.webp', 'RAVELLO 8mm example.webp'),
  laminate(8, 'Ren Mese', '#a07b5d', 'REN MESE 8mm.jpg', 'REN MESE 8mm example.jpg'),
  laminate(8, 'Rodos', '#936744', 'RODOS 8mm.webp', 'RODOS 8mm example.webp'),
  laminate(8, 'Sia Mese', '#afa39c', 'SIA MESE 8mm.webp', 'SIA MESE 8mm example.webp'),
  laminate(8, 'Silyon Mese', '#aba391', 'SILYON MESE 8mm.webp', 'SILYON MESE 8mm example.webp'),
  laminate(8, 'Siraz Mese', '#b19f88', 'SIRAZ MESE 8mm.webp', 'SIRAZ MESE 8mm example.webp'),
  laminate(8, 'Sorento', '#c9ad97', 'SORENTO 8mm.webp', 'SORENTO 8mm example.webp'),
  laminate(8, 'Sorento Large', '#c9ad97', 'SORENTO LARGE 8mm.webp', 'SORENTO LARGE 8mm example.webp'),
  laminate(8, 'Talya', '#654328', 'TALYA 8mm.webp', 'TALYA 8mm example.webp'),
  laminate(8, 'Teos', '#b5875f', 'TEOS 8mm.webp', 'TEOS 8mm example.webp'),
  laminate(8, 'Termessos', '#c2a67c', 'TERMESSOS 8mm.webp', 'TERMESSOS 8mm example.webp'),
  laminate(8, 'Tibet', '#b09b87', 'TIBET 8mm.webp', 'TIBET 8mm example.webp'),
  laminate(8, 'Toskana', '#ba996c', 'TOSKANA 8mm.webp', 'TOSKANA 8mm example.webp'),
  laminate(8, 'Trend Mese', '#c6a984', 'TREND MESE 8mm.webp', 'TREND MESE 8mm example.webp'),
  laminate(8, 'Tuna', '#bab9ac', 'TUNA 8mm.webp', 'TUNA 8mm example.webp'),
  laminate(8, 'Ural', '#b3957b', 'URAL 8mm .webp', 'URAL 8mm example.webp', { thicknesses: [8, 12] }),
  laminate(8, 'Volga', '#c9c1b7', 'VOLGA 8mm .webp', 'VOLGA 8mm example.webp'),
  // 10 mm
  laminate(10, 'Casella', '#e3e3e0', 'CASELLA 10mm.webp', 'CASELLA 10mm example.webp'),
  laminate(10, 'Dorino', '#c4b7aa', 'DORINO 10mm.webp', 'DORINO 10mm example.webp'),
  laminate(10, 'Lima', '#96847c', 'LIMA 10mm.webp', 'LIMA 10mm example.webp'),
  laminate(10, 'Malta', '#868782', 'Malta 10mm.webp', 'MALTA 10mm example.webp', { xl: true }),
  laminate(10, 'Mare', '#e1dfda', 'MARE 10mm.webp', 'MARE 10mm example.webp', { xl: true }),
  laminate(10, 'Marine', '#c6c4c2', 'MARINE 10mm.webp', 'MARINE 10mm example .webp', { xl: true }),
  laminate(10, 'Marvel', '#6d6b66', 'MARVEL 10mm .webp', 'MARVEL 10mm example.webp', { xl: true }),
  laminate(10, 'Mimoza', '#be9563', 'MIMOZA 10mm.webp', 'MIMOZA 10mm example.webp'),
  laminate(10, 'Moderna', '#b1906d', 'MODERNA 100mm.webp', 'MODERNA 10mm example.webp'),
  laminate(10, 'Modo', '#886c5c', 'MODO 10mm.webp', 'MODO 10mm exmple.webp'),
  laminate(10, 'Pelemir', '#826345', 'PELEMIR 10mm.webp', 'PELEMI 10mm example.webp'),
  laminate(10, 'Pero', '#764a38', 'PERO 10mm.webp', 'PERO 10mm example.webp'),
  laminate(10, 'Portello', '#774f37', 'PORTELLO 10mm.webp', 'PORTELLO 10mm example.webp'),
  laminate(10, 'Skala', '#b2987e', 'SKALA 10mm.webp', 'SKALA 10mm example.webp'),
  laminate(10, 'Zambak', '#bf9f7a', 'ZAMBAK 10mm.webp', 'ZAMBAK 10mm example.webp'),
  // 12 mm
  laminate(12, 'Altay', '#8a6848', 'ALTAY 12mm .webp', 'ALTAY 12mm example.webp'),
  laminate(12, 'Atlas', '#836d4b', 'ATLAS 12mm.webp', 'ATLAS 12mm example.webp'),
  laminate(12, 'Azor', '#746150', 'AZOR 12mm.jpeg', 'AZOR 12mm example.webp'),
  laminate(12, 'Defne Coz Antracit', '#484d53', 'DEFNE COZ ANTRACIT 8mm 15.08.11.png', 'DEFNE COZ ANTRACIT 8mm example 15.08.11.png', { pattern: 1 }),
  laminate(12, 'Defne Coz Cafe', '#505048', 'DEFNE COZ CAFE 8mm 15.08.11.png', 'DEFNE COZ CAFE 8mm example.png', { pattern: 1 }),
  laminate(12, 'Defne Coz Cream', '#bdb099', 'DEFNE COZ CREAM 8mm.png', 'DEFNE COZ CREAM 8mm example.png', { pattern: 1 }),
  laminate(12, 'Defne Coz Gold', '#9e7f5e', 'DEFNE COZ GOLD 8mm 15.08.11.png', 'DEFNE COZ GOLD 8mm example 15.08.11.png', { pattern: 1 }),
  laminate(12, 'Everest', '#cec8c1', 'EVEREST 12mm.webp', 'EVEREST 12mm example.webp', { thicknesses: [8, 12] }),
  laminate(12, 'Karma', '#80523c', 'KARMA 12mm.webp', 'KARMA 12mm example.webp'),
  laminate(12, 'Logan', '#a5998c', 'LOGAN 12mm.webp', 'LOGAN 12mm example.webp'),
  laminate(12, 'Mantra', '#976c3c', 'MANTRA 12mm.webp', 'MANTRA 12mm example.webp'),
  laminate(12, 'Namaste', '#a78759', 'NAMASTE 12mm.webp', 'NAMASTE 12mm example.webp'),
  laminate(12, 'Nirvana', '#837a70', 'NIRVANA 12mm.webp', 'NIRVANA 12mm example.webp'),
  laminate(12, 'Pamir', '#8c7361', 'PAMIR 12mm.webp', 'PAMIR 12mm example.webp'),
  laminate(12, 'Rosso', '#442b1a', 'ROSSO 12mm.webp', 'ROSSO 12mm example.webp', { thicknesses: [8, 12] }),
  laminate(12, 'Solaro', '#97826a', 'SOLARO 12mm.webp', 'SOLARO 12mm example.webp', { thicknesses: [8, 12] }),
  laminate(12, 'Tibet', '#b29e89', 'TIBET 12mm rotated.webp', 'TIBET 12mm example.webp'),
  laminate(12, 'Toros', '#625b5a', 'TOROS 12mm.webp', 'TOROS 12mm example.webp'),
]

export const materialMeta = {
  countertop: {
    label: 'Countertop',
    description: 'Premium surface materials for your countertops — from sleek quartz to dramatic natural stone effects. Engineered for beauty and long-lasting durability.',
    data: countertops,
  },
  mdf: {
    label: 'MDF Cabinet Fronts',
    description: 'High-quality MDF panels form the visible face of your kitchen. Available in matte and gloss finishes across our full spectrum of colors.',
    data: mdfColors,
  },
  chipboard: {
    label: 'Chipboard Carcass',
    description: 'The structural backbone of your cabinets. Our chipboard selection provides exceptional durability with authentic wood-grain appearances.',
    data: chipboardColors,
  },
  laminate: {
    label: 'Laminate Flooring',
    description: 'Laminate flooring in 8, 10 and 12 mm.',
    data: laminates,
  },
  panels: {
    label: 'Decorative Wall Panels',
    description: 'Slatted wall panels, 2800 × 600 × 9 mm.',
    data: wallPanels,
  },
}
