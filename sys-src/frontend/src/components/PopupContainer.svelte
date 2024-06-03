<div id="popup_container">
    <h2>{title}</h2>
    <div>
        <!-- component routing using svelte stores -->
        {#if $popupView === 'processesView'}
            <div></div>
        {:else if $popupView === 'importPopup'}
            <ImportPopupView/>
        {:else}
            <div></div>
        {/if}
        <div></div>
    </div>
</div>

<style>
    #popup_container {
        color: white;
        grid-area: popup_container;
        background: rgba(27, 27, 27, 1);
        border: 1px solid rgba(190, 190, 190, 1);
        border-radius: 7px;
        margin: 5px;
    }
</style>

<script lang="ts">
    import {popupView} from "../stores";
    import ImportPopupView from "./ImportPopupView.svelte";     // component routing

    export let title = "";
</script>