import { defineMessages } from 'react-intl';

import { favouriteStyle } from '@/mastodon/initial_state';

import type { LocaleData } from './global_locale';

const ID_PREFIX = 'favourite_style.';

// "Favourite" wording for the messages the UI words as "Like". Each ID is the
// ID of the message to replace, prefixed with `favourite_style.`. They are
// defined here only so that i18n:extract picks them up, and are never rendered
// directly.
const messages = defineMessages({
  statusLike: {
    id: 'favourite_style.status.like',
    defaultMessage: 'Favorite',
  },
  statusUnlike: {
    id: 'favourite_style.status.unlike',
    defaultMessage: 'Remove from favorites',
  },
  statusLikesCount: {
    id: 'favourite_style.status.likes_count',
    defaultMessage:
      '{count, plural, one {{counter} favorite} other {{counter} favorites}}',
  },
  statusLikesTitle: {
    id: 'favourite_style.status.likes_title',
    defaultMessage: 'Favorited by',
  },
  notificationLike: {
    id: 'favourite_style.notification.like',
    defaultMessage: '{name} favorited your post',
  },
  notificationLikeNameAndOthersWithLink: {
    id: 'favourite_style.notification.like.name_and_others_with_link',
    defaultMessage:
      '{name} and <a>{count, plural, one {# other} other {# others}}</a> favorited your post',
  },
  notificationLikeMessage: {
    id: 'favourite_style.notification.like_message',
    defaultMessage: '{name} favorited your message',
  },
  notificationLikeMessageNameAndOthersWithLink: {
    id: 'favourite_style.notification.like_message.name_and_others_with_link',
    defaultMessage:
      '{name} and <a>{count, plural, one {# other} other {# others}}</a> favorited your message',
  },
  notificationsColumnSettingsFavourite: {
    id: 'favourite_style.notifications.column_settings.favourite',
    defaultMessage: 'Favorites:',
  },
  notificationsFilterFavourites: {
    id: 'favourite_style.notifications.filter.favourites',
    defaultMessage: 'Favorites',
  },
  navigationBarLikedPosts: {
    id: 'favourite_style.navigation_bar.liked_posts',
    defaultMessage: 'Favorites',
  },
  emptyColumnLikes: {
    id: 'favourite_style.empty_column.likes',
    defaultMessage:
      'No one has favorited this post yet. When someone does, they will show up here.',
  },
  emptyColumnLikedPosts: {
    id: 'favourite_style.empty_column.liked_posts',
    defaultMessage:
      "You don't have any favorite posts yet. When you favorite one, it will show up here.",
  },
  keyboardShortcutsLike: {
    id: 'favourite_style.keyboard_shortcuts.like',
    defaultMessage: 'Favorite post',
  },
  keyboardShortcutsLikedPosts: {
    id: 'favourite_style.keyboard_shortcuts.liked_posts',
    defaultMessage: 'Open favorites',
  },
  annualReportSummaryHighlightedPostLikeCount: {
    id: 'favourite_style.annual_report.summary.highlighted_post.like_count',
    defaultMessage:
      'This post was favorited {count, plural, one {once} other {# times}}.',
  },
  confirmationsRedraftMessage: {
    id: 'favourite_style.confirmations.redraft.message',
    defaultMessage:
      'Are you sure you want to delete this post and re-draft it? Favorites and boosts will be lost, and replies to the original post will be orphaned.',
  },
});

export const favouriteStyleOverrides = Object.values(messages).map(
  ({ id }) => ({ id, targetId: id.slice(ID_PREFIX.length) }),
);

// Locales without the `favourite_style.*` messages keep their own wording,
// rather than mixing in English.
export function applyFavouriteStyle(
  localeMessages: LocaleData['messages'],
): LocaleData['messages'] {
  if (!favouriteStyle) return localeMessages;

  const result = { ...localeMessages };

  for (const { id, targetId } of favouriteStyleOverrides) {
    const message = localeMessages[id];

    if (message) result[targetId] = message;
  }

  return result;
}
