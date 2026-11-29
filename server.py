from pathlib import Path
from flask import Flask, send_from_directory

ROOT = Path(__file__).resolve().parent
app = Flask(__name__, static_folder=None)

@app.get('/')
def landing_page():
    return send_from_directory(ROOT, 'index.html')

@app.get('/<path:filename>')
def static_files(filename: str):
    return send_from_directory(ROOT, filename)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080)
