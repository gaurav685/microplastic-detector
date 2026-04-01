from ultralytics import YOLO

# load trained model
model = YOLO("runs/detect/train2/weights/best.pt")

# run detection
model.predict(
    source="dataset/valid/images",
    conf=0.4,
    save=True
)

print("Detection finished")