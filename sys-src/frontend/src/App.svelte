<script lang="ts">
    import "./global.css"
    import {currentAnalysisId, analyses, token} from "./stores";
    import Header from "./components/Header.svelte";
    import AnalysesView from "./components/AnalysesView.svelte";
    import MapView from "./components/MapView.svelte";
    import TableView from "./components/TableView.svelte";
    import PopupContainer from "./components/PopupContainer.svelte";
    import { GeoJsonObject } from "geojson";
    //global field for geodata used in table and mapview
    let data: GeoJsonObject;

    function getData() {
        //get dataId of current analyse
        console.log("Event: Analyse change mit"+$currentAnalysisId)
        fetch('http://localhost:3000/data/'+$currentAnalysisId+'/processed/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                'sessiontoken' : $token
            })
        }).then(res => {
            // check result
            if (res.ok) {
                res.json().then((result : GeoJsonObject) => {
                    //currentDataId = result.dataId
                    console.log("Result: "+JSON.stringify(result))
                    console.log("Result2: "+result.toString())
                    console.log(res)
                    data = result ;
                    //.push(result);
                });
            } else {
                console.log(res.body)
            }
        }).catch(error => {
            console.log("Could not reach server.")
    });
    }




</script>

<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet" />
<main>
    <Header class="header"  data={data}></Header>
    <MapView class="mapview" data={data}></MapView>
    <AnalysesView class="analyseview"  on:dataChange={ () => {getData()}} ></AnalysesView>
    <PopupContainer class="popupcontainer" on:dataChange={ () => {getData()}}></PopupContainer>
    <TableView class="tableview" ></TableView>
    <TableView class="tableview" data={data}></TableView>
</main>

<style lang="postcss">
    :global(main){
        padding: 3px;
        background: theme('colors.background.light');
        display: grid;
        grid-gap: 5px;
        grid-template-columns: 50px auto 22%;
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