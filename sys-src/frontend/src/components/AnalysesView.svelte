<div id="analyses" class="bg-background-dark" >
    <button></button>
    {#each analysestest as analyse}
        <AnalyseButton
                analyseButtonId= {analyse.id}
                analyseName = {analyse.name}
                buttonColor = {getRandomColor()}
        />
    {/each}

</div>

<style>
    #analyses {
        grid-area: analysebar;
        border-color: rgba(190, 190, 190, 1);
        border-width: 1px;
        border-style: solid;
        border-radius: 7px;
    }

</style>

<script lang="ts">
    import {analyses} from "../stores";
    import {popupView} from "../stores";
    import AnalyseButton from "./AnalyseButton.svelte";

    const url: string = "http://localhost:3000/";
    let analysestest: { id: string; name: string }[] = [
        { id: "test00", name: "Test" },
        { id: "test01", name: "Test1" },
        { id: "test02", name: "Test2" },
        { id: "test03", name: "Test3" },
        { id: "test04", name: "Test4" }
    ];


    //create random rgb color as button Color
    function getRandomColor(): string {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
    }

    //update analyse bar - all analyses will be shown as a icon
    $:{
        fetch('http://localhost:3000/analyse/all', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        }).then(res => {
            // check result
            if (res.ok) {
                res.json().then((result) => {
                    analyses = result;
                });
            } else {
                console.log(res.body)
            }
        }).catch(error => {
            console.log("Could not reach server.")
        });

    }








</script>