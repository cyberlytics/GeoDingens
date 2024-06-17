<script lang="ts">
    import {popupView, token, currentAnalysisId} from "../stores";
    import Table from "./Table.svelte";
    import {fly} from "svelte/transition";
    import { createEventDispatcher} from "svelte";

    const dispatch = createEventDispatcher();

    export let files;

    let decimal = "";
    let separator = "";
    let xColumn = "";
    let yColumn = "";
    let header = false;

    let previewData;    // json containing the keys 'schema' and 'data'

    // fetch a first preview of the imported data, as soon as user set necessary parameters
    $: {
        if (decimal !== "" && separator != "") {

            let reader = new FileReader();
            reader.readAsText(files[0], "UTF-8");
            reader.onload = function (evt) {

                fetch('http://localhost:3000/preview/csv', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        'datafile': evt.target?.result,
                        'decimal': decimal,
                        'separator': separator,
                        'dataheader': header
                    })
                }).then(res => {
                    // check result
                    if (res.ok) {
                        res.json().then((result) => {

                            if (result.hasOwnProperty("schema") && result.hasOwnProperty("data")) {
                                previewData = result;
                            } else {
                                console.log("Returned result does not match the necessary format");
                            }
                        });
                    } else {
                        console.log(res.body)
                    }
                }).catch(error => {
                    console.log("Could not reach server.")
                });
            }
        }
    }

    const executeImport = () => {
        if (decimal !== "" && separator != "" && xColumn != "" && yColumn != "" && header != "" && files && files[0]) {
            let reader = new FileReader();
            reader.readAsText(files[0], "UTF-8");
            reader.onload = function (evt) {
                let geodataResult : JSON;
                // send the content of the csv to the server
                fetch('http://localhost:3000/Import/csv', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        'csv_as_string': evt.target?.result,
                        "column_X_coordinate": xColumn,
                        "column_Y_coordinate": yColumn,
                        'decimal': decimal,
                        'separator': separator,
                        'dataheader': header
                    })
                }).then(res => {
                    // check result
                    if (res.ok) {
                        console.log("Data successfully imported");
                        res.json().then((result: any) => {
                            geodataResult = result;
                        })
                        dispatch('dataImport');
                    } else {
                        res.text().then((text: string) => {
                            console.log("Request was not successfull: " + text);
                        });
                    }
                }).catch(error => {
                    console.log("Could not reach server.")
                });
                let dataId : string;


                //add data-object to repository
                fetch('http://localhost:3000/data/add', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        'geodata': geodataResult
                    })
                }).then((response: Response) => {
                    if (response.ok) {
                        response.json().then((result: any) => {
                            dataId = result.id;
                        })
                    } else {
                        response.text().then((text: string) => {
                            console.log("Request was not successfull: " + text);
                        })
                    }
                }).catch((error: string) => {
                    console.log("Could not reach server: " + error);
                })

                // first, create a new analysis and store the analysis' id in the corresponding svelte store
                fetch('http://localhost:3000/analyse/add', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        'token': $token,
                        'name': files[0].name,
                        'dataId' : dataId
                    })
                }).then((response: Response) => {
                    if (response.ok) {
                        response.json().then((result: any) => {

                            if (!result || !result.id) {
                                console.log("Response has an unexpected format");
                                return;
                            }
                            currentAnalysisId.set(result.id.toString());
                            dispatch('analysisCreated');
                        })
                    } else {
                        response.text().then((text: string) => {
                            console.log("Request was not successfull: " + text);
                        })
                    }
                }).catch((error: string) => {
                    console.log("Could not reach server: " + error);
                })


            }
        }
    };
</script>

<div id="importpopup" class="flex flex-col justify-between h-full gap-3" in:fly={{ x: 200, duration: 200, delay: 200 }} out:fly={{ x: 200, duration: 200 }}>
    <div class="justify-between">
        <p class="mb-5">Importiere hier eine neue Geodaten Datei in einem der verfügbaren Formate (.csv).</p>
        <div>
            {#if !files}
                <div class="col-span-full">
                    <div class="flex mt-2 justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                        <div class="text-center">
                            <svg class="mx-auto h-12 w-12 text-gray-300" viewBox="0 0 24 24" fill="currentColor"
                                 aria-hidden="true">
                                <path fill-rule="evenodd"
                                      d="M1.5 6a2.25 2.25 0 012.25-2.25h16.5A2.25 2.25 0 0122.5 6v12a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 18V6zM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0021 18v-1.94l-2.69-2.689a1.5 1.5 0 00-2.12 0l-.88.879.97.97a.75.75 0 11-1.06 1.06l-5.16-5.159a1.5 1.5 0 00-2.12 0L3 16.061zm10.125-7.81a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z"
                                      clip-rule="evenodd"/>
                            </svg>
                            <div class="mt-4 flex text-sm leading-6 text-gray-600">
                                <label for="file-upload"
                                       class="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500">
                                    <span>Upload a file</span>
                                    <input id="file-upload" name="file-upload" type="file" accept="text/csv" bind:files
                                           class="sr-only">
                                </label>
                                <p class="pl-1">or drag and drop</p>
                            </div>
                            <p class="text-xs leading-5 text-gray-600">CSV up to 10MB</p>
                        </div>
                    </div>
                </div>
            {:else if files[0] && files[0].name.endsWith(".csv")}
                <div class="flex justify-between mb-5">
                    <div class="col-span-full text-highlight-light grow">{files[0].name}</div>
                    <button class="material-symbols-outlined text-warn" on:click={() => {
                        files = undefined;

                        decimal = "";
                        separator = "";
                        xColumn = "";
                        yColumn = "";
                        header = false;

                    }}>delete
                    </button>
                </div>

                <div class="flex justify-stretch my-2">
                    <div class="text-text flex-grow">Spaltentrenner</div>
                    <input type="text" bind:value={separator}
                           class="rounded-xl border-solid border-background-light h-6 text-text-dark py-0 flex-grow w-6 box-border">
                </div>
                <div class="flex justify-stretch my-2">
                    <div class="text-text flex-grow">Dezimaltrenner</div>
                    <input type="text" bind:value={decimal}
                           class="rounded-xl border-background-light border-solid h-6 text-text-dark py-0 flex-grow w-6 box-border">
                </div>

                <div class="flex justify-stretch my-2">
                    <div class="{previewData !== undefined ? 'text-text' : 'text-text-light'} flex-grow flex-1">
                        X-Spalte
                    </div>
                    <select bind:value={xColumn}
                            class="block rounded-xl border-solid border-background-light h-6 text-text-dark py-0 flex-grow flex-1 box-border">
                        {#if previewData !== undefined}
                            {#each previewData['schema'].fields as column}
                                <option class="text-text-dark rounded-xl">{column.name}</option>
                            {/each}
                        {/if}
                    </select>
                </div>
                <div class="flex justify-stretch my-2">
                    <div class="{previewData !== undefined ? 'text-text' : 'text-text-light'} flex-grow flex-1">
                        Y-Spalte
                    </div>
                    <select bind:value={yColumn}
                            class="block rounded-xl border-solid border-background-light h-6 text-text-dark py-0 flex-grow flex-1 box-border">
                        {#if previewData !== undefined}
                            {#each previewData['schema'].fields as column}
                                <option class="text-text-dark rounded-xl">{column.name}</option>
                            {/each}
                        {/if}
                    </select>
                </div>

                <div class="flex justify-stretch my-2">
                    <div class="text-text flex-grow flex-1">Header</div>
                    <input id="push-nothing" name="push-notifications" type="checkbox" bind:checked={header}
                           class="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600">
                </div>
            {/if}
        </div>
    </div>
    <div class="">
        {#if previewData && previewData['data'] && previewData['schema']}
            <Table class="overflow-scroll" data={previewData['data']} schema={previewData['schema']['fields']}>
            </Table>
        {/if}
    </div>
    <div class="flex flex-row justify-end gap-3">
        {#if previewData && previewData['data'] && previewData['schema'] && yColumn && xColumn && yColumn !== xColumn}
            <button class="bg-success border-success-dark rounded-md p-1 px-3 hover:bg-success-dark" on:click={() => { executeImport(); }}>Speichern</button>
        {:else}
            <button class="bg-background-light border-success-dark rounded-md p-1 px-3">Speichern</button>
        {/if}
        <button class="bg-warn border-warn-dark rounded-md p-1 px-3 hover:bg-warn-dark" on:click={() => { popupView.set("processView"); }}>Abbrechen</button>
    </div>
</div>