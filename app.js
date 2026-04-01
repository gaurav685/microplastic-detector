/* ═══════════════════════════════════════════════════════════════
   MicroPlastic Detector – Frontend Logic
   ═══════════════════════════════════════════════════════════════ */

const isLocalFile = window.location.protocol === "file:";
const API_BASE = isLocalFile ? "http://127.0.0.1:8000" : window.location.origin;

const IMAGE_EXTS = new Set(["jpg", "jpeg", "png", "bmp", "webp", "tiff"]);
const VIDEO_EXTS = new Set(["mp4", "avi", "mov", "mkv", "wmv", "flv"]);

// ── DOM refs ────────────────────────────────────────────────────
const uploadZone      = document.getElementById("uploadZone");
const fileInput       = document.getElementById("fileInput");
const filePreview     = document.getElementById("filePreview");
const previewThumb    = document.getElementById("previewThumb");
const previewName     = document.getElementById("previewName");
const previewSize     = document.getElementById("previewSize");
const previewType     = document.getElementById("previewType");
const btnRemove       = document.getElementById("btnRemove");
const btnDetect       = document.getElementById("btnDetect");
const uploadSection   = document.getElementById("uploadSection");
const loadingSection  = document.getElementById("loadingSection");
const loaderText      = document.getElementById("loaderText");
const resultsSection  = document.getElementById("resultsSection");
const btnNewAnalysis  = document.getElementById("btnNewAnalysis");
const toast           = document.getElementById("toast");
const toastMsg        = document.getElementById("toastMsg");
const toastClose      = document.getElementById("toastClose");

let selectedFile = null;

// ── Particles ───────────────────────────────────────────────────
(function initParticles() {
    const container = document.getElementById("particles");
    const colors = ["#34d399", "#22d3ee", "#a78bfa", "#fbbf24", "#fb7185"];
    for (let i = 0; i < 40; i++) {
        const p = document.createElement("div");
        p.classList.add("particle");
        const size = 2 + Math.random() * 4;
        p.style.width = size + "px";
        p.style.height = size + "px";
        p.style.left = Math.random() * 100 + "%";
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        p.style.animationDuration = 12 + Math.random() * 20 + "s";
        p.style.animationDelay = Math.random() * 15 + "s";
        container.appendChild(p);
    }
})();

// ── Drag & Drop ─────────────────────────────────────────────────
uploadZone.addEventListener("click", () => fileInput.click());

uploadZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    uploadZone.classList.add("dragover");
});

uploadZone.addEventListener("dragleave", () => {
    uploadZone.classList.remove("dragover");
});

uploadZone.addEventListener("drop", (e) => {
    e.preventDefault();
    uploadZone.classList.remove("dragover");
    if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
});

fileInput.addEventListener("change", () => {
    if (fileInput.files.length) handleFile(fileInput.files[0]);
});

// ── File Selection ──────────────────────────────────────────────
function handleFile(file) {
    const ext = file.name.split(".").pop().toLowerCase();
    const isImage = IMAGE_EXTS.has(ext);
    const isVideo = VIDEO_EXTS.has(ext);

    if (!isImage && !isVideo) {
        showToast(`Unsupported file type ".${ext}". Upload an image or video.`);
        return;
    }

    selectedFile = file;

    // Show preview
    previewName.textContent = file.name;
    previewSize.textContent = formatSize(file.size);
    previewType.textContent = isImage ? "Image" : "Video";

    previewThumb.innerHTML = "";
    if (isImage) {
        const img = document.createElement("img");
        img.src = URL.createObjectURL(file);
        previewThumb.appendChild(img);
    } else {
        const vid = document.createElement("video");
        vid.src = URL.createObjectURL(file);
        vid.muted = true;
        vid.preload = "metadata";
        vid.addEventListener("loadeddata", () => vid.currentTime = 0.5);
        previewThumb.appendChild(vid);
    }

    filePreview.classList.remove("hidden");
    uploadZone.style.display = "none";
}

btnRemove.addEventListener("click", resetUpload);

function resetUpload() {
    selectedFile = null;
    fileInput.value = "";
    filePreview.classList.add("hidden");
    uploadZone.style.display = "";
    previewThumb.innerHTML = "";
}

// ── Detect Button ───────────────────────────────────────────────
btnDetect.addEventListener("click", async () => {
    if (!selectedFile) return;

    const ext = selectedFile.name.split(".").pop().toLowerCase();
    const isImage = IMAGE_EXTS.has(ext);

    // Show loading
    uploadSection.classList.add("hidden");
    resultsSection.classList.add("hidden");
    loadingSection.classList.remove("hidden");
    loaderText.textContent = isImage
        ? "Analyzing image for microplastics…"
        : "Processing video frames — this may take a moment…";

    const formData = new FormData();
    formData.append("file", selectedFile);

    const endpoint = isImage ? "/detect/image" : "/detect/video";

    try {
        const resp = await fetch(API_BASE + endpoint, {
            method: "POST",
            body: formData,
        });

        if (!resp.ok) {
            const err = await resp.json().catch(() => ({}));
            throw new Error(err.detail || `Server error (${resp.status})`);
        }

        const data = await resp.json();
        loadingSection.classList.add("hidden");

        if (isImage) {
            renderImageResults(data);
        } else {
            renderVideoResults(data);
        }

        resultsSection.classList.remove("hidden");
        resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
        loadingSection.classList.add("hidden");
        uploadSection.classList.remove("hidden");
        showToast(err.message || "Detection failed. Please try again.");
    }
});

// ── Render Image Results ────────────────────────────────────────
function renderImageResults(data) {
    // Stats
    document.getElementById("statTotal").textContent = data.total_count;
    document.getElementById("statConfidence").textContent = (data.avg_confidence * 100).toFixed(1) + "%";
    document.getElementById("statNano").textContent = data.size_distribution.nano;
    document.getElementById("statSmall").textContent = data.size_distribution.small;
    document.getElementById("statMedium").textContent = data.size_distribution.medium;
    document.getElementById("statLarge").textContent = data.size_distribution.large;

    // Size distribution chart
    updateSizeChart(data.size_distribution, data.total_count);

    // Annotated image
    const mediaContainer = document.getElementById("resultMedia");
    mediaContainer.innerHTML = "";
    const img = document.createElement("img");
    img.src = "data:image/jpeg;base64," + data.annotated_image;
    img.alt = "Annotated result with microplastic detections";
    mediaContainer.appendChild(img);
    document.getElementById("resultMediaCard").classList.remove("hidden");

    // Detections table
    const tableCard = document.getElementById("tableCard");
    const tbody = document.getElementById("detectionsBody");
    tbody.innerHTML = "";

    if (data.detections.length > 0) {
        data.detections.forEach((d, idx) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${idx + 1}</td>
                <td>${d.class_name}</td>
                <td>
                    <span class="conf-bar">
                        <span class="conf-bar-track"><span class="conf-bar-fill" style="width:${(d.confidence * 100).toFixed(0)}%"></span></span>
                        ${(d.confidence * 100).toFixed(1)}%
                    </span>
                </td>
                <td><span class="size-badge ${d.size_category.toLowerCase()}">${d.size_category}</span></td>
                <td>${d.area_px.toLocaleString()}</td>
                <td style="font-size:0.75rem;color:var(--text-muted)">(${d.bbox.x1}, ${d.bbox.y1}) → (${d.bbox.x2}, ${d.bbox.y2})</td>
            `;
            tbody.appendChild(tr);
        });
        tableCard.classList.remove("hidden");
    } else {
        tableCard.classList.add("hidden");
    }

    // Hide video-only sections
    document.getElementById("timelineCard").classList.add("hidden");
}

// ── Render Video Results ────────────────────────────────────────
function renderVideoResults(data) {
    // Stats
    document.getElementById("statTotal").textContent = data.total_detections;
    document.getElementById("statConfidence").textContent = (data.avg_confidence * 100).toFixed(1) + "%";
    document.getElementById("statNano").textContent = data.size_distribution.nano;
    document.getElementById("statSmall").textContent = data.size_distribution.small;
    document.getElementById("statMedium").textContent = data.size_distribution.medium;
    document.getElementById("statLarge").textContent = data.size_distribution.large;

    // Size distribution chart
    updateSizeChart(data.size_distribution, data.total_detections);

    // Annotated video download
    const mediaContainer = document.getElementById("resultMedia");
    mediaContainer.innerHTML = "";

    const infoDiv = document.createElement("div");
    infoDiv.style.padding = "24px";
    infoDiv.style.textAlign = "center";

    // Video extra stats
    const extraHtml = `
        <div class="video-extra-stats">
            <div class="video-stat-pill">
                <div><div class="vs-label">Frames Processed</div><div class="vs-value">${data.total_frames_processed}</div></div>
            </div>
            <div class="video-stat-pill">
                <div><div class="vs-label">Avg Detections/Frame</div><div class="vs-value">${data.avg_detections_per_frame.toFixed(2)}</div></div>
            </div>
            <div class="video-stat-pill">
                <div><div class="vs-label">Original File</div><div class="vs-value">${data.original_filename}</div></div>
            </div>
        </div>
    `;
    infoDiv.innerHTML = extraHtml;

    // Download button
    const dlBtn = document.createElement("a");
    dlBtn.href = API_BASE + "/download/video/" + data.annotated_video_filename;
    dlBtn.download = data.annotated_video_filename;
    dlBtn.className = "btn-detect";
    dlBtn.style.display = "inline-flex";
    dlBtn.style.width = "auto";
    dlBtn.style.textDecoration = "none";
    dlBtn.innerHTML = `<span>⬇️</span> Download Annotated Video`;
    infoDiv.appendChild(dlBtn);

    mediaContainer.appendChild(infoDiv);
    document.getElementById("resultMediaCard").classList.remove("hidden");

    // Timeline chart
    const timelineCard = document.getElementById("timelineCard");
    const timelineChart = document.getElementById("timelineChart");
    timelineChart.innerHTML = "";

    if (data.frame_results.length > 0) {
        const maxCount = Math.max(...data.frame_results.map(f => f.detection_count), 1);

        data.frame_results.forEach(f => {
            const bar = document.createElement("div");
            bar.className = "timeline-bar";
            const pct = (f.detection_count / maxCount) * 100;
            bar.style.height = Math.max(pct, 3) + "%";
            bar.setAttribute("data-tooltip", `${f.timestamp_sec}s — ${f.detection_count} detected`);
            timelineChart.appendChild(bar);
        });

        timelineCard.classList.remove("hidden");
    } else {
        timelineCard.classList.add("hidden");
    }

    // Hide image-only sections
    document.getElementById("tableCard").classList.add("hidden");
}

// ── Size Distribution Chart ─────────────────────────────────────
function updateSizeChart(dist, total) {
    const max = Math.max(dist.nano, dist.small, dist.medium, dist.large, 1);

    animateBar("barNano", dist.nano, max);
    animateBar("barSmall", dist.small, max);
    animateBar("barMedium", dist.medium, max);
    animateBar("barLarge", dist.large, max);

    document.getElementById("barNanoVal").textContent = dist.nano;
    document.getElementById("barSmallVal").textContent = dist.small;
    document.getElementById("barMediumVal").textContent = dist.medium;
    document.getElementById("barLargeVal").textContent = dist.large;
}

function animateBar(id, value, max) {
    const el = document.getElementById(id);
    // Start at 0 then animate
    el.style.width = "0%";
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            el.style.width = ((value / max) * 100) + "%";
        });
    });
}

// ── New Analysis ────────────────────────────────────────────────
btnNewAnalysis.addEventListener("click", () => {
    resultsSection.classList.add("hidden");
    resetUpload();
    uploadSection.classList.remove("hidden");
    uploadSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

// ── Toast ───────────────────────────────────────────────────────
function showToast(msg) {
    toastMsg.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => toast.classList.add("hidden"), 6000);
}

toastClose.addEventListener("click", () => toast.classList.add("hidden"));

// ── Helpers ─────────────────────────────────────────────────────
function formatSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}
