<div id="analyses">
    <button type="button" id="button2" on:click={addAnalyse}>Import</button>
</div>

<style>
    #analyses {
        grid-area: analysebar;
        border-color: rgba(190, 190, 190, 1);
        border-width: 1px;
        border-style: solid;
        border-radius: 7px;
        margin: 5px;
    }
</style>

<script lang="ts">
    const url: string = "http://localhost:3000/";
    const addAnalyse = () => {
        //fetch(url+"analyse/add")
    };
</script>