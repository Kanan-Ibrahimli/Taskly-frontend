import { FaRegCirclePlay } from 'react-icons/fa6';

import { ButtonIcon } from '@/components/commons/ButtonIcon';

export const VideoLink = () => (
  <ButtonIcon
    to="/"
    Icon={FaRegCirclePlay}
    className="home-page__video-link-container"
    isRight
    title="Watch video"
  />
);
