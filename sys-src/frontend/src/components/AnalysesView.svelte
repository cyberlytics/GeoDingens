<div id="analyses" class="bg-background-dark">

    {#each analyses as analyse}
        <AnalyseButton
                analyseId = {analyse.id}
                analyseName = {analyse.name}
                buttonColor = {getRandomColor()}
        />
    {/each}

</div>

<style>
    #analyses {
        grid-area: analysebar;
        border-color: rgba(190, 190, 190, 1);
        border-width: 1px;
        border-style: solid;
        border-radius: 7px;
    }

</style>

<script lang="ts">

    import {popupView} from "../stores";
    import AnalyseButton from "./AnalyseButton.svelte";

    const url: string = "http://localhost:3000/";

    let analyses: { id: string; name: string }[] = [
        { id: "test01", name: "Test" },
        { id: "test02", name: "Test2" }
    ];
    //create random rgb color as button Color
    function getRandomColor(): string {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
    }



    // update analyse bar - all analyses will be shown as a icon
    const getAnalyses =  async () => {
        const response =  await fetch(url+"/analyse/all")
        if (response.status === 200) {
            analyses = await response.json();
        } else {
            throw new Error(`Fehler beim Abrufen der Analysedaten: ${response.status}`);
        }

    };





</script>