<div id="importpopup">
    <p id="title3">Importiere Geodaten</p>
    <input id="importfile" type="file" name="upload">
    <p id="geometriespalte">Geometriespalte (nicht zwingend notwendig)</p>
    <input id="inputgeometriespalte" type="text"><br>
    <button class="closebutton">Importieren</button>
    <button class="closebutton" on:click={closeimportpopupbutton}>Schließen</button>
</div>

<style>
    #importpopup{
        color: white;
    }
    #title3{
        margin: 9px;
        color: white;
        font-size: large;
    }
    .closebutton{
        color: white;
        background: rgba(77, 79, 8, 1);
        margin: 5px;
        border-color: rgba(190, 190, 190, 1);
        border-width: 1px;
        border-style: solid;
        border-radius: 7px;
        float: right;
        vertical-align: bottom;
    }
    #geometriespalte{
        color: white;
        margin: 10px;
    }
    #inputgeometriespalte{
        margin: 10px;
        border-radius: 4px;
    }
    #importfile{
        margin-bottom: 20px;
        margin-left: 10px;
        margin-top: 20px;
    }
</style>

<script lang="ts">
    import {popupView} from "../stores";

    const closeimportpopupbutton = () => {
        popupView.set('processesView')
    };
</script>