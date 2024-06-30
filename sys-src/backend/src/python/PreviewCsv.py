import subprocess
from sys import argv, stderr, stdout, stdin, exit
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
    df = pd.read_csv(csv, decimal=decimal, sep=sep, header=0 if header == 'true' else None)

    result_json = df.head(5).to_json(orient='table')
    return json.dumps(result_json)

if __name__ == "__main__":
    if len(argv) == 5:
        data = argv[1]
        decimal = argv[2]
        sep = argv[3]
        header = argv[4]

        try:
            result = convertCsvToJSON(StringIO(data), decimal, sep, header)
            stdout.write(result)
        except Exception as e:
            stderr.write(f"Exception: {e}")
            exit(1)
    else:
        stderr.write("Error: Number of arguments didn't match necessary count of 5")
        exit(1)

    stdout.flush()