import { useEffect, useState } from 'react';

// Height the installed app's window controls cover at the top of the page.
// Zero unless the manifest's window-controls-overlay mode is active.
function useTitlebarInset() {
  const overlay = navigator.windowControlsOverlay;
  const [inset, setInset] = useState(getInset);

  function getInset() {
    return overlay && overlay.visible
      ? overlay.getTitlebarAreaRect().height
      : 0;
  }

  useEffect(() => {
    if (!overlay) return;
    const update = () => setInset(getInset());
    overlay.addEventListener('geometrychange', update);
    update();
    return () => overlay.removeEventListener('geometrychange', update);
  }, []);

  return inset;
}

export default useTitlebarInset;
