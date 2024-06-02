<script lang="ts">
    import {onMount, onDestroy} from "svelte";
    import L from "leaflet";
    import "leaflet/dist/leaflet.css"
    let map: L.Map |undefined;
    let mapElement: HTMLDivElement;

    onMount(() => {
        map = L.map(mapElement);
        /*
        L.tileLayer.wms('https://geoservices.bayern.de/od/wms/dtk/v1/dtk500? ', {
            layers: 'by_dtk500'
        }).addTo(map);*/
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);
        map = map.setView([49, 11], 13);

    });
    onDestroy(() => {
        map?.remove();
        map = undefined;
    });

</script>

<div class="w-full h-full" bind:this={mapElement}>
    <slot />
</div>

<style>
    .w-full{
        margin: 5px;
        border-radius: 7px;
    }
</style>

