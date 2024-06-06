<script>

    export let schema;
    export let data;

    $: if (data) console.log(data);
    $: if (schema) console.log(schema);

</script>

{#if schema && data}
    <div class=" bg-background-light rounded-lg p-1 overflow-x-auto">
        <div class="grid gap-1 w-fit" style="grid-template-columns: repeat({schema.length}, auto);">
            {#each schema as column}
                <div class="bg-highlight-light rounded-md p-2 hover:bg-highlight-dark"><p>{column.name}</p></div>
            {/each}
            {#each data as entry}
                {#each schema as column}
                    <div class="bg-background-dark rounded-md p-2 hover:bg-background">{entry[column.name]}</div>
                {/each}
            {/each}
        </div>
    </div>
{/if}