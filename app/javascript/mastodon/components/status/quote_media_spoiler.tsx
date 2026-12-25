import { useCallback, useState } from 'react';

import { FormattedMessage } from 'react-intl';

import { EyeSlashIcon } from '@phosphor-icons/react';

import { useToggle } from '@/mastodon/hooks/useToggle';
import { displayMedia } from '@/mastodon/initial_state';

import { Button, IconButton } from '../button';

import classes from './quote_media_spoiler.module.scss';

/**
 * Whether the media of a quoted post is concealed, following the same
 * `display_media` rules as the attachments of a regular post, and the
 * buttons to reveal it and to conceal it again.
 * Only media that starts concealed can be concealed again, so quotes of
 * non-sensitive media look the same as before.
 */
export function useQuoteMediaSpoiler(statusSensitive: boolean) {
  const [concealedByDefault] = useState(
    () =>
      displayMedia !== 'show_all' &&
      (displayMedia === 'hide_all' || statusSensitive),
  );
  const [concealed, { onTrue: onConceal, onFalse: onReveal }] =
    useToggle(concealedByDefault);

  let controls: React.ReactNode = null;
  if (concealed) {
    controls = <RevealOverlay onReveal={onReveal} />;
  } else if (concealedByDefault) {
    controls = <ConcealButton onConceal={onConceal} />;
  }

  return { concealed, controls };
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

const ConcealButton: React.FC<{ onConceal: () => void }> = ({ onConceal }) => {
  // Keep the click from opening the quoted post or the notification.
  const handleClick = useCallback(
    (event: React.MouseEvent) => {
      event.preventDefault();
      event.stopPropagation();
      onConceal();
    },
    [onConceal],
  );

  return (
    <IconButton
      icon={EyeSlashIcon}
      className={classes.concealButton}
      color='media'
      size='xs'
      expandHitArea={3}
      data-color-scheme='dark'
      onClick={handleClick}
    >
      <FormattedMessage id='media_gallery.hide' defaultMessage='Hide' />
    </IconButton>
  );
};
