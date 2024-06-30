<script lang="ts">
    import ProcessUserControl from "./process/ProcessUserControl.svelte";
    import {currentAnalysisId, INotification, notification, popupView, token} from "../stores";
    import {fly} from "svelte/transition";
    import {NotificationType} from "../NotificationType";
    import {createEventDispatcher} from "svelte";

    const dispatch = createEventDispatcher();

    let processes: JSON;

    // fetch all processes assigned to current analysis
    $: {
        if ($currentAnalysisId != "") {
            fetch('http://localhost:3000/process/all/' + $currentAnalysisId, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    'sessiontoken': $token,
                })
            }).then((response: Response) => {
                if (!response.ok) {
                    response.text().then((text: string) => {
                        notification.set(new INotification(NotificationType.CRITICAL, text));
                    });
                    return;
                }

                response.json().then((result: any) => {
                    processes = result;
                })
            }).catch((error: string) => {
                notification.set(
                    new INotification(
                        NotificationType.CRITICAL,
                        "Error 404: Could not connect to server.",
                    ),
                );
            })
        }
    }

</script>

<div class="flex flex-col justify-stretch w-full h-full" in:fly={{ x: 200, duration: 200, delay: 200 }} out:fly={{ x: 200, duration: 200 }}>
    <div class="flex-none px-2.5 pb-2.5 relative">
        <div class="h-full absolute overflow-y-scroll top-0 left-0 w-1/2 border-r border-stroke border-dashed z-0"></div>
        <div class="rounded-lg bg-background-light hover:bg-highlight-light border border-stroke flex flex-row items-center justify-start gap-3 z-10 relative">
            <button class="material-symbols-outlined text-green hover:bg-highlight-dark rounded-lg p-1">upload</button>
            <p>FestpunkteOTH.csv</p>
        </div>
    </div>
    <div class="block h-full flex-1 relative">
        <div class="h-full absolute overflow-y-scroll top-0 left-0 w-1/2 border-r border-stroke border-dashed z-0">
        </div>
        <div class="flex flex-col overflow-y-scroll left-0 right-0 absolute top-0 bottom-0 ml-2.5 pr-1">
            {#if processes}
            {#each processes as process}
                <ProcessUserControl processData={process} on:processDeleted={dispatch('dataChange')}></ProcessUserControl>
            {/each}
            {/if}
        </div>
    </div>
    <div class="flex-none flex flex-row justify-stretch items-center px-2.5 pt-2.5 relative">
        <div class="h-full absolute overflow-y-scroll top-0 left-0 w-1/2 border-r border-stroke border-dashed z-0"></div>
        <div class="grow rounded-lg bg-background-light hover:bg-highlight-light border border-stroke flex flex-row items-center justify-start gap-3 relative">
            <button class="material-symbols-outlined text-red hover:bg-highlight-dark rounded-lg p-1">download</button>
            <p>FestpunkteOTH.csv</p>
        </div>
        <button class="material-symbols-outlined text-green hover:bg-background-light rounded-lg p-1 mx-3"
                on:click={ () => { popupView.set("createProcessPopup") }}>add_circle</button>
    </div>
</div>

<style>
</style>