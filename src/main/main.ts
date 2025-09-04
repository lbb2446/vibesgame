import {app, BrowserWindow, ipcMain, session} from 'electron';
import {join} from 'path';
import { databaseManager, User } from './database';
import { gameDatabaseManager, Character } from './game-database';

function createWindow () {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    }
  });

  if (process.env.NODE_ENV === 'development') {
    const rendererPort = process.argv[2];
    mainWindow.loadURL(`http://localhost:${rendererPort}`);
  }
  else {
    mainWindow.loadFile(join(app.getAppPath(), 'renderer', 'index.html'));
  }
}

app.whenReady().then(() => {
  // 初始化数据库
  databaseManager.init();
  // 初始化角色数据库
  gameDatabaseManager.init();
  
  createWindow();

  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': ['script-src \'self\'']
      }
    })
  })

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', function () {
  // 关闭数据库连接
  databaseManager.close();
  gameDatabaseManager.close();
  if (process.platform !== 'darwin') app.quit()
});

// 数据库相关的IPC通信
ipcMain.handle('db:getAllUsers', async () => {
  return databaseManager.getAllUsers();
});

ipcMain.handle('db:addUser', async (event, user: Omit<User, 'id' | 'created_at'>) => {
  return databaseManager.addUser(user);
});

ipcMain.handle('db:updateUser', async (event, id: number, user: Partial<Omit<User, 'id' | 'created_at'>>) => {
  return databaseManager.updateUser(id, user);
});

ipcMain.handle('db:deleteUser', async (event, id: number) => {
  return databaseManager.deleteUser(id);
});

ipcMain.handle('db:searchUsers', async (event, query: string) => {
  return databaseManager.searchUsers(query);
});

// 角色数据库相关的IPC通信
ipcMain.handle('game:getAllCharacters', async () => {
  return gameDatabaseManager.getAllCharacters();
});

ipcMain.handle('game:addCharacter', async (event, character: Omit<Character, 'id' | 'created_at'>) => {
  return gameDatabaseManager.addCharacter(character);
});

ipcMain.handle('game:updateCharacter', async (event, id: number, updates: Partial<Omit<Character, 'id' | 'created_at'>>) => {
  return gameDatabaseManager.updateCharacter(id, updates);
});

ipcMain.handle('game:deleteCharacter', async (event, id: number) => {
  return gameDatabaseManager.deleteCharacter(id);
});

ipcMain.handle('game:searchCharacters', async (event, query: string) => {
  return gameDatabaseManager.searchCharacters(query);
});

ipcMain.on('message', (event, message) => {
  console.log(message);
})