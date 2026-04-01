🧪 Microplastic Detection using YOLOv8

A deep learning-based computer vision system to detect and quantify microplastic particles in coastal water samples using YOLOv8.
The project supports image detection, video analysis, real-time detection, and particle counting.

🚀 Features
🔍 Microplastic detection using YOLOv8
🖼️ Image-based detection with bounding boxes
🎥 Video analysis and real-time detection
🔢 Automated microplastic counting
📊 Training metrics (loss curves, confusion matrix)
📁 CSV export (optional for analysis)
🧠 Project Pipeline
Dataset → Training → Model → Detection → Counting → Analysis
🛠️ Tech Stack
Python
YOLOv8 (Ultralytics)
PyTorch
OpenCV
Matplotlib / Pandas
📂 Project Structure
microplastic-detection
│
├── dataset/
│   ├── train/
│   ├── valid/
│   └── data.yaml
│
├── scripts/
│   ├── train_model.py
│   ├── detect_image.py
│   ├── count_microplastics.py
│   └── realtime_detection.py
│
├── runs/
│   └── detect/
│       └── train2/
│           └── weights/
│               ├── best.pt
│               └── last.pt
│
├── results/
├── videos/
└── README.md
📊 Dataset
Source: Roboflow Microplastic Dataset
Format: YOLOv8
Contains labeled images with bounding box annotations
⚙️ Installation
1. Clone the repository
git clone https://github.com/your-username/microplastic-detection.git
cd microplastic-detection
2. Create virtual environment
python -m venv venv
venv\Scripts\activate
3. Install dependencies
pip install ultralytics opencv-python matplotlib pandas
🏋️ Training the Model
python scripts/train_model.py
Trains YOLOv8 on the dataset
Outputs model in:
runs/detect/train2/weights/best.pt
🖼️ Image Detection
python scripts/detect_image.py
Detects microplastics in images
Saves results in:
runs/detect/predict/
🔢 Microplastic Counting
python scripts/count_microplastics.py

Output example:

Image 1: 8 microplastics detected
Image 2: 12 microplastics detected
🎥 Real-Time Detection (Webcam)
python scripts/realtime_detection.py
Detects microplastics live
Displays count per frame
📈 Results
Achieved strong detection performance using YOLOv8
Metrics evaluated:
Precision
Recall
mAP (Mean Average Precision)

👉 Training outputs available in:

runs/detect/train2/
🌍 Applications
Environmental monitoring
Marine pollution analysis
Water quality assessment
Automated microplastic research
🔮 Future Improvements
Larger and more diverse datasets
Edge deployment (Jetson / Raspberry Pi)
Web dashboard for visualization
Cloud-based monitoring system
📚 References
Redmon et al., You Only Look Once: Unified, Real-Time Object Detection
Bochkovskiy et al., YOLOv4: Optimal Speed and Accuracy
Ultralytics YOLOv8 Documentation
Research on microplastic detection using CNNs
👨‍💻 Author

Gaurav Malhotra
