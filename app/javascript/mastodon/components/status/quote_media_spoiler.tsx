import { useCallback } from 'react';

import { FormattedMessage } from 'react-intl';

import { useToggle } from '@/mastodon/hooks/useToggle';
import { displayMedia } from '@/mastodon/initial_state';

import { Button } from '../button';

import classes from './quote_media_spoiler.module.scss';

/**
 * Whether the media of a quoted post is concealed, following the same
 * `display_media` rules as the attachments of a regular post, and the
 * button to reveal it.
 */
export function useQuoteMediaSpoiler(statusSensitive: boolean) {
  const [concealed, { onFalse: onReveal }] = useToggle(
    () =>
      displayMedia !== 'show_all' &&
      (displayMedia === 'hide_all' || statusSensitive),
  );

  return {
    concealed,
    controls: concealed ? <RevealOverlay onReveal={onReveal} /> : null,
  };
}

const RevealOverlay: React.FC<{ onReveal: () => void }> = ({ onReveal }) => {
  // Keep the click from opening the quoted post or the notification.
  const handleClick = useCallback(
    (event: React.MouseEvent) => {
      event.preventDefault();
      event.stopPropagation();
      onReveal();
    },
    [onReveal],
  );

  return (
    // The whole overlay reveals the media on click. Keyboard users reach
    // the button below, whose click bubbles up to this handler.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
    <div
      className={classes.overlay}
      data-color-scheme='dark'
      onClick={handleClick}
    >
      <Button color='media' size='sm'>
        <FormattedMessage
          id='content_warning.media.show_short'
          defaultMessage='Show media'
        />
      </Button>
    </div>
  );
};
