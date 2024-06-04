<script>
    import "./global.css"

    import Header from "./components/Header.svelte";
    import AnalysesView from "./components/AnalysesView.svelte";
    import MapView from "./components/MapView.svelte";
    import TableView from "./components/TableView.svelte";
    import PopupContainer from "./components/PopupContainer.svelte";
</script>
<main>
    <Header></Header>
    <MapView></MapView>
    <AnalysesView></AnalysesView>
    <PopupContainer></PopupContainer>
    <TableView></TableView>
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
            "analysebar mapview popup_container"
            "data data data";
        width: 100%;
        height: 100vh;
        overflow: hidden;
    }
</style>

