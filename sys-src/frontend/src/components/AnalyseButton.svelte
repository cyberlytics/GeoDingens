<script lang="ts">
    import {popupView} from "../stores";
    import {currentAnalysisId} from "../stores";
    export let analyseButtonId : string
    export let analyseName : string;
    export let buttonColor : string;

    const openAnalyse =  (analyseButtonId : string) => {
        let dataButtonId: string;
        //change current analyseId
        currentAnalysisId.set(analyseButtonId)
        //get dataId of current analyse
        let url : string = 'http://localhost:3000/analyse/id'
        fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({analyseId: analyseButtonId})
        }).then(res => {
            if(res.ok){
                res.json().then((result) => {
                    let analyse = result
                    dataButtonId = analyse.geodataId
                })
            };
            }).catch(error => {
            console.log("Can`t find analyse")
        });
        //get data of current analyse
        url = 'http://localhost:3000/data/id'
        fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({dataId: dataButtonId})
        }).then(res => {
            if(res.ok){
                res.json().then((result) => {
                    let data = result
                })
            };
        }).catch(error => {
            console.log("Can`t find analyse")
        });

    };

</script>
<!--on:click={openAnalyse(analyseButtonId)} !-->
    <button
            id={analyseButtonId}
            on:click={openAnalyse(analyseButtonId)}
            title={analyseName}
            style="background: {buttonColor} "
            class="material-symbols-outlined analyseButton rounded-full"
    >density_small</button>


<style>
    .analyseButton{
        width: 76%;
        height: 8%;
        float: left;
        margin: 10%;
    }
</style>