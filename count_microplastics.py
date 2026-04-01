from ultralytics import YOLO


model = YOLO("runs/detect/train2/weights/best.pt")


results = model.predict(source="dataset/valid/images")

image_id = 1

for r in results:
    count = len(r.boxes)
    print(f"Image {image_id}: {count} microplastics detected")
    image_id += 1
    