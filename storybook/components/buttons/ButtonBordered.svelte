<script>
  /**
   * @typedef {Object} Props
   * @property {string} [text]
   */

  /** @type {Props} */
  let { text = '' } = $props();
</script>

<button
  class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 border
    border-blue-700 rounded-sm"
>
  {text}
</button>
