import React, { useEffect, useState } from 'react';
import styled from 'styled-components';

// Without allow-top-navigation a framed page cannot replace the desktop.
const SANDBOX = [
  'allow-downloads',
  'allow-forms',
  'allow-modals',
  'allow-popups',
  'allow-popups-to-escape-sandbox',
  'allow-same-origin',
  'allow-scripts',
].join(' ');

function Page({ url, isFocus, trusted, onLoad, className }) {
  const [isMouseDown, setIsMouseDown] = useState(false);
  useEffect(() => {
    const down = () => setIsMouseDown(true);
    const up = () => setIsMouseDown(false);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    return () => {
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
    };
  }, []);
  return (
    <iframe
      className={className}
      // A frame swallows mouse events, so let them through while the window
      // is in the background (click to focus) or being dragged or resized.
      style={{ pointerEvents: isFocus && !isMouseDown ? 'auto' : 'none' }}
      src={url}
      title={url}
      sandbox={SANDBOX}
      allow={trusted ? 'clipboard-read; clipboard-write' : undefined}
      onLoad={onLoad}
    />
  );
}

export default styled(Page)`
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  background: white;
`;
