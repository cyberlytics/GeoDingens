<script lang="ts">
    import SortProcessContent from "./SortProcessContent.svelte";

    export let processData: JSON;

    let collapsed: boolean = false;
</script>

<div class="relative pt-4 mt-5">
    <button class="material-symbols-outlined text-stroke absolute left-0 right-0 top-0">keyboard_arrow_down</button>
    <div class="border border-stroke bg-background-light hover:bg-highlight-light rounded-lg">
        <div class="flex flex-row justify-between items-center">
            <div class="flex flex-row items-center gap-3">
                {#if processData.type === "sort"}
                    <button class="material-symbols-outlined rounded-lg text-stroke p-1">sort</button>
                    <div>Sortierung</div>
                {/if}
            </div>
            <div class="flex flex-row items-center">
                <button class="material-symbols-outlined rounded-lg text-stroke hover:bg-highlight-dark p-1">content_copy</button>
                <button class="material-symbols-outlined rounded-lg text-stroke hover:bg-highlight-dark p-1">edit</button>
                <button class="material-symbols-outlined rounded-lg text-warn hover:bg-highlight-dark p-1">delete</button>
                <button class="material-symbols-outlined rounded-lg text-stroke hover:bg-highlight-dark p-1"
                        on:click={() => { collapsed = !collapsed}}>{ collapsed ? "keyboard_arrow_up" : "keyboard_arrow_down"}</button>
            </div>
        </div>
        {#if !collapsed}
            <div class="m-1">
                {#if processData.type === "sort"}
                    <SortProcessContent sortBy={processData.column} order={processData.order}></SortProcessContent>
                {/if}
            </div>
        {/if}
    </div>
</div>