<div class="bg-background-dark border border-stroke rounded-lg flex flex-row gap-3 items-stretch w-full p-1" id="header1">
    <div class="flex-none text-left text-xl">
        {title}
    </div>
    <div class="grow">
        <NotificationStripe></NotificationStripe>
    </div>
    <div class="flex-none flex flex-row gap-1">
        <button class="bg-highlight-light border border-stroke rounded-md text-text px-2 hover:bg-highlight-dark" type="button" on:click={exportData}>Export</button>
        <button class="bg-highlight-light border border-stroke rounded-md text-text px-2 hover:bg-highlight-dark" type="button" on:click={importData}>Import</button>
    </div>
</div>

<style>
    #header1{
        grid-area: header1;
    }
</style>

<script lang="ts">
    import { popupView, currentAnalysisId, analyses } from "../stores";
    import NotificationStripe from "./NotificationStripe.svelte";
    import {GeoJsonObject} from "geojson";
    export let title : string = "Geodingens";
    export let data :GeoJsonObject;
    const shpwrite = require('@mapbox/shp-write');
    const importData = () => {
        popupView.set('importPopup')
    };

    const exportData = () => {
        let exportname : string;
        for (let i = 0; i < $analyses.length; i++) {
            if ($analyses[i].id === $currentAnalysisId) {
                exportname =  $analyses[i].name;
            }
        }
        const json = JSON.stringify(data);
        console.log(json)
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(json);
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", exportname+".geojson");
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        const shapefileBuffer = shpwrite.zip(data);
        const filename = exportname+".zip";
        const blob = new Blob([shapefileBuffer], { type: 'application/zip' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
    };

</script>