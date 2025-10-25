<script setup>
import communicationManager from './services/communicationManager.js';
import { ref } from 'vue';
import GameEngine from './components/GameEngine.vue';

const vistaActual = ref('salaEspera');
const nomJugador = ref('');
const jugadors = ref([]);


function conectarServer() {
  communicationManager.connect(nomJugador.value);
  communicationManager.onUpdatePlayerList((llistaDeJugadors) => {
    jugadors.value = llistaDeJugadors;
  });
  vistaActual.value = 'lobby';
}

  function començarJoc() {
  vistaActual.value = 'joc';
}

</script>
<template>
  <main>
    <div v-if="vistaActual === 'salaEspera'" class="vista-container">
      <h1> Type it! - waiting room</h1>
      <input type="text" v-model="nomJugador" placeholder="Introdueix el teu nom" />
      <button @click="conectarServer">Unir-se a la partida</button>
      
    </div>

    <div v-else-if="vistaActual === 'lobby'" class="vista-container">

    <h1> Lista de Jugadors</h1>
    <ul> 
      <li v-for="jugador in jugadors" :key="jugador.id">{{ jugador.name }}</li>
    </ul>
    <button @click="començarJoc">Començar Joc</button>
  </div>

  <div v-else-if="vistaActual === 'joc'" class="vista-container"> 
    <gameEngine />
  </div>
  </main>
</template>