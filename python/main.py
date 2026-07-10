from fastapi import FastAPI
import os

app = FastAPI()
MEDIA_DIR = "/app/media"

@app.get("/")
def read_root():
    return {"message": "Hello from Isolated Python Processor"}

@app.get("/process/{filename}")
def process_image(filename: str):
    file_path = os.path.join(MEDIA_DIR, filename)
    
    # التأكد إن الـ Container قادر يقرا من البارتشن الخارجي وصلاحيات اللينكس مظبوطة
    if os.path.exists(file_path):
        # هنا هتحط كود معالجة الصورة (تغيير حجمها مثلاً)
        return {"status": "Success", "message": f"Processing {filename} from secured partition."}
    else:
        return {"status": "Error", "message": "File not found or Permission Denied!"}