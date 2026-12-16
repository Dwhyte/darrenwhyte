interface Logo {
  name: string
  url?: string
  image?: string
  dark?: string
  height?: number
  width?: number
  invert?: boolean
}
export const logos: Logo[] = [
  { name: 'Evie', url: 'https://hievie.app/' },
  { name: 'Sema4.ai', url: 'https://sema4.ai/', image: 'sema4.svg', height: 32, width: 166, invert: true },
  { name: 'gen.video' },
  {
    name: 'PartnrUp',
    url: 'https://partnrup.ai/',
    image: 'partnrup.png',
    dark: 'partnrup-dark.png',
    height: 42,
    width: 168,
  },
  {
    name: 'Gray Television',
    url: 'https://graymedia.com/',
    image: 'gray-television.svg',
    height: 68,
    width: 138,
  },
  { name: 'Med Tech Worldwide' },
  {
    name: 'James Ross Interactive',
    url: 'https://jamesrossadvertising.com/',
    image: 'james-ross.svg',
    height: 48,
    width: 171,
    invert: true,
  },
  { name: 'Nebular Agency' },
  { name: 'Edulence' },
]
