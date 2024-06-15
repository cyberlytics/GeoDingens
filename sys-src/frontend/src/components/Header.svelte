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
    import { popupView } from "../stores";
    import NotificationStripe from "./NotificationStripe.svelte";
    export let title : string = "Geodingens";
    let popupopen : boolean = false;
    const importData = () => {
        popupView.set('importPopup')
    };

    const exportData = () => {
    };

</script>