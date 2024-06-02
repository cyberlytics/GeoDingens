import sys
import pandas as pd
import geopandas as gpd
from json import loads
from io import StringIO

def importCSV(csv_string, x_column, y_column):
    df = pd.read_csv(StringIO(csv_string), decimal='.', sep=',', header=0)
    gdf = gpd.GeoDataFrame(df, geometry=gpd.points_from_xy(df[x_column], df[y_column])) #, crs="EPSG:4326"
    gdf = gdf.set_crs(4326)
    json_string = gdf.to_json()
    json_object = loads(json_string)
    #gdf = gdf.to_crs(4326)
    return json_object

# read data coming from node. This should be a string representing a csv file
csv_string = sys.stdin.read()
x_column = sys.stdin.read()
y_column = sys.stdin.read()

# execute the filter function on the data
try :
    result = importCSV(csv_string, x_column, y_column)

    # return result when success
    print(result)
except Exception as e:

    # return exception when error
    print(e)
