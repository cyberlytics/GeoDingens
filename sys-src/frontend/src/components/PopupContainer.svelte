<div id="popup_container" class="flex flex-col bg-background-dark p-3">
    <h2 class="text-text text-xl mb-5 ">{title}</h2>
    <div class="grow">
        <!-- component routing using svelte stores -->
        {#if $popupView === 'processesView'}
            <div></div>
        {:else if $popupView === 'importPopup'}
            <ImportPopupView class="h-full" on:dataImport={() => { dispatch('dataChange') }}/>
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
    import {createEventDispatcher} from "svelte";     // component routing

    const dispatch = createEventDispatcher();

    let title: string = "j";

    // set title based on value of popupView
    $: switch ($popupView) {
            case "processesView":
                title = "Prozesse";
                break;
            case "importPopup":
                title = "Datenimport";
                break;
            default:
                title = "";
                break;
    }
</script>