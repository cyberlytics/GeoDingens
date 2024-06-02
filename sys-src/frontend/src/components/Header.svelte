<div id="header1">
    <div id="title1" style="align-content: center">
        {title}
    </div>
    <button type="button"  id="button1" on:click={exportData}>Export</button>
    <button type="button" id="button2" on:click={importData}>Import</button>
</div>
{#if popupopen}
    <ImportPopupView/>
{/if}

<style>
    #header1{
        display: grid;
        grid-template-columns: auto 8% 8%;
        grid-template-areas:
            "title1 button1 button2";
        grid-area: header1;
        color: rgba(255, 255, 255, 1);
        background-color: rgba(27, 27, 27, 1);
        border-color: rgba(190, 190, 190, 1);
        border-width: 1px;
        border-style: solid;
        border-radius: 7px;
        margin: 2px;
    }
    #button1{
        background: rgba(77, 79, 8, 1);
        grid-area: button1;
        color: white;
        border-color: rgba(190, 190, 190, 1);
        border-width: 1px;
        border-style: solid;
        border-radius: 7px;
        margin: 2px;
    }
    #button2{
        background: rgba(77, 79, 8, 1);
        grid-area: button2;
        color: white;
        border-color: rgba(190, 190, 190, 1);
        border-width: 1px;
        border-style: solid;
        border-radius: 7px;
        margin: 2px;
    }
    #title1{
        padding-left: 44%;
        font-size: larger;
    }
</style>

<script lang="ts">
    import ImportPopupView  from "./ImportPopupView.svelte";
    import {setContext} from "svelte";
    export let title : string = "Geodingens";
    let popupopen : boolean = false;
    const importData = () => {
        console.log("Datenimport")
        popupopen = true;
        document.getElementById("processes").style.visibility = 'hidden';
    };


    const exportData = () => {
        console.log("Datenexport")
    };

</script>