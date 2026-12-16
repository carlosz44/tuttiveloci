<script>
  import { fade } from 'svelte/transition';
  import { onMount } from 'svelte';
  export let style = '';
  export let src = '';
  export let description = '';
  let visible = false;
  let mounted = false;
  let defaultOverflow = '';

  const open = () => (visible = true);
  const close = () => (visible = false);

  // Close only when the backdrop itself is clicked, not the image.
  const closeOnBackdrop = event => {
    if (event.target === event.currentTarget) close();
  };
  const closeOnEscape = event => {
    if (visible && event.key === 'Escape') close();
  };

  onMount(() => {
    defaultOverflow = document.body.style.overflow;
    mounted = true;
  });

  // Lock page scroll while the lightbox is open.
  $: if (mounted) {
    document.body.style.overflow = visible ? 'hidden' : defaultOverflow;
  }
</script>

<svelte:window on:keydown={closeOnEscape} />

<button type="button" class="static cursor-zoom-in" on:click={open}>
  <slot />
</button>

{#if visible}
  <div
    class="cover"
    role="dialog"
    aria-modal="true"
    aria-label={description || 'Imagen ampliada'}
  >
    <!-- Clicks on the backdrop close the dialog; keyboard users close it with Escape or the × button. -->
    <div
      class="svelte-lightbox-overlay"
      role="presentation"
      {style}
      transition:fade={{ duration: 500 }}
      on:click={closeOnBackdrop}
    >
      <div class="svelte-lightbox">
        <div class="flex justify-end">
          <button
            type="button"
            on:click={close}
            aria-label="Cerrar"
            class="text-white hover:text-gray-400 text-5xl leading-normal tutti-transitions"
          >
            ×
          </button>
        </div>
        <div class="max-h-screen overflow-scroll">
          <img class="overflow-auto" {src} alt={description} />
          <p class="text-center text-white">{description}</p>
        </div>
      </div>
    </div>
  </div>
{/if}

<style>
  .cover {
    position: fixed;
    z-index: 1000000 !important;
    background-color: rgba(43, 39, 45, 0.87);
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    overflow: hidden;
    width: 100%;
    height: 100%;
  }
  .svelte-lightbox-overlay {
    position: relative;
    z-index: 1000001;
    height: 100%;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1rem;
  }
  .svelte-lightbox {
    position: absolute;
    max-width: 90%;
    max-height: 90%;
    z-index: 1000002;
  }
</style>
