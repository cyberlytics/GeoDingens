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

</script>