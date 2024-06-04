<script lang="ts">
    import {popupView} from "../stores";

    export let files;

    $: {
        if (files && files[0]) {
            // pass for now
        }
    }

    const closeimportpopupbutton = () => {
        popupView.set('')
    };
</script>

<div id="importpopup">
    <div>
        <p class="mb-5">Importiere hier eine neue Geodaten Datei in einem der verfügbaren Formate (.csv).</p>
        <div>
            {#if !files}
                <div class="col-span-full">
                    <div class="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                        <div class="text-center">
                            <svg class="mx-auto h-12 w-12 text-gray-300" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path fill-rule="evenodd" d="M1.5 6a2.25 2.25 0 012.25-2.25h16.5A2.25 2.25 0 0122.5 6v12a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 18V6zM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0021 18v-1.94l-2.69-2.689a1.5 1.5 0 00-2.12 0l-.88.879.97.97a.75.75 0 11-1.06 1.06l-5.16-5.159a1.5 1.5 0 00-2.12 0L3 16.061zm10.125-7.81a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z" clip-rule="evenodd" />
                            </svg>
                            <div class="mt-4 flex text-sm leading-6 text-gray-600">
                                <label for="file-upload" class="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500">
                                    <span>Upload a file</span>
                                    <input id="file-upload" name="file-upload" type="file" accept="text/csv" bind:files class="sr-only">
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
                    <button class="material-symbols-outlined text-warn" on:click={() => {files = undefined}}>delete</button>
                </div>

                <div class="flex justify-stretch my-2">
                    <div class="text-text flex-grow flex-1">Spaltentrenner</div>
                    <input type="text" class="rounded-xl border-solid border-background-light h-6 text-text-dark py-0 flex-grow flex-1 w-full box-border">
                </div>
                <div class="flex justify-stretch my-2">
                    <div class="text-text flex-grow flex-1">Dezimaltrenner</div>
                    <input type="text" class="rounded-xl border-solid border-background-light h-6 text-text-dark py-0 flex-grow flex-1 w-full box-border">
                </div>
                
                <div class="flex justify-stretch my-2">
                    <div class="text-text flex-grow flex-1">X-Spalte</div>
                    <select class="block rounded-xl border-solid border-background-light h-6 text-text-dark py-0 flex-grow flex-1 box-border">
                        <option class="text-text-dark rounded-xl">X-koord</option>
                        <option class="text-text-dark rounded-xl">Y-koord</option>
                        <option class="text-text-dark rounded-xl">Höhe</option>
                    </select>
                </div>
                <div class="flex justify-stretch my-2">
                    <div class="text-text flex-grow flex-1">Y-Spalte</div>
                    <select class="block rounded-xl border-solid border-background-light h-6 text-text-dark py-0 flex-grow flex-1 box-border">
                        <option class="text-text-dark rounded-xl">X-koord</option>
                        <option class="text-text-dark rounded-xl">Y-koord</option>
                        <option class="text-text-dark rounded-xl">Höhe</option>
                    </select>
                </div>
            {/if}
        </div>
    </div>
</div>

<style>
</style>