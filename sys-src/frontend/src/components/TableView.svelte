<div id="datatable" class="bg-background-dark">
    <table id="table1">
        <thead>
            <tr id="firstrow">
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

<style>
    #firstrow{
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
    export let data;

    $: {
        // return if data is undefined
        if (data != undefined) {

            // extract features object from data
            let features = data.features;

            // get dom element for the table
            let table: HTMLTableElement = <HTMLTableElement> document.getElementById("table1");

            // delete current data from table
            if (table.rows != undefined) {
                for (let i=0; i<table.rows.length; i++) {
                    table.rows[i].remove();
                }
            }

            // create theader with column names
            let theader = table.createTHead();
            let row_tr_head = theader.insertRow(0);
            row_tr_head.id = 'firstrow';
            // iterate over keys in property object in feature
            for (let key in features[0].properties) {
                // create new th tag with key from properties
                let th = document.createElement('th');
                th.innerHTML = key;
                row_tr_head.appendChild(th);
            }
            let th = document.createElement('th');
            th.innerHTML = 'geometry';
            row_tr_head.appendChild(th);

            // create tbody with rows containing the data from features
            let tbody = table.createTBody();
            // increment for the rows in first loop
            let iterator_row = 0;
            // iterate over features to add the data to a row in the table
            for (let feature of features) {
                console.log("111")
                let properties = feature.properties;
                // increment for the cells within a row
                let iterator_cell = 0;
                // create new cell with incrementing iterator
                let row = tbody.insertRow(iterator_row);
                // iterate over cells in a row
                for (let key in properties) {
                    console.log("222")
                    let cell = row.insertCell(iterator_cell);
                    cell.innerHTML = properties[key];
                    // increase increment for cells
                    iterator_cell = iterator_cell + 1;
                }
                // fill data for geometry column
                let geometry_list = feature.geometry.coordinates;
                let geometry = feature.geometry.type.toString() + '(' + geometry_list[0].toString() + ',' + geometry_list[1].toString() + ')';
                let cell = row.insertCell(iterator_cell);
                cell.innerHTML = geometry;
                // increase increment for rows
                iterator_row = iterator_row + 1;
            }
        }
    }
    data = undefined;
</script>