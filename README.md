# 🧪 Microplastic Detection & Quantification using YOLOv8

> **An AI-powered computer vision system for automated detection, localization, and quantification of microplastic particles in water-sample imagery.**

Microplastic pollution is difficult to monitor at scale because particle identification and counting can require substantial manual effort. This project applies **YOLOv8-based object detection** to automate the identification and counting of microplastic particles from microscopy/sample images and video streams.

The system supports **image detection, video inference, real-time webcam detection, particle counting, visualization, and quantitative result export**, providing a foundation for automated environmental monitoring workflows.

---

## ✨ Key Capabilities

* 🔍 **Microplastic Object Detection** using YOLOv8
* 🖼️ **Image Inference** with bounding-box localization
* 🎥 **Video Analysis** for frame-by-frame detection
* 📹 **Real-Time Detection** through webcam/video streams
* 🔢 **Automated Particle Counting**
* 📊 **Training & Evaluation Metrics**
* 📈 Loss curves and detection performance visualization
* 🧮 Confidence-based detection filtering
* 📁 **CSV Export** for downstream analysis
* 🧪 Designed for environmental and laboratory imaging workflows
* ⚡ GPU-accelerated training and inference through PyTorch

---

# 🧠 System Overview

```text
                 ┌──────────────────────┐
                 │   Microplastic Data  │
                 │ Images / Annotations │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │ Dataset Preparation  │
                 │ YOLO Annotation      │
                 │ Train / Val Split    │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │    YOLOv8 Training   │
                 │      PyTorch         │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │   Trained Detector   │
                 │      best.pt         │
                 └──────────┬───────────┘
                            │
              ┌─────────────┼─────────────┐
              ▼             ▼             ▼
        ┌──────────┐  ┌──────────┐  ┌──────────┐
        │  Image   │  │  Video   │  │  Webcam  │
        │ Inference│  │ Analysis │  │  Stream  │
        └────┬─────┘  └────┬─────┘  └────┬─────┘
             │             │             │
             └─────────────┼─────────────┘
                           ▼
                 ┌──────────────────────┐
                 │ Detection + Counting │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │ Quantitative Results │
                 │ Visualization / CSV  │
                 └──────────────────────┘
```

---

# 🔬 How It Works

The pipeline consists of five primary stages:

### 1. Dataset Preparation

The system uses a labeled microplastic image dataset containing bounding-box annotations.

Images are organized into training and validation sets using the YOLO annotation format.

```text
dataset/
├── train/
│   ├── images/
│   └── labels/
├── valid/
│   ├── images/
│   └── labels/
└── data.yaml
```

### 2. Model Training

YOLOv8 is trained to identify microplastic particles directly from the input imagery.

The training process learns:

* Particle appearance
* Shape and texture characteristics
* Spatial localization
* Object boundaries
* Confidence scores

The resulting model weights are stored in:

```text
runs/detect/train2/weights/
├── best.pt
└── last.pt
```

### 3. Detection

The trained detector processes an image/video frame and returns:

```text
Bounding Box
Class
Confidence Score
```

Example:

```text
Microplastic #1 → Confidence: 0.91
Microplastic #2 → Confidence: 0.87
Microplastic #3 → Confidence: 0.94
```

### 4. Quantification

Detected bounding boxes are used to automatically estimate the number of visible particles.

```text
Input Image
     ↓
YOLOv8 Detection
     ↓
Confidence Filtering
     ↓
Bounding Boxes
     ↓
Particle Count
     ↓
CSV / Visualization
```

### 5. Video & Real-Time Analysis

The same inference pipeline can process video streams frame-by-frame, enabling continuous monitoring and live particle-count visualization.

---

# 🛠️ Technology Stack

| Component         | Technology           |
| ----------------- | -------------------- |
| Programming       | Python               |
| Deep Learning     | PyTorch              |
| Object Detection  | YOLOv8               |
| Computer Vision   | OpenCV               |
| Data Analysis     | Pandas               |
| Visualization     | Matplotlib           |
| Model Framework   | Ultralytics          |
| Annotation Format | YOLO                 |
| Output            | Images / Video / CSV |

---

# 📂 Project Structure

```text
microplastic-detection/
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
│
├── videos/
│
├── requirements.txt
│
└── README.md
```

---

# ⚙️ Installation

## 1. Clone the Repository

```bash
git clone https://github.com/your-username/microplastic-detection.git
cd microplastic-detection
```

## 2. Create a Virtual Environment

### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

### Linux / macOS

```bash
python3 -m venv venv
source venv/bin/activate
```

## 3. Install Dependencies

```bash
pip install ultralytics opencv-python matplotlib pandas
```

Or, if a `requirements.txt` file is provided:

```bash
pip install -r requirements.txt
```

---

# 🏋️ Model Training

Configure the dataset path and parameters inside:

```text
dataset/data.yaml
```

Then run:

```bash
python scripts/train_model.py
```

The training pipeline generates:

```text
runs/detect/train2/
```

including model weights, metrics, plots, and evaluation outputs.

The primary trained model is:

```text
runs/detect/train2/weights/best.pt
```

---

# 🖼️ Image Detection

Run inference on an image using:

```bash
python scripts/detect_image.py
```

The detector produces annotated images containing bounding boxes around detected microplastic particles.

Results are saved under:

```text
runs/detect/predict/
```

---

# 🔢 Automated Microplastic Counting

To count detected particles:

```bash
python scripts/count_microplastics.py
```

Example output:

```text
Image 1 → 8 microplastics detected
Image 2 → 12 microplastics detected
Image 3 → 6 microplastics detected
```

The counting pipeline can also be extended to export structured results:

```csv
image_name,particle_count
sample_01.jpg,8
sample_02.jpg,12
sample_03.jpg,6
```

This makes the detection pipeline suitable for downstream statistical and environmental analysis.

---

# 🎥 Real-Time Detection

Launch webcam-based detection:

```bash
python scripts/realtime_detection.py
```

The system performs inference on incoming frames and displays:

```text
┌─────────────────────────────┐
│                             │
│     Detected Particles      │
│       ┌───────┐             │
│       │   MP  │             │
│       └───────┘             │
│                             │
│  Microplastics: 7           │
└─────────────────────────────┘
```

The same pipeline can be adapted for recorded videos and laboratory imaging systems.

---

# 📊 Model Evaluation

The model can be evaluated using standard object-detection metrics:

### Precision

Measures the proportion of predicted microplastics that are actually microplastics.

### Recall

Measures the proportion of actual microplastics detected by the model.

### mAP

Mean Average Precision evaluates detection performance across confidence thresholds and IoU thresholds.

Additional training outputs include:

* Training loss
* Validation loss
* Precision
* Recall
* mAP@50
* mAP@50–95
* Confusion matrix
* Precision–Recall curves
* F1 curves

Training artifacts are available under:

```text
runs/detect/train2/
```

> **Note:** Actual metric values should be reported here once the final training run is established. Avoid publishing placeholder or unverified performance numbers.

---

# 📈 Results & Visualization

The project generates visual outputs that make model behavior easier to inspect.

Typical outputs include:

```text
Training Curves
       ↓
Confusion Matrix
       ↓
Precision / Recall
       ↓
mAP Evaluation
       ↓
Annotated Predictions
       ↓
Particle Counts
```

This allows both qualitative and quantitative evaluation of the detector.

---

# 🌊 Potential Applications

The system can serve as a foundation for:

### Environmental Monitoring

Automated screening of environmental water samples for microplastic particles.

### Marine Pollution Research

Supporting large-scale analysis of microplastic contamination in coastal and marine environments.

### Laboratory Automation

Reducing manual particle-counting workload in microscopy-based workflows.

### Water Quality Analysis

Generating structured particle-detection data for subsequent environmental analysis.

### Research & Data Collection

Creating machine-readable detection datasets for further ecological and pollution research.

---

# ⚠️ Current Limitations

The current system primarily performs **visual object detection and counting**.

A detected object should not automatically be interpreted as a chemically confirmed microplastic particle.

Real-world deployment would require additional validation such as:

* Improved imaging protocols
* Larger and more diverse datasets
* Different particle shapes and sizes
* Different lighting conditions
* Transparent/translucent particles
* Background-noise handling
* Laboratory validation
* Spectroscopic or chemical confirmation where required

Therefore, the current system should be considered an **automated visual screening and quantification tool**, rather than a complete chemical identification system.

---

# 🚀 Future Roadmap

## V2 — Robust Detection

* Larger multi-source dataset
* Data augmentation
* Hard-negative mining
* Small-object detection optimization
* Improved confidence calibration
* Cross-domain evaluation
* Automated dataset quality checks

## V3 — Intelligent Analysis

* Particle size estimation
* Shape analysis
* Morphological classification
* Multi-class polymer classification
* Temporal tracking across video frames
* Concentration estimation
* Statistical reporting

## V4 — Deployment Platform

```text
                  ┌─────────────────┐
                  │   Web Dashboard │
                  └────────┬────────┘
                           │
                 ┌─────────▼─────────┐
                 │ Inference Backend  │
                 │      FastAPI       │
                 └─────────┬─────────┘
                           │
                 ┌─────────▼─────────┐
                 │    YOLOv8 Model   │
                 └─────────┬─────────┘
                           │
          ┌────────────────┼────────────────┐
          ▼                ▼                ▼
       Images           Videos          Live Camera
```

Potential additions:

* FastAPI inference service
* React/Next.js dashboard
* Docker deployment
* Cloud inference
* GPU acceleration
* Edge deployment using NVIDIA Jetson
* Experiment tracking
* Database-backed sample management
* Automated PDF/CSV reports
* REST API for laboratory integration

---

# 🧪 Towards a Research-Grade System

A future version could evolve beyond simple detection into a complete **microplastic analysis platform**.

For example:

```text
Water Sample
     ↓
Image Acquisition
     ↓
Particle Detection
     ↓
Particle Tracking
     ↓
Size & Shape Analysis
     ↓
Visual Classification
     ↓
Concentration Estimation
     ↓
Sample-Level Analytics
     ↓
Research Dashboard
```

This would transform the project from an isolated YOLOv8 experiment into a more complete environmental AI workflow.

---

# 📚 Dataset

The current implementation uses a **Roboflow-hosted microplastic dataset** containing images with YOLO-compatible bounding-box annotations.

Before publishing the repository, add the exact dataset URL, dataset version, license, number of images, class definitions, and train/validation/test split here.

```text
Dataset:
Source:
Version:
Classes:
Training Images:
Validation Images:
Test Images:
License:
```

---

# 📖 References

* Ultralytics YOLO documentation
* YOLO object-detection research literature
* Research literature on automated microplastic detection
* Computer vision approaches for environmental monitoring

---

# 👨‍💻 Author

**Gaurav Malhotra**

CSE — Data Science

---

# ⭐ Project Highlights

```text
Computer Vision
       +
Deep Learning
       +
Object Detection
       +
Environmental AI
       +
Automated Quantification
       +
Real-Time Inference
       +
Data Analytics
```

**Microplastic Detection using YOLOv8** demonstrates how modern computer vision can be applied to automate particle detection and quantitative analysis in environmental monitoring workflows.
