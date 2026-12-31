const { app, BrowserWindow, shell, ipcMain, net } = require('electron');
const path = require('path');

function buildTgUrl(token, method) {
  return `https://api.telegram.org/bot${token}/${method}`;
}

function registerTelegramIpc() {
  ipcMain.handle('tg:request', async (_event, { token, method, params }) => {
    if (!token || !method) {
      return { ok: false, description: 'Missing bot token or API method.' };
    }
    try {
      const controller = new AbortController();
      const timeoutMs = method === 'getUpdates' ? 40000 : 20000;
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      const res = await net.fetch(buildTgUrl(token, method), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params || {}),
        signal: controller.signal,
      });
      clearTimeout(timer);
      const data = await res.json();
      return data;
    } catch (err) {
      if (err && err.name === 'AbortError') {
        return { ok: false, aborted: true, description: 'Request timed out' };
      }
      return { ok: false, description: err && err.message ? err.message : 'Network error' };
    }
  });

  ipcMain.handle('tg:downloadFile', async (_event, { token, filePath }) => {
    if (!token || !filePath) {
      return { ok: false, description: 'Missing bot token or file path.' };
    }
    try {
      const url = `https://api.telegram.org/file/bot${token}/${filePath}`;
      const res = await net.fetch(url);
      if (!res.ok) {
        return { ok: false, description: `Download failed (HTTP ${res.status})` };
      }
      const ab = await res.arrayBuffer();
      return { ok: true, buffer: Buffer.from(ab) };
    } catch (err) {
      return { ok: false, description: err && err.message ? err.message : 'Download error' };
    }
  });

  ipcMain.handle('tg:sendDocument', async (_event, { token, chatId, buffer, filename, mimeType, caption, replyToMessageId }) => {
    if (!token || !chatId || !buffer) {
      return { ok: false, description: 'Missing required parameters for sendDocument.' };
    }
    try {
      const form = new FormData();
      form.append('chat_id', String(chatId));
      const blob = new Blob([buffer], { type: mimeType || 'application/octet-stream' });
      form.append('document', blob, filename || 'converted_file');
      if (caption) form.append('caption', caption);
      if (replyToMessageId) form.append('reply_to_message_id', String(replyToMessageId));

      const res = await net.fetch(buildTgUrl(token, 'sendDocument'), {
        method: 'POST',
        body: form,
      });
      const data = await res.json();
      return data;
    } catch (err) {
      return { ok: false, description: err && err.message ? err.message : 'Upload error' };
    }
  });
}

function createWindow(){
  const win = new BrowserWindow({
    width:1180,
    height:820,
    minWidth:900,
    minHeight:640,
    title:'Morph — Universal File Converter',
    icon:path.join(__dirname,'build','icon.png'),
    autoHideMenuBar:true,
    backgroundColor:'#0A0A0F',
    webPreferences:{
      contextIsolation:true,
      nodeIntegration:false,
      preload:path.join(__dirname,'preload.js')
    }
  });
  win.loadFile(path.join(__dirname,'index.html'));
  win.webContents.setWindowOpenHandler(({url})=>{ shell.openExternal(url); return {action:'deny'}; });
}

app.whenReady().then(()=>{
  registerTelegramIpc();
  createWindow();
  app.on('activate',()=>{ if(BrowserWindow.getAllWindows().length===0) createWindow(); });
});
app.on('window-all-closed',()=>{ if(process.platform!=='darwin') app.quit(); });
