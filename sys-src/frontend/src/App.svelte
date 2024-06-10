
<link rel="stylesheet" href="/global.css">
<script lang="ts">
    import Header from "./components/Header.svelte";
    import AnalysesView from "./components/AnalysesView.svelte";
    import MapView from "./components/MapView.svelte";
    import ProcessView from "./components/ProcessView.svelte";
    import TableView from "./components/TableView.svelte";
    import ImportPopupView from "./components/ImportPopupView.svelte";
    import { GeoJsonObject } from "geojson";
    //global field for geodata used in table and mapview
    let data: GeoJsonObject;



</script>
<main>
    <Header></Header>
    <MapView data={data}></MapView>
    <AnalysesView></AnalysesView>
    <ProcessView></ProcessView>
    <ImportPopupView on:importData{
                     }></ImportPopupView>
    <TableView data={data}></TableView>
</main>

<style>
    main{
        color: white;
        background: rgba(27, 27, 27, 1);
        display: grid;
        grid-template-columns: 3% auto 22%;
        grid-template-rows:  40px 60% auto;
        grid-template-areas:
            "header1 header1 header1"
            "analysebar mapview processbar"
            "data data data";
        width: 100%;
        height: 100vh;
    }

</style>

