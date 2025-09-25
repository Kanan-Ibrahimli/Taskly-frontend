import { MenuLinks } from './MenuLinks';
import { MenuTools } from './MenuTools';

import '@/styles/menu.scss';

export function Menu() {
  return (
    <div className="menu">
      <MenuLinks />
      <MenuTools />
    </div>
  );
}
