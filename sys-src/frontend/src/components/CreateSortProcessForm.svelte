<script lang="ts">
    import {popupView, token, currentAnalysisId} from "../stores";
    import { createEventDispatcher} from "svelte";

    const dispatch = createEventDispatcher();

    export let columns: string[] = [];

    let sortByColumn: string;
    let sortOrder: string = "ascending";

    // fetch columns from server
    fetch("http://localhost:3000/data/" + $currentAnalysisId + "/schema", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify( {
            'sessiontoken': $token})
    })
    .then((response: Response) => {

        if (!response.ok) {
            response.text().then((text: string) => {
                console.log("Request was not successfull: " + text);
            });
            return;
        }
        response.json().then((result) => {

            if (!result || !result.schema) {
                console.log("Response not formatted as expected");
                return;
            }
            console.log(columns);
            columns = result.schema;
        });

    }).catch((error: string) => {
        console.log("Could not reach server: " + error);
    });

    // send data to server and create this process
    const createProcess = () => {
        fetch("http://localhost:3000/process/sort", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                'sessiontoken': $token,
                'analysisId': $currentAnalysisId,
                'column': sortByColumn,
                'order': sortOrder
            })
        })
            .then((response: Response) => {
                if (response.ok) {
                    console.log("process created")
                    dispatch("processCreated");
                } else {
                    response.text().then((text: string) => {
                        console.log("Request was not successfull: " + text);
                    })
                }
            })
            .catch((error: string) => {
                console.log("Could not reach server: " + error);
            });
    }

</script>

<div class="flex flex-col box-border h-full">
    <div class="grow">
        <div class="flex items-center justify-stretch my-2">
            <div class="text-text flex-1">Spalte</div>
            <select bind:value={sortByColumn}
                    class="flex-1 block w-full rounded-xl border-solid border-background-light h-6 text-text-dark py-0 box-border">
                {#each columns as column}
                    <option class="text-text-dark rounded-xl">{column.name}</option>
                {/each}
            </select>
        </div>

        <div class="flex items-center justify-stretch my-2">
            <div class="text-text flex-1">Richtung</div>
            {#if sortOrder === "ascending"}
                <button class="material-symbols-outlined text-text hover:bg-background-light rounded-lg p-1" on:click={() => {sortOrder = "descending"}}>sort</button>
            {:else}
                <button class="material-symbols-outlined text-text -scale-y-100 hover:bg-background-light rounded-lg p-1" on:click={() => {sortOrder = "ascending"}}>sort</button>
            {/if}
        </div>
    </div>

    <div class="flex flex-row justify-end gap-3">
        {#if sortByColumn && sortByColumn !== "" }
            <button class="bg-success border-success-dark rounded-md p-1 px-3 hover:bg-success-dark" on:click={() => { createProcess(); }}>Speichern</button>
        {:else}
            <button class="bg-background-light border-success-dark rounded-md p-1 px-3">Speichern</button>
        {/if}
        <button class="bg-warn border-warn-dark rounded-md p-1 px-3 hover:bg-warn-dark" on:click={() => { popupView.set("processView"); }}>Abbrechen</button>
    </div>
</div>