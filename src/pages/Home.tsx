import type { FC } from 'react';

import { AiBanner } from '@/components/home/AiBanner';
import { HeroTitle } from '@/components/home/HeroTitle';
import { VideoLink } from '@/components/home/VideoLink';
import { SignupForm } from '@/components/home/SignupForm';
import { PrivacyText } from '@/components/home/PrivacyText';
import { PhoneMockup } from '@/components/home/PhoneMockup';


import '@/styles/home.scss';

const Home: FC = () => (
  <main className="home-page">
    <AiBanner />

    <section className="home-page__main-content-wrapper">
      <div className="home-page__left-column">
        <HeroTitle />

        <SignupForm />

        <PrivacyText />

        <VideoLink />
      </div>

      <div className="home-page__right-column">
        <PhoneMockup />
      </div>
    </section>
  </main>
);

export default Home;
