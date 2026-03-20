import sys
import json
import requests
from deepface import DeepFace
import tempfile


def download_image(url):
    response = requests.get(url)
    temp_file = tempfile.NamedTemporaryFile(delete=False, suffix=".jpg")
    temp_file.write(response.content)
    temp_file.close()
    return temp_file.name


def compare_images(img1_url, img2_url):
    try:
        # download images
        img1_path = download_image(img1_url)
        img2_path = download_image(img2_url)

        # compare using DeepFace
        result = DeepFace.verify(
            img1_path=img1_path,
            img2_path=img2_path,
            model_name="ArcFace"
        )

        confidence = float(1 - result["distance"])
        # custom threshold
        THRESHOLD = 0.6
        return {
            "match": confidence >= THRESHOLD,
            "confidence": confidence
        }
    

    except Exception as e:
        return {
            "error": str(e)
        }


if __name__ == "__main__":
    img1_url = sys.argv[1]
    img2_url = sys.argv[2]

    result = compare_images(img1_url, img2_url)

    print(json.dumps(result))