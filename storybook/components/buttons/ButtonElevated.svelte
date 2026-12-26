<script>
  /**
   * @typedef {Object} Props
   * @property {string} [text]
   */

  /** @type {Props} */
  let { text = '' } = $props();
</script>

<button
  class="bg-white hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4
    border border-gray-400 rounded-sm shadow-sm"
>
  {text}
</button>
