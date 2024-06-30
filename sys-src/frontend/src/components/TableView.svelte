<div id="datatable" class="bg-background-dark">
    <table id="table1" bind:this={tableElement}>
        <thead>
        <tr class="firstrow">
            <th>Spalte 1</th>
            <th>Spalte 2</th>
            <th>Spalte 3</th>
            <th>Spalte 4</th>
            <th>Spalte 5</th>
            <th>Spalte 6</th>
            <th>Spalte 7</th>
            <th>Spalte 8</th>
            <th>Spalte 9</th>
            <th>Spalte 10</th>
        </tr>
        </thead>
    </table>
</div>

<style lang="postcss">
    .firstrow{
        background: rgba(77, 79, 8, 1);
    }
    th{
        width: 6000px;
        background: rgba(77, 79, 8, 1);
        border-color:rgba(77, 79, 8, 1);
        border-radius: 4px;
        margin: 5px;
    }
    #table1{
        margin: 5px;
    }
    #datatable{
        grid-area: data;
        border-color: rgba(190, 190, 190, 1);
        border-width: 1px;
        border-style: solid;
        border-radius: 7px;
        overflow: scroll;
    }
</style>

<script lang="ts">
    import { GeoJsonObject } from 'geojson';

    // get dom element for the table
    let tableElement: HTMLTableElement;

    export let data :GeoJsonObject;
    console.log("test table view")
    console.log(data)
    $: {
        // return if data is undefined
        if (data != undefined) {

            // extract features object from data
            let features = data.features;

            // delete current data from table
            const thead_old = tableElement.querySelector('thead');
            if (thead_old) {
                thead_old.remove();
            }
            const tbody_old = tableElement.querySelector('tbody');
            if (tbody_old) {
                tbody_old.remove();
            }

            // create theader with column names
            const theader = tableElement.createTHead();
            const row_tr_head = theader.insertRow(0);
            // styling
            row_tr_head.setAttribute("style", "z-index:9999"); //position: fixed;
            // iterate over keys in property object in feature
            for (let key in features[0].properties) {
                // create new th tag with key from properties
                const th = document.createElement('th');
                th.setAttribute("style", "background: rgba(77, 79, 8, 1);border: 1px rgba(190, 190, 190, 1); border-collapse: separate; border-style: solid; border-radius: 7px; overflow: scroll; padding: 5px;");
                th.innerHTML = key;
                row_tr_head.appendChild(th);
            }
            let th = document.createElement('th');
            th.setAttribute("style", "border-color: rgba(77, 79, 8, 1); border-width: 1px; border-collapse: separate; border-style: solid; border-radius: 7px; overflow: scroll; padding: 5px;");
            th.innerHTML = 'geometry';
            row_tr_head.appendChild(th);
            // append elements to DOM
            theader.appendChild(row_tr_head);
            tableElement.appendChild(theader);
            // create tbody with rows containing the data from features
            let tbody = tableElement.createTBody();
            // increment for the rows in first loop
            let iterator_row = 0;
            // iterate over features to add the data to a row in the table
            for (let feature of features) {
                let properties = feature.properties;
                // create new cell with incrementing iterator
                let row_tr_body = tbody.insertRow(iterator_row);
                // iterate over cells in a row
                for (let key in properties) {
                    let td = document.createElement('td');
                    td.setAttribute("style", "border-color: rgba(190, 190, 190, 1); border-width: 1px; border-collapse; border-style: solid; border-radius: 7px; overflow: scroll; padding: 5px;");
                    td.innerHTML = properties[key];
                    row_tr_body.appendChild(td);
                }
                // fill data for geometry column
                let geometry_list = feature.geometry.coordinates;
                let geometry = feature.geometry.type.toString() + '(' + geometry_list[0].toString() + ',' + geometry_list[1].toString() + ')';
                let td = document.createElement('td');
                td.setAttribute("style", "border-color: rgba(190, 190, 190, 1); border-width: 1px; border-collapse; border-style: solid; border-radius: 7px; overflow: scroll; padding: 5px;");
                td.innerHTML = geometry;
                row_tr_body.appendChild(td);
                // increase increment for rows
                iterator_row = iterator_row + 1;
                tbody.appendChild(row_tr_body);
                tableElement.appendChild(tbody);
            }
        }
    }

    data = undefined;


</script>