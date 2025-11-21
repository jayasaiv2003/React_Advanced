import React from 'react';
import Navbarprotected from '../components/Navbar-protected/Navbarprotected';

const ProtectedLayout = () => {
  return (
    <div>
      <Navbarprotected />
      <div style={{ display: 'flex', flexDirection: 'row' }}>
        {/* Add your protected content here */}
      </div>
    </div>
  );
};

export default ProtectedLayout;
