import { HeartIcon, StarIcon } from '@phosphor-icons/react';

import { favouriteStyle } from '@/mastodon/initial_state';

export const LikeIcon = favouriteStyle ? StarIcon : HeartIcon;
