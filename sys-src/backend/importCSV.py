import sys
import pandas as pd
import geopandas as gpd
from json import loads
from io import StringIO

def importCSV(csv_string, x_column, y_column):
    
    # split csv_string into rows by newline
    csv_string_rows = csv_string.split('\n')
    
    # count accurance of comma and semicolon in header (row with columns) and take the one with higher accurance as sep
    # idea: columns in header do usually not contain values with comma 
    count_comma_sep_header = csv_string_rows[0].count(',')
    count_semicolon_sep_header = csv_string_rows[0].count(';')
    
    if count_comma_sep_header >= count_semicolon_sep_header:
        df = pd.read_csv(StringIO(csv_string), sep=',', decimal='.', header=0) #, decimal=decimal
    elif count_comma_sep_header < count_semicolon_sep_header:
        csv_string = csv_string.replace(',', '.') # replace comas in digits with points
        df = pd.read_csv(StringIO(csv_string), sep=';', decimal='.', header=0) #, decimal=decimal
    # either the csv file is invalid, or there is a random seperator
    else:
        raise Exception("CSV File is invalid!")
        return None
    
    # file limit
    # https://doc.arcgis.com/de/iot/ingest/geojson.htm --> 100mb per file
    
    # check number of rows
    if len(df) > 1000:
        raise Exception("CSV file too big! Split it up into multiple samller files!")
        return None
    
    # check number of columns
    if len(df.columns.tolist()) > 100:
        raise Exception("CSV file too big! Get rid of unnecessary columns!")
        return None
    
    # create geodataframe based on the userinput for the coordinate columns
    gdf = gpd.GeoDataFrame(df, geometry=gpd.points_from_xy(df[x_column], df[y_column])) #, crs="EPSG:4326"
    gdf = gdf.set_crs(4326) # user needs to have possibility to set CRS for the layer
    json_string = gdf.to_json()
    json_object = loads(json_string)
    return json_object

# read data coming from node. This should be a string representing a csv file
csv_string = sys.stdin.read()
x_column = sys.stdin.read()
y_column = sys.stdin.read()

# execute the import function on the csv_string
try :
    result = importCSV(csv_string, x_column, y_column)

    # return result when success
    print(result)
except Exception as e:

    # return exception when error
    print(e)
