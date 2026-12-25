import en from './en.json';
import {
  applyFavouriteStyle,
  favouriteStyleOverrides,
} from './favourite_style';
import ja from './ja.json';

const initialState = vi.hoisted(() => ({ favouriteStyle: true }));

vi.mock('@/mastodon/initial_state', () => initialState);

describe('favourite style messages', () => {
  // Upstream may rename or remove the "Like" messages. The override would then
  // silently stop working, so make it fail here instead.
  test.each(favouriteStyleOverrides)(
    '$targetId still exists in en.json',
    ({ targetId }) => {
      expect(en).toHaveProperty([targetId]);
    },
  );

  test.each(favouriteStyleOverrides)(
    '$id is translated in en.json and ja.json',
    ({ id }) => {
      expect(en).toHaveProperty([id]);
      expect(ja).toHaveProperty([id]);
    },
  );
});

describe('applyFavouriteStyle', () => {
  afterEach(() => {
    initialState.favouriteStyle = true;
  });

  test('replaces the "Like" wording', () => {
    expect(applyFavouriteStyle(ja)['status.like']).toBe('お気に入り');
  });

  test('keeps the wording of locales without the messages', () => {
    const messages = { 'status.like': 'Gefällt mir' };

    expect(applyFavouriteStyle(messages)).toEqual(messages);
  });

  test('does nothing when the setting is off', () => {
    initialState.favouriteStyle = false;

    expect(applyFavouriteStyle(ja)).toBe(ja);
  });
});
