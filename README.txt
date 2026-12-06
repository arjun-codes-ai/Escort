# EcoSort AI - Hackathon Starter Project

## What is included
- Responsive website for laptop and mobile
- Image upload / phone camera picker
- Real image classification integration using a Teachable Machine image model
- Disposal suggestions based on the model's class label
- Local scan counter

## Important
The website UI works immediately, but AI scanning stays disabled until you train and add your own model. Do not present the scanner as AI-powered until the trained model is connected and tested.

## Step 1: Open the website
1. Extract this ZIP.
2. Open the `ecosort_ai` folder in VS Code.
3. Install the VS Code extension called **Live Server**.
4. Right-click `index.html` and choose **Open with Live Server**.
5. Keep internet connected because the Teachable Machine library and Google Fonts load from a CDN.

You can also use another local web server. Opening the HTML directly as a file may prevent model loading.

## Step 2: Train your AI model
1. Open https://teachablemachine.withgoogle.com/
2. Choose **Get Started** > **Image Project** > **Standard image model**.
3. Create these five classes with exactly these names:
   - Organic
   - Plastic
   - Paper
   - Cardboard
   - Metal
4. Add a variety of photos for each class. Aim for at least 30-50 varied images per class for a first prototype. Use different backgrounds, angles and lighting. Avoid putting multiple waste types in one photo.
5. Click **Train Model** and test it with new images that were not used for training.
6. Choose **Export Model** > **Tensorflow.js** > **Download my model**.
7. Unzip the downloaded model. Copy `model.json`, `metadata.json`, and all `.bin` weight files into this project's `model` folder. Keep their names unchanged.
8. Refresh the website. The status should say **AI model connected**.

## Step 3: Test honestly
Test with at least five new photos per category. Note correct and incorrect predictions. If a result is wrong, try adding more varied training images and train again. The confidence score is the model's confidence, not a guarantee of correctness.

## Project files
- `index.html` - page structure
- `style.css` - responsive design
- `script.js` - image upload, model loading, predictions and disposal suggestions
- `model/` - put exported Teachable Machine model files here

## Limitations / future scope
- This is a prototype, not a certified waste-management system.
- Local recycling rules differ; users should follow their municipal guidance.
- Add a database, verified local recycling locations, multilingual support and a more diverse dataset in future versions.
