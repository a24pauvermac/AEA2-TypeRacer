// src/services/communicationManager.js
import { io } from 'socket.io-client';

const URL =
  import.meta.env.MODE === 'development'
    ? 'http://localhost:8088'
    : 'http://a24pauvermac.daw.inspedralbes.cat:43569';  // 🔁 Canvia això pel teu domini i port reals

const socket = io(URL, { autoConnect: false });

const communicationManager = {
  connect(playerName) {
    socket.connect();
    socket.emit('setPlayerName', playerName);
  },

  onUpdatePlayerList(callback) {
    socket.on('updatePlayerList', callback);
  }
};

export default communicationManager;