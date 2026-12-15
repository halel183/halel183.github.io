import { ActionBar } from '@primer/react';
import { useNavigate } from 'react-router-dom';

function NavBar() {
    const navigate = useNavigate();

  return (
    <ActionBar aria-label="Navigation Bar">
      <ActionBar.Button onClick={() => navigate('/')}>Home</ActionBar.Button>
      <ActionBar.Button onClick={() => navigate('/projects')}>Projects</ActionBar.Button>
      <ActionBar.Button onClick={() => navigate('/resume')}>Resume</ActionBar.Button>
    </ActionBar>
  )
}

export default NavBar;