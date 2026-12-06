const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const scanButton = document.getElementById("scanButton");
const modelStatus = document.getElementById("modelStatus");
const scanMessage = document.getElementById("scanMessage");
const emptyResult = document.getElementById("emptyResult");
const resultBox = document.getElementById("result");
let selectedImage = null;
let model = null;

const disposalTips = {
  organic: "Place food scraps and garden waste in the wet-waste/compost bin. Follow your local collection rules.",
  plastic: "Empty and rinse the item if appropriate, then place it in the dry recyclable waste stream. Check local recycling rules.",
  paper: "Keep it clean and dry, then place it with paper recyclables. Greasy or wet paper may not be recyclable.",
  cardboard: "Flatten clean, dry cardboard and keep it with paper/cardboard recyclables.",
  metal: "Empty the container and place it with metal recyclables if accepted by your local collection service.",
  default: "Check your local waste collection rules before disposal. Keep recyclable items clean and separate."
};

function categoryTip(label) {
  const value = label.toLowerCase();
  for (const key of Object.keys(disposalTips)) {
    if (value.includes(key)) return disposalTips[key];
  }
  if (value.includes("food") || value.includes("banana") || value.includes("leaf")) return disposalTips.organic;
  if (value.includes("bottle") || value.includes("wrapper")) return disposalTips.plastic;
  return disposalTips.default;
}

imageInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    scanMessage.textContent = "Please choose a valid image file.";
    return;
  }
  selectedImage = file;
  preview.src = URL.createObjectURL(file);
  preview.style.display = "block";
  document.getElementById("fileNote").textContent = file.name;
  scanButton.disabled = !model;
  scanMessage.textContent = model ? "Image ready. Press Scan waste." : "Image ready. Add your trained AI model to enable scanning.";
  emptyResult.classList.remove("hidden");
  resultBox.classList.add("hidden");
});

async function loadModel() {
  try {
    if (!window.tmImage) throw new Error("AI library did not load. Check your internet connection.");
    model = await tmImage.load("./model/model.json", "./model/metadata.json");
    modelStatus.textContent = "AI model connected";
    modelStatus.style.color = "#167444";
    modelStatus.style.background = "#eaf7ef";
    scanButton.disabled = !selectedImage;
    scanMessage.textContent = "AI model ready. Upload an image to scan.";
  } catch (error) {
    modelStatus.textContent = "AI model not connected";
    scanMessage.textContent = "To enable real AI scanning, train a model and add its files to the model folder. See README.";
    console.info("Model setup:", error.message);
  }
}

scanButton.addEventListener("click", async () => {
  if (!model || !selectedImage) return;
  scanButton.disabled = true;
  scanButton.textContent = "Scanning...";
  scanMessage.textContent = "Analysing image...";
  try {
    const imageElement = new Image();
    imageElement.src = preview.src;
    await new Promise((resolve, reject) => {
      imageElement.onload = resolve;
      imageElement.onerror = reject;
    });
    const predictions = await model.predict(imageElement);
    predictions.sort((a, b) => b.probability - a.probability);
    const best = predictions[0];
    const confidence = Math.round(best.probability * 100);
    document.getElementById("className").textContent = best.className;
    document.getElementById("confidence").textContent = "Model confidence: " + confidence + "%";
    document.getElementById("advice").textContent = categoryTip(best.className);
    emptyResult.classList.add("hidden");
    resultBox.classList.remove("hidden");
    const oldCount = Number(localStorage.getItem("ecosortCount") || 0) + 1;
    localStorage.setItem("ecosortCount", oldCount);
    document.getElementById("scanCount").textContent = oldCount;
    scanMessage.textContent = confidence < 55 ? "Low confidence. Try a clearer photo with one item." : "Scan complete.";
  } catch (error) {
    scanMessage.textContent = "Could not scan this image. Try another clear photo.";
    console.error(error);
  } finally {
    scanButton.disabled = false;
    scanButton.textContent = "Scan waste";
  }
});

document.getElementById("scanCount").textContent = localStorage.getItem("ecosortCount") || 0;
loadModel();
const MODEL_URL = "./model/";

let wasteModel;

async function loadWasteModel() {
    try {
        wasteModel = await tmImage.load(
            MODEL_URL + "model.json",
            MODEL_URL + "metadata.json"
        );

        console.log("AI Model Connected Successfully!");

    } catch (error) {
        console.error("Model Error:", error);
    }
}
async function predictWaste() {
    if (!wasteModel) {
        alert("AI Model is loading. Please wait!");
        return;
    }

    if (!preview.src || preview.style.display === "none") {
        alert("Please select an image first!");
        return;
    }

    try {
        const predictions = await wasteModel.predict(preview);
        predictions.sort((a, b) => b.probability - a.probability);

        result.innerText =
            "Waste Type: " + predictions[0].className +
            " (" + (predictions[0].probability * 100).toFixed(2) + "%)";
    } catch (error) {
        console.error(error);
        alert("Scanning failed. Check the browser console.");
    }
}
async function predictWaste() {
    if (!wasteModel) {
        alert("AI Model is loading. Please wait!");
        return;
    }

    if (!preview.src || preview.style.display === "none") {
        alert("Please select an image first!");
        return;
    }

    try {
        const predictions = await wasteModel.predict(preview);
        predictions.sort((a, b) => b.probability - a.probability);

        result.innerText =
            "Waste Type: " + predictions[0].className +
            " (" + (predictions[0].probability * 100).toFixed(2) + "%)";
    } catch (error) {
        console.error(error);
        alert("Scanning failed. Check the browser console.");
    }
}
async function predictWaste() {
    if (!wasteModel) {
        alert("AI Model is loading. Please wait!");
        return;
    }

    if (!preview.src || preview.style.display === "none") {
        alert("Please select an image first!");
        return;
    }

    try {
        const predictions = await wasteModel.predict(preview);
        predictions.sort((a, b) => b.probability - a.probability);

        result.innerText =
            "Waste Type: " + predictions[0].className +
            " (" + (predictions[0].probability * 100).toFixed(2) + "%)";
    } catch (error) {
        console.error(error);
        alert("Scanning failed. Check the browser console.");
    }
}
async function predictWaste() {
    if (!wasteModel) {
        alert("AI Model is loading. Please wait!");
        return;
    }

    if (!preview.src || preview.style.display === "none") {
        alert("Please select an image first!");
        return;
    }

    try {
        const predictions = await wasteModel.predict(preview);
        predictions.sort((a, b) => b.probability - a.probability);

        result.innerText =
            "Waste Type: " + predictions[0].className +
            " (" + (predictions[0].probability * 100).toFixed(2) + "%)";
    } catch (error) {
        console.error(error);
        alert("Scanning failed. Check the browser console.");
    }
}