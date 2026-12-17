import FormsCustomSelect from '../../components/forms/FormsCustomSelect.svelte';
import FormsPassword from '../../components/forms/FormsPassword.svelte';
import FormsError from '../../components/forms/FormsError.svelte';
import notes from './forms.stories.md?raw';

export default {
  title: 'Forms',
  parameters: {
    docs: { description: { component: notes } },
  },
};

export const CustomSelect = {
  render: args => ({ Component: FormsCustomSelect, props: args }),
  args: {
    options: ['Hello', 'Again', 'Now', 'Check', 'This', 'Out'],
  },
};

export const Password = {
  render: args => ({ Component: FormsPassword, props: args }),
  args: {
    title: 'Write your Password',
    desc: "Make it as long and as crazy as you'd like",
  },
};

export const InputError = {
  render: args => ({ Component: FormsError, props: args }),
  args: {
    title: 'Full Name',
    placeholder: 'eg. Sane Jane',
    errorMessage: 'This is your red error message',
  },
};
