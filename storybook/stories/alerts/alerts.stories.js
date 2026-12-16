import AlertModern from '../../components/alerts/AlertModern.svelte';
import AlertTraditional from '../../components/alerts/AlertTraditional.svelte';
import AlertLeftAccent from '../../components/alerts/AlertLeftAccent.svelte';
import AlertTitled from '../../components/alerts/AlertTitled.svelte';
import AlertSolid from '../../components/alerts/AlertSolid.svelte';
import AlertTopAccentBorder from '../../components/alerts/AlertTopAccentBorder.svelte';
import AlertBanner from '../../components/alerts/AlertBanner.svelte';
import notes from './alerts.stories.md?raw';

export default {
  title: 'Alerts',
  parameters: {
    docs: { description: { component: notes } },
  },
};

export const Modern = {
  render: args => ({ Component: AlertModern, props: args }),
  args: {
    mainText: 'This is not an error!',
    secondaryText: 'This is a working demo, check other alerts as well.',
  },
};

export const Traditional = {
  render: args => ({ Component: AlertTraditional, props: args }),
  args: {
    mainText: 'This is not an error!',
    secondaryText: 'This is a working demo, check other alerts as well.',
  },
};

export const LeftAccentBorder = {
  render: args => ({ Component: AlertLeftAccent, props: args }),
  args: {
    mainText: 'This is not an error!',
    secondaryText: 'This is a working demo, check other alerts as well.',
  },
};

export const Titled = {
  render: args => ({ Component: AlertTitled, props: args }),
  args: {
    mainText: 'This is not an error!',
    secondaryText: 'This is a working demo, check other alerts as well.',
  },
};

export const Solid = {
  render: args => ({ Component: AlertSolid, props: args }),
  args: {
    mainText: 'This is not an error!',
  },
};

export const TopAccentBorder = {
  render: args => ({ Component: AlertTopAccentBorder, props: args }),
  args: {
    mainText: 'This is not an error!',
    secondaryText: 'This is a working demo, check other alerts as well.',
  },
};

export const Banner = {
  render: args => ({ Component: AlertBanner, props: args }),
  args: {
    mainText: 'This is not an error!',
    secondaryText: 'This is a working demo, check other alerts as well.',
  },
};
