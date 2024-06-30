<div id="popup_container" class="flex flex-col bg-background-dark h-full p-3">
    <h2 class="text-text text-xl mb-5 ">{title}</h2>
    <div class="grow overflow-y-auto">
        <!-- component routing using svelte stores -->
        {#if $popupView === 'processView'}
            <ProcessView class="h-full" on:dataChange={ dispatch('dataChange') }></ProcessView>
        {:else if $popupView === 'createProcessPopup'}
            <CreateProcessPopup class="h-full" on:processCreated={() => { dispatch('dataChange') }}/>
        {:else if $popupView === 'importPopup'}
            <ImportPopupView class="h-full" on:dataImport={() => { dispatch('dataChange') }} on:analysisCreated={() => { dispatch('dataChange') }}/>
        {:else}
            <div></div>
        {/if}
        <div></div>
    </div>
</div>

<style lang="postcss">
    #popup_container {
        grid-area: popup_container;
        border: 1px solid rgba(190, 190, 190, 1);
        border-radius: 7px;
    }
</style>

<script lang="ts">
    import "../global.css";

    import {popupView} from "../stores";
    import ImportPopupView from "./ImportPopupView.svelte";
    import {createEventDispatcher} from "svelte";
    import CreateProcessPopup from "./CreateProcessPopup.svelte";
    import ProcessView from "./ProcessView.svelte";     // component routing

    const dispatch = createEventDispatcher();

    let title: string = "";

    // set title based on value of popupView
    $: switch ($popupView) {
            case "processView":
                title = "Prozesse";
                break;
        case "createProcessPopup":
                title = "Prozess anlegen";
                break;
            case "importPopup":
                title = "Datenimport";
                break;
            default:
                title = "";
                break;
    }
</script>