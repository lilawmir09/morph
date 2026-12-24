const { app, BrowserWindow, shell } = require('electron');
const path = require('path');
function createWindow(){
  const win = new BrowserWindow({ width:1180, height:820, minWidth:900, minHeight:640, title:'Morph — Universal File Converter', icon:path.join(__dirname,'build','icon.png'), autoHideMenuBar:true, backgroundColor:'#0A0A0F', webPreferences:{ contextIsolation:true, nodeIntegration:false }});
  win.loadFile(path.join(__dirname,'index.html'));
  win.webContents.setWindowOpenHandler(({url})=>{ shell.openExternal(url); return {action:'deny'}; });
}
app.whenReady().then(()=>{ createWindow(); app.on('activate',()=>{ if(BrowserWindow.getAllWindows().length===0) createWindow(); }); });
app.on('window-all-closed',()=>{ if(process.platform!=='darwin') app.quit(); });
