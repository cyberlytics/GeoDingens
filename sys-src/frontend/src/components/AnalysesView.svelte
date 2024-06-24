<div id="analyses" class="bg-background-dark" >
    <button id="densityButton" class="material-symbols-outlined rounded-full">density_medium</button>
    {#each $analyses as analyse}
        <AnalyseButton on:dataImport={() => { dispatch('dataChange') }}
                analyseButtonId= {analyse.id}
                analyseName = {analyse.name}
                buttonColor = {getRandomColor()}
        />
    {/each}
    <button id="addAnalyse" class="material-symbols-outlined rounded-full" on:click={importData}>add</button>
</div>

<style>
    #analyses {
        grid-area: analysebar;
        border-color: rgba(190, 190, 190, 1);
        border-width: 1px;
        border-style: solid;
        border-radius: 7px;
    }
     #densityButton{
         width: 40px;
         height: 40px;
         float: left;
         margin: 10%;

     }
    #addAnalyse{
        width: 40px;
        height: 40px;
        vertical-align: bottom;
        float: left;
        margin: 10%;
        ;
    }
</style>

<script lang="ts">
    import {analyses, currentAnalysisId, popupView} from "../stores";
    import AnalyseButton from "./AnalyseButton.svelte";
    import {GeoJsonObject} from "geojson";
    import {createEventDispatcher} from "svelte";
    export let data :GeoJsonObject;

    const dispatch = createEventDispatcher();

    const url: string = "http://localhost:3000/";
    //create random rgb color as button Color
    function getRandomColor(): string {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
    }

    //update analyse bar - all analyses will be shown as a icon
    $:{
        data;
        console.log("Fetch of all analyses")
        console.log($currentAnalysisId)
        fetch('http://localhost:3000/analyse/all', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }).then(res => {
            // check result
            if (res.ok) {
                res.json().then((result) => {
                    console.log(result)
                    analyses.set(result);
                });
            } else {
                console.log(res.body)
            }
        }).catch(error => {
            console.log("Could not reach server.")
        });
    }
    //open import dialog via analyse bar
    const importData = () => {
        popupView.set('importPopup')
    };








</script>