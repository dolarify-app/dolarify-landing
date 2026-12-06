export interface StoreReview {
  author: string;
  date: string;
  rating: number;
  text: string;
}

export const googlePlayReviewsUrl =
  'https://play.google.com/store/apps/details?id=ve.lyonincode.dolarify&hl=es_VE';

export const googlePlayRating = {
  score: 4.9,
  count: 13,
} as const;

/**
 * Real reviews published on the Dolarify Google Play listing, copied verbatim
 * (including the original spelling) on 2026-12-06.
 */
export const googlePlayReviews: StoreReview[] = [
  {
    author: 'Alejandro Duarte',
    date: '12 de mayo de 2026',
    rating: 5,
    text: 'Muy facil de usar. La parte de presupuesto lo veo innvador, me ha funcionado muy bien. Recomendada',
  },
  {
    author: 'Carmelo Jesus Naim Arcoiza',
    date: '13 de julio de 2026',
    rating: 5,
    text: 'Tremenda App la uso todo el tiempo',
  },
  {
    author: 'Cristian Nazareth Moya Centeno',
    date: '24 de mayo de 2026',
    rating: 5,
    text: 'Muy buenas tardes amigo está App está súper me gustó muchas felicidades',
  },
  {
    author: 'Mairim Leal',
    date: '9 de junio de 2026',
    rating: 5,
    text: 'Super útil 🎉',
  },
];
