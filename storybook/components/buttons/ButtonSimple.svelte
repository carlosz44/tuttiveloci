<script>
  /**
   * @typedef {Object} Props
   * @property {string} [text]
   * @property {any} [onCustomEvent]
   */

  /** @type {Props} */
  let { text = '', onCustomEvent = () => {} } = $props();
</script>

<button
  class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-sm"
  onclick={onCustomEvent}
>
  {text}
</button>
