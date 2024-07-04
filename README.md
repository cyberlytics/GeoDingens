# WAE-2024SS-TeamWeiß-Geodingens
## Introduction
Geodingens helps users to display and process geodata in form of CSV files with coordinate columns in a map and  in a table. In the architecture, the Svelte frontend communicates with the Node.js backend via the RestAPI routes with Express.js. Leaflet is used in the frontend to visualize the map and the geodata. The backend contains a Python core for processing the imported data or the processing process specified by the user (e.g. sorting). The Geopandas library is primarily used for this. Session tokens are created to send the data processed by the server to the correct client.

## Installation
### Requirements
Make sure to have following requirements installed:
- NPM v10.8.1 <sup>[1]</sup>
- Node v22.4.0 <sup>[1]</sup>
- Python v3.10.12
- pip v22.0.2

If not already installed, use pip to install following python libraries:
```
pip install geopandas
pip install fiona
```

<sup>[1]</sup> To install Node follow the instructions given on https://nodejs.org/en/download/package-manager

### Download
Download the source files using git:
```
git clone git@git.oth-aw.de:geodingensgroup/wae-2024ss-teamweis-geodingens.git
```

### Install necessary packages
First navigate into the backend module
```
cd /wae-2024ss-teamweis-geodingens/sys-src/backend
```
And run the following command to install all needed npm packages
```
npm i
```

Then, do the same for the frontend module
```
cd /wae-2024ss-teamweis-geodingens/sys-src/frontend
npm i
```

## Run application
To run the application, you first need to start the backend:
```
cd /wae-2024ss-teamweis-geodingens/sys-src/backend
npm run start
```
After that, open a new terminal and navigate to and run the frontend module
```
cd /wae-2024ss-teamweis-geodingens/sys-src/frontend
npm run dev
```

You now can access the application in any browser using the following address:
http://localhost:5000/