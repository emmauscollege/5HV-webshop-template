# (Her)start de webshop: maakt de database opnieuw en start de server.

echo "Server stoppen (als hij draait)..."
pkill -f api/index.js

echo "Database opnieuw maken uit db/create.sql..."
rm -f db/my.db
sqlite3 db/my.db < db/create.sql

echo "Server starten..."
node api/index.js
