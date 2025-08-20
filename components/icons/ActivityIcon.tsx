
import React from 'react';
import { Icon } from './Icon';

export const ActivityIcon: React.FC<{className?: string}> = ({ className }) => (
    <Icon className={className}>
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </Icon>
);
