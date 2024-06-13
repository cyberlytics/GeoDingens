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
        if (data == undefined) {
            return;
        }
        // extract features object from data
        var features = data.features;
        
        // get dom element for the table
        var table: HTMLTableElement = <HTMLTableElement> document.getElementById("table1");
        
        // delete current data from table
        if (table.rows != undefined) {
            for (var i=0; i<table.rows.length; i++) {
                table.rows[i].remove();
            }
        }
        
        // create theader with column names
        var theader = table.createTHead();
        var row_tr_head = theader.insertRow(0);
        row_tr_head.id = 'firstrow'; 
        // iterate over keys in property object in feature
        for (var key in features[0].properties) {
            // create new th tag with key from properties
            var th = document.createElement('th');
            th.innerHTML = key;
            row_tr_head.appendChild(th);
        }
        var th = document.createElement('th');
        th.innerHTML = 'geometry';
        row_tr_head.appendChild(th);
        
        // create tbody with rows containing the data from features
        var tbody = table.createTBody();
        // increment for the rows in first loop
        var iterator_row = 0;
        // iterate over features to add the data to a row in the table
        for (var feature of features) {
            console.log("111")
            var properties = feature.properties;
            // increment for the cells within a row
            var iterator_cell = 0;
            // create new cell with incrementing iterator
            var row = tbody.insertRow(iterator_row);
            // iterate over cells in a row
            for (var key in properties) {
                console.log("222")
                var cell = row.insertCell(iterator_cell);
                cell.innerHTML = properties[key];
                // increase increment for cells
                iterator_cell = iterator_cell + 1;
            }
            // fill data for geometry column
            var geometry_list = feature.geometry.coordinates;
            var geometry = feature.geometry.type.toString() + '(' + geometry_list[0].toString() + ',' + geometry_list[1].toString() + ')';
            var cell = row.insertCell(iterator_cell);
            cell.innerHTML = geometry;
            // increase increment for rows
            iterator_row = iterator_row + 1;
        }
    }
    data = undefined;
</script>