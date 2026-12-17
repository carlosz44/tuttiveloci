import { fn } from 'storybook/test';
import ButtonSimple from '../../components/buttons/ButtonSimple.svelte';
import ButtonPill from '../../components/buttons/ButtonPill.svelte';
import ButtonOutline from '../../components/buttons/ButtonOutline.svelte';
import ButtonBordered from '../../components/buttons/ButtonBordered.svelte';
import ButtonDisabled from '../../components/buttons/ButtonDisabled.svelte';
import Button3D from '../../components/buttons/Button3D.svelte';
import ButtonElevated from '../../components/buttons/ButtonElevated.svelte';
import ButtonGroups from '../../components/buttons/ButtonGroups.svelte';
import ButtonIcon from '../../components/buttons/ButtonIcon.svelte';
import notes from './buttons.stories.md?raw';

export default {
  title: 'Buttons',
  parameters: {
    docs: { description: { component: notes } },
  },
};

export const Simple = {
  render: args => ({ Component: ButtonSimple, props: args }),
  args: {
    text: 'Button',
    onCustomEvent: fn(),
  },
};

export const PillButton = {
  render: args => ({ Component: ButtonPill, props: args }),
  args: {
    text: 'Button',
  },
};

export const OutlineButton = {
  render: args => ({ Component: ButtonOutline, props: args }),
  args: {
    text: 'Button',
  },
};

export const BorderedButton = {
  render: args => ({ Component: ButtonBordered, props: args }),
  args: {
    text: 'Button',
  },
};

export const DisabledButton = {
  render: args => ({ Component: ButtonDisabled, props: args }),
  args: {
    text: 'Button',
  },
};

export const ThreeDButton = {
  name: '3D Button',
  render: args => ({ Component: Button3D, props: args }),
  args: {
    text: 'Button',
  },
};

export const ElevatedButton = {
  render: args => ({ Component: ButtonElevated, props: args }),
  args: {
    text: 'Button',
  },
};

export const Groups = {
  name: 'Button Groups',
  render: args => ({ Component: ButtonGroups, props: args }),
  args: {
    prev: 'Prev',
    next: 'Next',
  },
};

export const Icon = {
  name: 'Button Icon',
  render: args => ({ Component: ButtonIcon, props: args }),
  args: {
    text: 'Download',
  },
};
