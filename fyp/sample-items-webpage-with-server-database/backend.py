# http://localhost:5000/sample-listings

from flask import Flask, render_template, jsonify
from flask_cors import CORS

import sqlite3
import socket

app = Flask(__name__)

CORS(app)  

# Functions to fetch IP address
def get_local_ip():
    try:
        # This connects to a public DNS server, doesn't send data but finds your LAN IP
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))  # Google's DNS
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception as e:
        print(f"Error getting local IP: {e}")
        return "127.0.0.1"

    
@app.route('/get-ip')
def get_ip():
    """Endpoint to return the server's local network IP."""
    return jsonify({"ip": get_local_ip()})

# Function to fetch Rolex-16610 details from the database
def get_rolex_16610_details():
    conn = sqlite3.connect("db/item-auth.db")
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM RolexWatch WHERE rolexWatchType = 'rolex-16610'")
    row = cursor.fetchone()
    conn.close()  

    if row:
        return {
            "rolexWatchType": row[1], 
            "colour": row[2],
            "yearManufactured": row[3],
            "material": row[4],
            "serialNumber": row[5]
        }
    return None

# Function to fetch Rolex-Bluesy details from the database
def get_rolex_bluesy_details():
    conn = sqlite3.connect("db/item-auth.db")
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM RolexWatch WHERE rolexWatchType = 'rolex-bluesy'")
    row = cursor.fetchone()
    conn.close()

    if row:
        return {
            "rolexWatchType": row[1], 
            "colour": row[2],
            "yearManufactured": row[3],
            "material": row[4],
            "serialNumber": row[5]
        }
    return None

"""
# Function to fetch Rolex-ladies details from the database
def get_rolex_ladies_details():
    conn = sqlite3.connect("db/item-auth.db")
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM RolexWatch WHERE rolexWatchType = 'rolex-ladies'")
    row = cursor.fetchone()
    conn.close()  

    if row:
        return {
            "rolexWatchType": row[1], 
            "colour": row[2],
            "yearManufactured": row[3],
            "material": row[4],
            "serialNumber": row[5]
        }
    return None
"""

# Route for sample luxury item listings webpage
@app.route('/sample-listings')
def sample_listings():
    return render_template('sample-rolex-page.html')

# Route for Rolex 16610 webpage
@app.route('/rolex-16610')
def rolex_16610():
    watch_details = get_rolex_16610_details()
    return render_template('rolex-16610.html', watch=watch_details)

# Route for Rolex Bluesy webpage
@app.route('/rolex-bluesy')
def rolex_bluesy():
    watch_details = get_rolex_bluesy_details()
    return render_template('rolex-bluesy.html', watch=watch_details)

"""
# Route for Rolex Ladies webpage
@app.route('/rolex-ladies')
def rolex_ladies():
    watch_details = get_rolex_ladies_details()
    return render_template('rolex-ladies.html', watch=watch_details)
"""

# Allow external devices on the same local area network to access the pages
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False)  

