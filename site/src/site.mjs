// Site-wide settings passed to outback.
export const site = {
  siteName: 'Notebook',
  // the drop of water on glass everywhere (outback's client/sessile.js), as on the blog
  cursor: { wobble: 0.75, drag: 0.55, speed: 2, liquid: { fluid: 'everywhere', range: 90 } },
  preview: { image: '/og.png', siteName: 'Notebook' },   // link previews (og.png is 1200×630)
  icon: { svg: '/favicon.svg', png: '/apple-touch-icon.png' },   // the N, in Playfair Display
  contents: { numbers: 'right' },               // 'left' (1.1 Title) or 'right' (Title ...... 1.1)
  measure: { text: '45rem', wide: '920px' },   // notes read a little wider than the blog's 41rem
  math: {
    font: 'stix2',            // MathJax 4 math font, matched to Source Serif 4
    macros: {                 // carried over from the old site
      R: '\\mathbb{R}', part: '\\partial', empty: '\\emptyset',
      lang: '\\langle', rang: '\\rangle', sub: '\\subset', and: '\\vee',
    },
  },
};
