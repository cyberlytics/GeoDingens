<script lang="ts">
    import {onMount, onDestroy} from "svelte";
    import L, {GeoJSON} from "leaflet";
    import {geoJson, Marker} from "leaflet";
    import { GeoJsonObject } from 'geojson';
    import "leaflet/dist/leaflet.css";

    export let data :GeoJsonObject;

    let map: L.Map;
    let mapElement: HTMLDivElement;

    //create leaflet viewer with openstreetmap
    onMount(() => {
        map = L.map(mapElement);
        /*
        L.tileLayer.wms('https://geoservices.bayern.de/od/wms/dtk/v1/dtk500? ', {
            layers: 'by_dtk500'
        }).addTo(map);
        */
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);
        map = map.setView([49, 11], 13);
    });

    //update MapView with data
    const updateMapView = () => {
        if(data != null && map != null){
            console.log("Karte wird geupdatet")
            console.log(data)
            L.geoJSON(data).addTo(map);
            console.log("Map is updated")
        }
    }
    //update MapView, when data change
    $:{
        data;
        console.log("Test")
        updateMapView()
    }

</script>

<div class="w-full h-full" bind:this={mapElement}>
    <slot />

</div>

<style lang="postcss">
    .w-full{
        border-radius: 7px;
    }
</style>

