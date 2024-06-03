<div id="processes">
    <p id="title2">Prozesse</p>

</div>

<style>
    #processes{
        grid-area: processbar;
        border-color: rgba(190, 190, 190, 1);
        border-width: 1px;
        border-style: solid;
        border-radius: 7px;
        margin: 5px;
        visibility: visible;
        overflow: scroll;
    }
    #title2{
        margin: 9px;
        color: white;
        font-size: large;
    }

</style>

<script lang="ts">
    import { getContext } from 'svelte';
    const data = getContext('ProcessVisibility');

</script>