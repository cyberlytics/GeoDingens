import sys
import pandas as pd
import json
from io import StringIO

def convertCsvToJSON (csv, decimal, sep, header):
    """
    convertCsvToJSON:   Reads a csv file into a dataframe and exports it to a json including its schema and the first
                        5 rows.
    params:             csv:        The csv file to read as string
                        decimal:    The char of decimals
                        sep:        The char of colum separators
                        header:     Is there a header line or not (bool)
    returns:            A json of format "data":{...}, "schema":{...}
    """
    df = pd.read_csv(csv, decimal=decimal, sep=sep, header=0 if header else None)

    result_json = df.head(5).to_json(orient='table')
    return json.dumps(result_json)

# read data coming from node
params = json.loads(sys.stdin.read())

try:
    data = params['datafile']
    decimal = params['decimal']
    sep = params['separator']
    header = params['dataheader']

    result = convertCsvToJSON(StringIO(data), decimal, sep, header)

    # return result when success
    print(result)

except Exception as e:
     # return exception when error
     print(e)