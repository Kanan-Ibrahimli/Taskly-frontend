import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { FaRegCirclePlay } from 'react-icons/fa6';

import { ButtonIcon } from '@/components/commons/ButtonIcon';
import { ROUTES } from '@/constants/routes';

import '@/styles/home.scss';

import image from '@/assets/image.png';

const Home: FC = () => (
  <main className="home-page">
    <p className="home-page__ai-text">
      Accelerate your teams&apos; work with Atlassian Intelligence (AI) features
      🤖 now available for all Premium and Enterprise!
      <Link to="/" className="home-page__ai-link">
        Learn more.
      </Link>
    </p>

    <section className="home-page__main-content-wrapper">
      <div className="home-page__left-column">
        <h1 className="home-page__title">
          Capture,organize,and tackle your to-dos from anywhere.
        </h1>
        <p className="home-page__subtitle">
          Escape the clutter and chaos-unleash your productivity with Taskly.
        </p>

        <form action="#" className="home-page__form-control">
          <label htmlFor="email" className="home-page__email-label">
            <span className="home-page__email-label-text">Email</span>
            <input
              type="email"
              id="email"
              placeholder="email"
              className="home-page__email-field"
              autoComplete="email"
            />
          </label>
          <button type="submit" className="home-page__signup-button">
            <Link to={ROUTES.REGISTER}>Sign up - it&apos;s free!</Link>
          </button>
        </form>

        <p className="home-page__privacy-text">
          By entering my email, I acknowledge the
          <Link to="/" className="home-page__privacy-link">
            Atlassian Privacy Policy
          </Link>
        </p>

        <ButtonIcon
          to="/"
          Icon={FaRegCirclePlay}
          className="home-page__video-link-container"
          isRight
          title="Watch video"
        />
      </div>

      <div className="home-page__right-column">
        <img
          src={image}
          alt="trello on phone"
          className="home-page__phone-mockup"
        />
      </div>
    </section>
  </main>
);

export default Home;
