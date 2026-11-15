# Development notes

For development on any Linux machine first build icons and container by running ``make``,
ant run the following two servers afterwards:

mitmdump --listen-port 8000 --mode reverse:https://opencampingmap.org
./nodejs-campmap.js -u http://127.0.0.1:8000/getcampsites -d http://127.0.0.1:8000/getimportdate -f http://127.0.0.1:8000

To run nodejs-campmap.js inside a container use:
podman run  --replace --name campmap-srv --network=host -v .:/opt/ocm/map campmap-srv \
-u http://127.0.0.1:8000/getcampsites -d http://127.0.0.1:8000/getimportdate -f http://127.0.0.1:8000


To view the map point your Browser to http://localhost:54445/

This will use the database from https://opencampingmap.org while running the
client-code on your own machine.

It is also possible to use a local poi-database!

For this purpose just run get-campsites.cgi
from osmpoidb with the -s option instead of mitmdump:
/path/to/osmpoidb/get-campsites.cgi -s
