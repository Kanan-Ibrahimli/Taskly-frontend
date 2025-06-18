import { Link } from 'react-router-dom';
import image from '@/assets/image.png';
import '@/styles/home.scss';
import { FaRegCirclePlay } from 'react-icons/fa6';

function Home() {
  return (
    <div className="home-page">
      <section className="home-page__ai-banner">
        <p className="home-page__ai-text">
          Accelerate your teams&apos; work with Atlassian Intelligence (AI)
          features 🤖 now available for all Premium and Enterprise!
          <Link to="/" className="home-page__ai-link">
            Learn more.
          </Link>
        </p>
      </section>

      <section className="home-page__main-content-wrapper">
        <div className="home-page__left-column">
          <h1 className="home-page__title">
            Capture,organize,and tackle your to-dos from anywhere.
          </h1>
          <p className="home-page__subtitle">
            Escape the clutter and chaos-unleash your productivity with Trello.
          </p>

          <form action="#" className="home-page__form-control">
            <input
              type="email"
              name="email"
              placeholder="email"
              className="home-page__email-field"
            />
            <button type="submit" className="home-page__signup-button">
              Sign up - it&apos;s free!
            </button>
          </form>

          <p className="home-page__privacy-text">
            By entering my email, I acknowledge the
            <Link to="/" className="home-page__privacy-link">
              Atlassian Privacy Policy
            </Link>
          </p>

          <div className="home-page__video-link-container">
            <Link to="/" className="home-page__video-link">
              Watch video
            </Link>
            <FaRegCirclePlay className="home-play-icon" />
          </div>
        </div>

        <div className="home-page__right-column">
          <div className="home-page__phone-mockup">
            <img src={image} alt="trello on phone" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
