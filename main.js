require("dotenv").config();
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_KEY
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js")
    }
  });

  win.loadFile("index.html");
}

app.whenReady().then(createWindow);

/* AI BACKGROUND */
ipcMain.handle("ai-background", async () => {
  const result = await openai.images.generate({
    model: "gpt-image-1",
    prompt: "Abstract colorful artistic background",
    size: "1024x1024"
  });
  return result.data[0].url;
});

/* AI IMAGE */
ipcMain.handle("ai-image", async (event, prompt) => {
  const result = await openai.images.generate({
    model: "gpt-image-1",
    prompt: prompt,
    size: "1024x1024"
  });
  return result.data[0].url;
});