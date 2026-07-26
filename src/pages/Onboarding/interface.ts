import React from 'react';

import type { User } from '~/typings/user';

export type { User };

export type ContextType = { user: User; setUser: React.Dispatch<React.SetStateAction<User>> };
