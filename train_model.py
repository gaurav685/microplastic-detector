from ultralytics import YOLO

if __name__ == '__main__':
    # Resume from the best weights of train3
    model = YOLO("runs/detect/train3/weights/best.pt")


    model.train(
        data="dataset/data.yaml",
        epochs=50,
        imgsz=640,
        batch=16,
        device=0,          # Force CUDA GPU training
        patience=15,
        optimizer="AdamW",
        lr0=0.001,
        lrf=0.01,
        warmup_epochs=3,
        # Augmentation
        flipud=0.5,
        fliplr=0.5,
        mosaic=1.0,
        mixup=0.15,
        copy_paste=0.1,
        degrees=15,
        translate=0.15,
        scale=0.6,
        hsv_h=0.015,
        hsv_s=0.7,
        hsv_v=0.4,
        # Training settings
        name="train4",
        exist_ok=True,
        plots=True,
        verbose=True,
    )