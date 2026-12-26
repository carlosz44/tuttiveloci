<script>
  /**
   * @typedef {Object} Props
   * @property {string} [mainText]
   * @property {string} [secondaryText]
   */

  /** @type {Props} */
  let { mainText = '', secondaryText = '' } = $props();
</script>

<div
  class="bg-blue-100 border-t border-b border-blue-500 text-blue-700 px-4 py-3"
  role="alert"
>
  <p class="font-bold">{mainText}</p>
  <p class="text-sm">{secondaryText}</p>
</div>
