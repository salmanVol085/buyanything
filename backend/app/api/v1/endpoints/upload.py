import shutil
import os
import uuid
from typing import Any
from fastapi import APIRouter, UploadFile, File, HTTPException
from app.core.config import settings

router = APIRouter()

@router.post("/", response_model=dict)
def upload_file(
    file: UploadFile = File(...)
) -> Any:
    """
    Upload a file to the media directory.
    Returns the file URL.
    """
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")
    
    # Generate unique filename
    file_ext = os.path.splitext(file.filename)[1]
    filename = f"{uuid.uuid4()}{file_ext}"
    
    # Ensure upload directory exists
    upload_dir = "app/media/products"
    os.makedirs(upload_dir, exist_ok=True)
    
    file_path = os.path.join(upload_dir, filename)
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    # Construct URL (assuming local mounting for now)
    # real-world would likely use S3 or similar
    file_url = f"/media/products/{filename}"
    
    return {"url": file_url}
