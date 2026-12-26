<script>
  /**
   * @typedef {Object} Props
   * @property {string} [prev]
   * @property {string} [next]
   */

  /** @type {Props} */
  let { prev = 'Prev', next = 'Next' } = $props();
</script>

<div class="inline-flex">
  <button
    class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4
        rounded-l-sm"
  >
    {prev}
  </button>
  <button
    class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4
        rounded-r-sm"
  >
    {next}
  </button>
</div>
