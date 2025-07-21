import { LogoutButton } from '@/components/buttons/LogoutButton';
import { type FC } from 'react';

const Content: FC = () => (
  <div>
    <h1>Protected Content</h1>
    <LogoutButton />
  </div>
);

export default Content;
