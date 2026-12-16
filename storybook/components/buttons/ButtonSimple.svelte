<script>
    export let text = '';
    export let onCustomEvent = () => {};
</script>

<button
    class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-sm"
    on:click={onCustomEvent}>
    {text}
</button>
