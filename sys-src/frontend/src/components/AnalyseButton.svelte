<script lang="ts">
    import {INotification, notification, popupView} from "../stores";
    import {NotificationType} from "../NotificationType";

    export let analyseButtonId : string
    export let analyseName : string;
    export let buttonColor : string;

    const openAnalyse =  (analyseButtonId : string) => {
        let dataButtonId: string;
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
                notification.set(
                    new INotification(
                        NotificationType.CRITICAL,
                        "Error 404: Could not connect to server.",
                    ),
                );
        });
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
            notification.set(
                new INotification(
                    NotificationType.CRITICAL,
                    "Error 404: Could not connect to server.",
                ),
            );
        });

    };

</script>

<button
        on:click={openAnalyse(analyseButtonId)}
        title={analyseName}
        style="color: {buttonColor}"
></button>

