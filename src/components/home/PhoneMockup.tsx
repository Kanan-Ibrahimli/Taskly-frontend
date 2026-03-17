import type { FC } from 'react';

import image from '@/assets/image.png';

export const PhoneMockup: FC = () => (
  <img src={image} alt="trello on phone" className="home-page__phone-mockup" />
);
