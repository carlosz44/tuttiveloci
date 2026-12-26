<script>
  /**
   * @typedef {Object} Props
   * @property {string} [text]
   */

  /** @type {Props} */
  let { text = '' } = $props();
</script>

<button
  class="bg-blue-500 text-white font-bold py-2 px-4 rounded-sm opacity-50
    cursor-not-allowed"
>
  {text}
</button>
