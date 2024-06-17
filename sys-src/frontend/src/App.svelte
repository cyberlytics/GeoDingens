<script lang="ts">
    import "./global.css"
    import {currentAnalysisId} from "./stores";
    import Header from "./components/Header.svelte";
    import AnalysesView from "./components/AnalysesView.svelte";
    import MapView from "./components/MapView.svelte";
    import TableView from "./components/TableView.svelte";
    import PopupContainer from "./components/PopupContainer.svelte";
    import { GeoJsonObject } from "geojson";
    //global field for geodata used in table and mapview
    let data: GeoJsonObject;

    //boolean for hover over analyse bar



</script>

<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet" />
<main>
    <Header class="header" ></Header>
    <MapView class="mapview" data={data}></MapView>
    <AnalysesView class="analyseview"  ></AnalysesView>
    <PopupContainer class="popupcontainer" on:dataChange={ () => {
        //get dataId of current analyse
        let currentDataId
        fetch('http://localhost:3000/analyse/[id]', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        'analyseId' : currentAnalysisId
                    })
                }).then(res => {
                    // check result
                    if (res.ok) {
                        res.json().then((result) => {
                            currentDataId = result.dataId
                        });
                    } else {
                        console.log(res.body)
                    }
                }).catch(error => {
                    console.log("Could not reach server.")
                });
        //update date for map and table view
        fetch('http://localhost:3000/data/[id]', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        'dataId' : currentDataId
                    })
                }).then(res => {
                    // check result
                    if (res.ok) {
                        res.json().then((result) => {

                            if (result.hasOwnProperty("schema") && result.hasOwnProperty("data")) {
                                data = result.geodata;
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
    } }></PopupContainer>
    <TableView class="tableview" ></TableView>
    <TableView class="tableview" data={data}></TableView>
</main>

<style>
    :global(main){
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
    /*
    .analyseview:hover{
        grid-template-columns: 8% auto 22%;
        grid-template-rows:  40px 60% auto;
        grid-template-areas:
            "header1 header1 header1"
            "analysebar mapview popup_container"
            "data data data";
    }
*/


</style>

