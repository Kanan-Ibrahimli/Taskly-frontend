import { FaRegCirclePlay } from 'react-icons/fa6';
import { useTranslation } from 'react-i18next';

import { ButtonIcon } from '@/components/commons/ButtonIcon';

export const VideoLink = () => {
  const { t } = useTranslation();

  return (
    <ButtonIcon
      to="/"
      Icon={FaRegCirclePlay}
      className="home-page__video-link-container"
      isRight
      title={t('home.videoWatch')}
    />
  );
};
