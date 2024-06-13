<script lang="ts">
    import {fly} from "svelte/transition";
    import { createEventDispatcher} from "svelte";
    import CreateSortProcessForm from "./CreateSortProcessForm.svelte";
    import {popupView} from "../stores";

    const dispatch = createEventDispatcher();

    enum processType {
        Sort = "Sort",
        Filter = "Filter"
    }
    let selectedProcess: processType;
</script>

<div class="h-full flex flex-col gap-5" in:fly={{ x: 200, duration: 200, delay: 200 }} out:fly={{ x: 200, duration: 200 }}>
    <select bind:value={selectedProcess}
            class="grow-0 block w-full rounded-xl border-solid border-background-light h-6 text-text-dark py-0 box-border">
        {#each Object.values(processType) as type}
            <option class="text-text-dark rounded-xl">{type}</option>
        {/each}
    </select>
    <div class="grow">
        {#if selectedProcess === processType.Sort}
            <CreateSortProcessForm on:processCreated={() => { dispatch('processCreated'); }}></CreateSortProcessForm>
        {:else if selectedProcess === processType.Filter}
            <div></div>
        {/if}
    </div>
</div>