from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return "Bem vindo a API!"