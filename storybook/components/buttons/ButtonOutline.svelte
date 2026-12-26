<script>
  /**
   * @typedef {Object} Props
   * @property {string} [text]
   */

  /** @type {Props} */
  let { text = '' } = $props();
</script>

<button class="btn-outline btn-outline-color">{text}</button>

<style>
  @reference '../../css/utils.css';

  .btn-outline {
    @apply font-semibold py-2 px-4;
  }

  .btn-outline-color {
    @apply bg-transparent text-blue-700 border border-blue-500 rounded-sm;
  }

  .btn-outline-color:hover {
    @apply bg-blue-500 text-white border-transparent;
  }
</style>
