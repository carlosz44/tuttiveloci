<script>
  /**
   * @typedef {Object} Props
   * @property {string} [title]
   * @property {string} [placeholder]
   * @property {string} [errorMessage]
   */

  /** @type {Props} */
  let { title = '', placeholder = '', errorMessage = '' } = $props();
</script>

<div class="w-full md:w-1/2 px-3 mb-6 md:mb-0">
  <label
    class="block uppercase tracking-wide text-gray-700 text-xs font-bold
        mb-2"
    for="grid-first-name"
  >
    {title}
  </label>
  <input
    class="appearance-none block w-full bg-gray-200 text-gray-700 border
        border-red-500 rounded-sm py-3 px-4 mb-3 leading-tight focus:outline-hidden
        focus:bg-white"
    id="grid-first-name"
    type="text"
    {placeholder}
  />
  <p class="text-red-500 text-xs italic">{errorMessage}</p>
</div>
