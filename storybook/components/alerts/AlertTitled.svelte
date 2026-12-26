<script>
  /**
   * @typedef {Object} Props
   * @property {string} [mainText]
   * @property {string} [secondaryText]
   */

  /** @type {Props} */
  let { mainText = '', secondaryText = '' } = $props();
</script>

<div role="alert">
  <div class="bg-red-500 text-white font-bold rounded-t-sm px-4 py-2">
    {mainText}
  </div>
  <div
    class="border border-t-0 border-red-400 rounded-b-sm bg-red-100 px-4 py-3
        text-red-700"
  >
    <p>{secondaryText}</p>
  </div>
</div>
