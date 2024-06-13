import sys
import pandas as pd
import geopandas as gpd
from json import loads
from io import StringIO

def importCSV(csv_string, x_column, y_column, decimal, seperator, dataheader):
    
    # split csv_string into rows by newline
    csv_string_rows = csv_string.split('\n')
    
    # seperator and decimal can not have the same value
    if seperator == decimal and seperator != None:
        return "Exception! Make sure to pass different values for seperator and decimal!"
    
    # check, if the header parameter has a value, if not it stays at None --> no header
    if dataheader != None:
        dataheader = 0

    # when no input for seperator is passed, find the seperator automatically
    if seperator == None:
        # count accurance of comma and semicolon in header (row with columns) and take the one with higher accurance as sep
        # idea: columns in header do usually not contain values with comma 
        count_comma_sep_header = csv_string_rows[0].count(',')
        count_semicolon_sep_header = csv_string_rows[0].count(';')
        
        if count_comma_sep_header > count_semicolon_sep_header:
            seperator = ','
            decimal = '.'
        elif count_comma_sep_header < count_semicolon_sep_header:
            csv_string = csv_string.replace(',', '.') # replace comas in digits with points
            seperator = ';'
            decimal = '.'
        # when the amount is equal, check if decimal is passed by user
        else:
            # if decimal is coma, assume the seperator to be a semicolon
            if decimal == ',':
                seperator = ';'
            # if the decimal parameter is None or a point, there is no way to guess the seperator
            else:
                return "Exception! Unable to read CSV! Please pass values for seperator and decimal."
    # scenario, where user passes a value for seperator parameter
    else:
        if seperator == ';' and decimal == None:
            csv_string = csv_string.replace(',', '.') # replace comas in digits with points
            decimal = '.'
    
    # now try to create dataframe based on seperator, decimal and dataheader
    try:
        df = pd.read_csv(StringIO(csv_string), sep=seperator, decimal=decimal, header=dataheader)
    except:
        return "Exception! The value '" + decimal + "' for decimal and/or '" + seperator + "' for seperator seem to be incorrect!"
    
    # file limit
    # https://doc.arcgis.com/de/iot/ingest/geojson.htm --> 100mb per file
    
    # catch exceptions. The specific exception can be read in the return statement
    if len(df) > 1000:
        return "Exception! CSV file too big! Split it up into multiple smaller files!"
    
    if len(df.columns.tolist()) > 100:
        return "Exception! CSV file too big! Get rid of unnecessary columns!"
    
    if x_column not in df.columns.tolist() or y_column not in df.columns.tolist():
        return "Exception! The value '" + seperator + "' for seperator seems to be incorrect!"
    
    if df[x_column].dtype != "float64" or df[y_column].dtype != "float64":
        return "Exception! The value '" + decimal + "' for decimal seems to be incorrect!"
    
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
decimal = sys.stdin.read()
seperator = sys.stdin.read()
dataheader = sys.stdin.read()

# execute the import function on the csv_string
try :
    result = importCSV(csv_string, x_column, y_column)

    # return result when success
    print(result)
except Exception as e:

    # return exception when error
    print(e)
