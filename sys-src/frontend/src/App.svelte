<script lang="ts">
    import "./global.css"

    import Header from "./components/Header.svelte";
    import AnalysesView from "./components/AnalysesView.svelte";
    import MapView from "./components/MapView.svelte";
    import TableView from "./components/TableView.svelte";
    import PopupContainer from "./components/PopupContainer.svelte";
    import { GeoJsonObject } from "geojson";
    //global field for geodata used in table and mapview
    let data: GeoJsonObject;


</script>

<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet" />
<main>
    <Header></Header>
    <MapView data={data}></MapView>
    <AnalysesView></AnalysesView>
    <PopupContainer on:dataChange={ () => {

    } }></PopupContainer>
    <TableView></TableView>
    <TableView data={data}></TableView>
</main>

<style lang="postcss">
    main{
        padding: 3px;
        background: theme('colors.background.light');
        display: grid;
        grid-gap: 5px;
        grid-template-columns: 3% auto 22%;
        grid-template-rows:  40px 60% auto;
        grid-template-areas:
            "header1 header1 header1"
            "analysebar mapview popup_container"
            "data data data";
        width: 100%;
        height: 100vh;
        overflow: hidden;
    }
</style>

