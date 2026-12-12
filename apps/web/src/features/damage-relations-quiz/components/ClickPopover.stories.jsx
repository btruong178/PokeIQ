/** @file Inspect the click-activated help popover. */
import { ClickPopover } from './QuizPopover.jsx';

export default {
    title: 'Utilities/ClickPopover',
    component: ClickPopover,
    parameters: { layout: 'centered' },
};

export const TypeMultiplier = {
    args: { header: 'Damage multiplier', text: 'A double weakness takes 4× damage.' },
};
