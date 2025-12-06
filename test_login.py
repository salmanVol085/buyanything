import requests

url = "http://localhost:8000/api/v1/login/access-token"
data = {
    "username": "admin@example.com",
    "password": "admin123"
}

try:
    response = requests.post(url, data=data)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.json()}")
except Exception as e:
    print(f"Error: {e}")
