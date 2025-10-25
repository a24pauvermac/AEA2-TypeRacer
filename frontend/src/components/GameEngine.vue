<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
const comptadorErrors = ref(0);
const estatDelJoc = ref({
  // Llista de paraules a escriure. Cada paraula és un objecte.
  paraules: [
    { id: 1, text: 'component', estat: 'pendent', errors: 0 },
    { id: 2, text: 'reactivitat', estat: 'pendent', errors: 0 },
    { id: 3, text: 'javascript', estat: 'pendent', errors: 0 },
    { id: 4, text: 'framework', estat: 'pendent', errors: 0 },
    { id: 5, text: 'template', estat: 'pendent', errors: 0 }
  ],
  // L'índex de la paraula que l'usuari ha d'escriure ara mateix.
  indexParaulaActiva: 0,
  // El text que l'usuari està introduint a l'input.
  textEntrat: '',
  // Un array on guardarem els resultats de cada paraula.
  estadistiques: [],
});

const filesDelTeclat = ref([
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
]);
const teclaPremuda = ref('');
function handleKeyDown(event) {
  if (event.key.length === 1) {
    teclaPremuda.value = event.key.toUpperCase();
    setTimeout(() => {
      teclaPremuda.value = '';
    }, 100);
  }
}
onMounted(() => {
  window.addEventListener('keydown', handleKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
});
// Dins de <script setup>

// Variable per guardar el temps d'inici de cada paraula
let tempsIniciParaula = 0;


function iniciarCronometreParaula() {
  tempsIniciParaula = Date.now();
}

// Funció principal que s'executa a cada pulsació
function validarProgres() {

    const lletraCorrecte = paraulaActiva.value.text[estatDelJoc.value.textEntrat.length - 1];
    const lletraEntrada = estatDelJoc.value.textEntrat[estatDelJoc.value.textEntrat.length - 1];
    if (lletraCorrecte !== lletraEntrada) {
      comptadorErrors.value++;
    }

  // Iniciem el cronòmetre només quan es comença a escriure la primera lletra
  if (estatDelJoc.value.textEntrat.length === 1 && tempsIniciParaula === 0) {
    iniciarCronometreParaula();
  }

  // Comprovem si la paraula escrita és igual a la paraula activa
  if (estatDelJoc.value.textEntrat === paraulaActiva.value.text) {
    const tempsTrigat = Date.now() - tempsIniciParaula;
    
    // Desem les estadístiques
    estatDelJoc.value.estadistiques.push({
      paraula: paraulaActiva.value.text,
      temps: tempsTrigat,
      errors: 0, // De moment no comptem errors
    });

    // Marquem la paraula com a completada
    paraulaActiva.value.estat = 'completada';

    // Passem a la següent paraula
    estatDelJoc.value.indexParaulaActiva++;
    
    // Netegem l'input i reiniciem el cronòmetre
    estatDelJoc.value.textEntrat = '';
    tempsIniciParaula = 0;
    comptadorErrors.value = 0;

    // Si hi ha una següent paraula
    if (estatDelJoc.value.indexParaulaActiva < estatDelJoc.value.paraules.length) {
      // (Podem afegir lògica addicional aquí si volem)
    } else {
      // Joc acabat!
      console.log('Joc acabat!', estatDelJoc.value.estadistiques);
    }
  }
}
  function lletraCorrecte(paraula, indexLletra) {
    const lletraCorrecte = paraulaActiva.value.text[indexLletra];
    const lletraEntrada = estatDelJoc.value.textEntrat[indexLletra];
    
    if (!lletraEntrada) { 
      return 'lletra-pendent';
    } else if(lletraCorrecte === lletraEntrada) {

      return 'lletra-correcte';
    } else {

      return 'lletra-incorrecte';
    }
  
}

// Afegeix també una propietat computada per accedir fàcilment a la paraula activa
const paraulaActiva = computed(() => {
  return estatDelJoc.value.paraules[estatDelJoc.value.indexParaulaActiva];
});


</script>

<template>
  <div class="game-engine">
    <div class="paraules-container">
      <!-- Iterem sobre la llista de paraules -->
      <div> 
        <h1> Type it! </h1>
      </div>
      <div 
        v-for="(paraula, index) in estatDelJoc.paraules" 
        :key="paraula.id"
        class="paraula"
        :class="{ 'paraula-activa': index === estatDelJoc.indexParaulaActiva }"
      >
      <div v-if="index === estatDelJoc.indexParaulaActiva">
        <span v-for="(lletra, indexLletra) in paraula.text.split('')" :key="indexLletra" :class="lletraCorrecte(paraula, indexLletra)">
        {{ lletra }}
        </span>
      </div>
      <div v-else>
        {{ paraula.text }}
      </div>
    </div>
    </div>
    <input 
      type="text" 
      class="text-input"
      v-model="estatDelJoc.textEntrat"
      @input="validarProgres"
      placeholder="Comença a escriure..."
    />
  </div> 
  <div> <p> Errors de la paraula actual: {{comptadorErrors}} </p> </div>
  <div class="teclado">
  <div v-for="(fila, indexFila) in filesDelTeclat" :key="indexFila" class="fila-teclado">
    <div 
      v-for="(lletra, indexLletra) in fila" 
      :key="indexLletra"
      class="tecla"
      :class="{ 'tecla-premuda': lletra === teclaPremuda }"
    >
      {{ lletra }}
    </div>
  </div>
</div>

</template>
<style>
:root {
  --color-fons: rgb(193, 133, 226);
}
body {
  font-family: 'Arial', sans-serif;
  text-align: center;
  background-color: var(--color-fons);
}
h1 {
  color: rgb(255, 255, 255);
}

  
</style>
<style scoped>

.lletra-correcte {
  background-color: var(--color-fons);
  color: rgb(10, 175, 10);
}

.lletra-incorrecte {
  background-color: var(--color-fons);
  color: red;
}
.lletra-pendent {
  background-color: var(--color-fons);
  color: rgb(255, 255, 255);
}
.teclado {
  margin-top: 20px;
}

.fila-teclado {
  display: flex;
  justify-content: center;
  margin-bottom: 5px;
}

.tecla {
  width: 40px;
  height: 40px;
  margin: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #ccc;
  border-radius: 15px;
  background-color: #f0f0f0;
}

.tecla-premuda {
  background-color: var(--color-fons);
  color: rgb(255, 255, 255);
  transform: scale(1.1);

}
</style>
