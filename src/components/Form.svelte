<script>
  import Button from './ui/Button.svelte';
  import * as yup from 'yup';
  const phone = T_PHONE;

  const schema = yup.object({
    name: yup.string().required(),
    email: yup.string().email().required(),
    message: yup.string().required(),
  });

  const emptyErrors = () => ({ name: '', email: '', message: '' });
  let values = $state({ name: '', email: '', message: '' });
  let errors = $state(emptyErrors());

  // Validate one field when it changes or loses focus.
  const validateField = async field => {
    try {
      await schema.validateAt(field, values);
      errors[field] = '';
    } catch (error) {
      errors[field] = error.message;
    }
  };

  const sendToWhatsApp = ({ name, email, message }) => {
    const greeting = `Hola!%0D%0ASoy%20${name.split(' ').join('%20')}`;
    const mail = `mi%20correo%20es%20${email}`;
    const text = `y%20este%20es%20mi%20mensaje:%0D%0A${message.replace(
      /\n/g,
      '%0A',
    )}`;
    const link = `https://${
      window.innerWidth < 801 ? 'api' : 'web'
    }.whatsapp.com/send?phone=${phone}&text=${greeting},%20${mail}%20${text}`;

    if (window.innerWidth < 801) {
      window.location.href = link;
    } else {
      window.open(link, '_blank');
    }
  };

  const handleSubmit = async event => {
    event.preventDefault();
    try {
      await schema.validate(values, { abortEarly: false });
      errors = emptyErrors();
      sendToWhatsApp(values);
      // TODO: Clear form
    } catch (error) {
      errors = emptyErrors();
      for (const { path, message } of error.inner) errors[path] = message;
    }
  };
</script>

<form class="flex flex-col" onsubmit={handleSubmit}>
  <input
    class="contact-input"
    name="name"
    type="text"
    placeholder="Nombre"
    bind:value={values.name}
    onchange={() => validateField('name')}
    onblur={() => validateField('name')}
  />
  {#if errors.name}<small>{errors.name}</small>{/if}
  <input
    class="contact-input"
    name="email"
    type="email"
    placeholder="E-mail"
    bind:value={values.email}
    onchange={() => validateField('email')}
    onblur={() => validateField('email')}
  />
  {#if errors.email}<small>{errors.email}</small>{/if}
  <textarea
    class="pb-12 contact-input-text"
    name="message"
    placeholder="Mensaje"
    bind:value={values.message}
    onchange={() => validateField('message')}
    onblur={() => validateField('message')}></textarea>
  {#if errors.message}<small>{errors.message}</small>{/if}
  <Button text="Contactar" type="submit" />
</form>
