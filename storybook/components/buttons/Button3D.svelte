<script>
  /**
   * @typedef {Object} Props
   * @property {string} [text]
   */

  /** @type {Props} */
  let { text = '' } = $props();
</script>

<button
  class="bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-4
    border-b-4 border-blue-700 hover:border-blue-500 rounded-sm"
>
  {text}
</button>
