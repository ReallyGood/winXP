import React from 'react';

// Downstream products configure the browser through <WinXP browser={...} />:
// { favorites: [{ title, url }] }
export default React.createContext({ favorites: [] });
