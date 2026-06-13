const { app, BrowserWindow, Tray, Menu, nativeImage, Notification, screen } = require("electron");
const express = require("express");
const path = require("path");
const fs = require("fs");
const http = require("http");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

let mainWindow = null;
let widgetWindow = null;
let tray = null;
let staticServer = null;
let localPort = null;

const FRONTEND_PORT = process.env.FRONTEND_PORT || "3000";
const BUILD_DIR = path.join(__dirname, "../frontend/build");
const BUILD_PATH = path.join(BUILD_DIR, "index.html");

app.setPath("userData", path.join(app.getPath("appData"), "StudyTrackerPro"));
app.commandLine.appendSwitch("disable-gpu-shader-disk-cache");

function getHash(route) {
    if (!route || route === "/") return "/";
    return route.startsWith("/") ? route : `/${route}`;
}

function startStaticServer() {
    return new Promise((resolve, reject) => {
        const serverApp = express();
        serverApp.use(express.static(BUILD_DIR));
        serverApp.get(/.*/, (req, res) => {
            res.sendFile(BUILD_PATH);
        });

        staticServer = serverApp.listen(0, "127.0.0.1", () => {
            localPort = staticServer.address().port;
            resolve(localPort);
        });

        staticServer.on("error", reject);
    });
}

function checkPort(port) {
    return new Promise((resolve) => {
        const req = http.get(`http://127.0.0.1:${port}`, (res) => {
            resolve(res.statusCode === 200 || res.statusCode === 304);
        });
        req.on("error", () => resolve(false));
        req.setTimeout(1500, () => {
            req.destroy();
            resolve(false);
        });
    });
}

async function findDevPort() {
    const ports = [...new Set([FRONTEND_PORT, "3000", "3001"])];
    for (const port of ports) {
        if (await checkPort(port)) return port;
    }
    return null;
}

async function getAppPort() {
    if (fs.existsSync(BUILD_PATH)) {
        if (!localPort) {
            await startStaticServer();
        }
        return localPort;
    }

    const devPort = await findDevPort();
    if (devPort) return devPort;

    throw new Error("No frontend build found and dev server is not running.");
}

async function loadWindow(win, route) {
    const port = await getAppPort();
    const url = `http://127.0.0.1:${port}/#${getHash(route)}`;
    await win.loadURL(url);
}

function createMainWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        minWidth: 900,
        minHeight: 600,
        title: "Study Tracker Pro",
        show: false,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, "preload.js")
        }
    });

    loadWindow(mainWindow, "/")
        .then(() => mainWindow.show())
        .catch((err) => {
            console.error("Failed to load dashboard:", err.message);
            mainWindow.show();
        });

    mainWindow.webContents.on("did-fail-load", () => {
        mainWindow.show();
    });

    mainWindow.on("closed", () => {
        mainWindow = null;
    });
}

function createWidgetWindow() {
    const { width: screenW } = screen.getPrimaryDisplay().workAreaSize;

    widgetWindow = new BrowserWindow({
        width: 280,
        height: 180,
        x: screenW - 300,
        y: 20,
        alwaysOnTop: true,
        frame: false,
        resizable: false,
        skipTaskbar: true,
        transparent: false,
        show: false,
        title: "Study Timer Widget",
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    widgetWindow.setAlwaysOnTop(true, "screen-saver");

    loadWindow(widgetWindow, "/widget")
        .then(() => widgetWindow.show())
        .catch((err) => {
            console.error("Failed to load widget:", err.message);
            widgetWindow.show();
        });

    widgetWindow.on("closed", () => {
        widgetWindow = null;
    });
}

function createTray() {
    const icon = nativeImage.createEmpty();
    tray = new Tray(icon);

    const contextMenu = Menu.buildFromTemplate([
        {
            label: "Show Dashboard",
            click: () => {
                if (mainWindow) {
                    mainWindow.show();
                    mainWindow.focus();
                } else {
                    createMainWindow();
                }
            }
        },
        {
            label: "Show Widget",
            click: () => {
                if (widgetWindow) {
                    widgetWindow.show();
                } else {
                    createWidgetWindow();
                }
            }
        },
        {
            label: "Widget Only (hide dashboard)",
            click: () => {
                if (mainWindow) mainWindow.hide();
                if (widgetWindow) {
                    widgetWindow.show();
                } else {
                    createWidgetWindow();
                }
            }
        },
        { type: "separator" },
        {
            label: "Quit",
            click: () => app.quit()
        }
    ]);

    tray.setToolTip("Study Tracker Pro");
    tray.setContextMenu(contextMenu);

    tray.on("double-click", () => {
        if (widgetWindow) {
            widgetWindow.show();
        }
    });
}

function showNotification(title, body) {
    if (Notification.isSupported()) {
        new Notification({ title, body }).show();
    }
}

app.whenReady().then(async () => {
    try {
        if (fs.existsSync(BUILD_PATH)) {
            await startStaticServer();
            console.log(`Serving app from http://127.0.0.1:${localPort}`);
        }

        createMainWindow();
        createWidgetWindow();
        createTray();
        showNotification(
            "Study Tracker Pro",
            "Floating widget is active! It stays on top of all apps."
        );
    } catch (err) {
        console.error(err.message);
    }
});

app.on("window-all-closed", () => {
    if (staticServer) staticServer.close();
    if (process.platform !== "darwin") {
        app.quit();
    }
});

app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createMainWindow();
        createWidgetWindow();
    }
});

app.on("before-quit", () => {
    if (staticServer) staticServer.close();
});
