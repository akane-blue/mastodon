import { focusComposerOnN } from '@/mastodon/initial_state';
import {
  getComposerTextarea,
  minimizeComposerToggle,
  requestComposerFocus,
} from '@/mastodon/reducers/slices/composer';
import { createAppThunk } from '@/mastodon/store/typed_functions';

/**
 * Whether the `n` hotkey focuses the composer textarea instead of toggling
 * the floating composer between shown and minimized (`web.mod_focus_composer_on_n`).
 */
export const isFocusComposerOnN = !!focusComposerOnN;

/**
 * Focuses the composer textarea, keeping the current draft.
 *
 * Unlike `openNewComposer` (Alt+N), this neither clears the draft nor asks to
 * discard it. When the textarea is already on screen, such as the sidebar
 * composer, only the focus is moved, so the floating composer does not open
 * behind it. Otherwise the floating composer is shown first, and the textarea
 * takes the focus once it is mounted.
 */
export const focusComposer = createAppThunk((_arg, { dispatch, getState }) => {
  const { displayState } = getState().composer;

  const shouldShow =
    displayState === 'minimized' ||
    (displayState === 'hidden' && !getComposerTextarea());

  // Toggling from either state shows the floating composer
  if (shouldShow) {
    dispatch(minimizeComposerToggle());
  }

  dispatch(requestComposerFocus());
});
