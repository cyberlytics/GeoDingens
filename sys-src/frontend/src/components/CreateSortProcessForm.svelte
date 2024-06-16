<script lang="ts">
    import {popupView, token, currentAnalysisId, notification, INotification} from "../stores";
    import { createEventDispatcher} from "svelte";
    import {NotificationType} from "../NotificationType";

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
                notification.set(
                    new INotification(NotificationType.CRITICAL, text),
                );
            });
            return;
        }
        response.json().then((result) => {
            if (!result) {
                notification.set(
                    new INotification(NotificationType.CRITICAL,
                        "Response not formatted as expected"),
                );
                return;
            }
            columns = Object.values(result);
        });

    }).catch((error: string) => {
        notification.set(
            new INotification(
                NotificationType.CRITICAL,
                "Error 404: Could not connect to server.",
            ),
        );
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
                    notification.set(
                        new INotification(NotificationType.SUCCESS, "Prozess erstellt"),
                    );
                    popupView.set("processView");
                    dispatch("processCreated");
                } else {
                    response.text().then((text: string) => {
                        notification.set(
                            new INotification(NotificationType.CRITICAL, text),
                        );
                    });
                }
            })
            .catch((error: string) => {
                notification.set(
                    new INotification(
                        NotificationType.CRITICAL,
                        "Error 404: Could not connect to server.",
                    ),
                );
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
                    <option class="text-text-dark rounded-xl">{column}</option>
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
            <button class="bg-green border-green-dark rounded-md p-1 px-3 hover:bg-green-dark" on:click={() => { createProcess(); }}>Speichern</button>
        {:else}
            <button class="bg-background-light border-green-dark rounded-md p-1 px-3">Speichern</button>
        {/if}
        <button class="bg-red border-red-dark rounded-md p-1 px-3 hover:bg-red-dark" on:click={() => { popupView.set("processView"); }}>Abbrechen</button>
    </div>
</div>