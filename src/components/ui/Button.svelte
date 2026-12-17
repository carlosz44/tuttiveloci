<script>
  export let text = '';
  export let type;
</script>

<button class="btn-outline btn-outline-color" {type}>{text}</button>

<style>
  @reference '../../utils.css';

  .btn-outline {
    @apply py-4 px-16 font-open transition duration-500;
  }

  .btn-outline-color {
    @apply bg-tutti-orange text-white rounded-full;
  }

  .btn-outline-color:hover {
    @apply bg-tutti-red;
  }
</style>
