const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('morphTelegram', {
  request: (token, method, params) =>
    ipcRenderer.invoke('tg:request', { token, method, params }),
  downloadFile: (token, filePath) =>
    ipcRenderer.invoke('tg:downloadFile', { token, filePath }),
  sendDocument: (token, chatId, buffer, filename, mimeType, caption, replyToMessageId) =>
    ipcRenderer.invoke('tg:sendDocument', {
      token,
      chatId,
      buffer,
      filename,
      mimeType,
      caption,
      replyToMessageId,
    }),
});
