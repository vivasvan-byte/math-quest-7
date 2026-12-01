const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('mathQuestApp', {
  platform: process.platform,
  version: '1.0.0',
  offline: true
});
