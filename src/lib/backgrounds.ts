import antartica1 from '../assets/background_images/antartica1.jpg'
import antartica2 from '../assets/background_images/antartica2.jpg'
import antartica3 from '../assets/background_images/antartica3.jpg'

export type HomeBackground = {
  id: string
  title: string
  src: string
  alt: string
  credit: string
  creditUrl: string
}

export const homeBackgrounds: HomeBackground[] = [
  {
    id: 'antartica-1',
    title: 'Snow-covered Antarctic mountain',
    src: antartica1,
    alt: 'Snow-covered mountain above an Antarctic landscape',
    credit: 'Photo by Pixabay from Pexels',
    creditUrl: 'https://www.pexels.com/photo/mountain-covered-white-snow-48178/',
  },
  {
    id: 'antartica-2',
    title: 'Iceberg and snowy mountain',
    src: antartica2,
    alt: 'Antarctic iceberg and snowy mountain landscape',
    credit: 'Photo by Jan Tang from Pexels',
    creditUrl: 'https://www.pexels.com/photo/antarctic-iceberg-and-snowy-mountain-landscape-35686415/',
  },
  {
    id: 'antartica-3',
    title: 'Snow-covered valley by the sea',
    src: antartica3,
    alt: 'Snow-covered valley beside the sea in Antarctica',
    credit: 'Photo by Hugo Sykes from Pexels',
    creditUrl: 'https://www.pexels.com/photo/valley-by-the-sea-covered-with-snow-20558243/',
  },
]
