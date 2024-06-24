<script lang="ts">
    import {onMount, onDestroy} from "svelte";
    import L, {GeoJSON} from "leaflet";
    import {geoJson, Marker} from "leaflet";
    import { GeoJsonObject } from 'geojson';
    import "leaflet/dist/leaflet.css";

    export let data :GeoJsonObject;

    let map: L.Map;
    let mapElement: HTMLDivElement;
    let masc;

    //create leaflet viewer with openstreetmap
    onMount(() => {
        map = L.map(mapElement);
        /*
        L.tileLayer.wms('https://geoservices.bayern.de/od/wms/dtk/v1/dtk500? ', {
            layers: 'by_dtk500'
        }).addTo(map);
        */
        masc = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        });
        masc.addTo(map)
        map = map.setView([49, 11], 13);

    });
    //
    function pointToLay(feature, latlng): L.Layer {
        return L.circleMarker(latlng, {
            radius: 8,
            fillColor: '#ff7800',
            color: '#000',
            weight: 1,
            opacity: 1,
            fillOpacity: 0.8
        });
    }
    // Stil festlegen
    let  pointstyle =  {
            color: getRandomColor(),
            weight: 2,
            opacity: 1
        };

        //update MapView with data
    const updateMapView = () => {
        if(data != null && map != null){
<<<<<<< Updated upstream
            map.eachLayer(function(layer){
                if (layer !== masc){
                    map.removeLayer(layer);
                }

            });
            console.log("Karte wird geupdatet")
            console.log(data)
            L.geoJSON(data, {style: pointstyle,
                pointToLayer: pointToLay,
                onEachFeature: function (feature, layer) {
                    if (feature.properties && feature.properties.name) {
                        layer.bindPopup(feature.properties.name);
                    }
                }

            }).addTo(map);
            console.log("Map is updated")
=======
            //console.log("Karte wird geupdatet")
            //console.log(data)
            L.geoJSON(data).addTo(map);
            //console.log("Map is updated")
>>>>>>> Stashed changes
        }
    }
    //update MapView, when data change
    $:{
        data;
        //console.log("Test")
        updateMapView()
    }

    function getRandomColor(): string {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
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

