from sys import argv, stderr, stdout, exit
import pandas as pd
import geopandas as gpd
from io import StringIO
import fiona

def sortBy (data, column, order):
    """
    sortBy:             Reads a geojson as geopandas dataframe, sorts it by a given parameter and returns it
                        again as geojson
    requires:           hasColumn(data, sortBy)
    params:             data:       The data to be sorted as geojson
                        column:     The column to sort by
                        order:      The sort order, either ascending or descending
    returns:            A geojson
    """
    df = gpd.read_file(StringIO(data))

    df = df.sort_values(by=column, axis=0, ascending=(order=='ascending'))

    return df.to_json()

def hasColumn(data, column):
    """
    hasColumn:          Checks, if a given geojson has a specific column
    params:             data:       The data, which should be checked
                        column:     The column of interest
    returns:            Boolean, whether data has given column or not
    """
    df = gpd.read_file(data)

    return (column in df.columns.to_list())

if __name__ == "__main__":
    if len(argv) == 4:
        data = argv[1]
        column = argv[2]
        order = argv[3]

        if (order != 'descending' and order != 'ascending'):
            stderr.write("Error: Parameter order has to be either \'descending\' or \'ascending\'")
            exit(1)

        elif (not hasColumn(data, column)):
            stderr.write("Error: The given data has no column named " + column)
            exit(1)

        result = sortBy(data, column, order)

        stdout.write(result)

    else:
        stderr.write("Error: Number of arguments didn't match necessary count of 4")

    stdout.flush()