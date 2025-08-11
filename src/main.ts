import { app, BrowserWindow, ipcMain, Menu, nativeImage, screen, Tray } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
    app.quit();
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on('ready', () => {

    const primaryDisplay = screen.getPrimaryDisplay();
    const { width: screenWidth, height: screenHeight } = primaryDisplay.workAreaSize;

    const windowWidth = 400;
    const windowHeight = 600;


    // Create the browser window.
    const mainWindow = new BrowserWindow({
        width: windowWidth,
        height: windowHeight,
        x: screenWidth - windowWidth,
        y: screenHeight - windowHeight,
        frame: false,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),

        },
    });

    // and load the index.html of the app.
    if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
        mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
    } else {
        mainWindow.loadFile(path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`));
    }

    ipcMain.on('window-close', (event) => {
        // const window = BrowserWindow.fromWebContents(event.sender);
        mainWindow?.hide();
        // window.close();
    });

    const tray = new Tray(path.join(__dirname, 'icon.png'));
    const contextMenu = Menu.buildFromTemplate([
        { label: 'Показать', click: () => mainWindow.show() },
        { label: 'Выход', click: () => { app.quit(); } }
    ]);
    tray.setToolTip('Моё приложение');
    tray.setContextMenu(contextMenu);

    // Восстановление по клику на иконку
    tray.on('click', () => {
        mainWindow.isVisible() ? mainWindow.hide() : mainWindow.show();
    });
    // Open the DevTools.
    // mainWindow.webContents.openDevTools();
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
// app.on('window-all-closed', () => {
//     app.hide();
// });



// app.on('activate', () => {
//     // On OS X it's common to re-create a window in the app when the
//     // dock icon is clicked and there are no other windows open.
//     if (BrowserWindow.getAllWindows().length === 0) {
//         createWindow();
//     }
// });






// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
