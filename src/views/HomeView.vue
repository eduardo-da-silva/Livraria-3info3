<script setup>
import { ref, onMounted } from 'vue';
import { useCategoriaStore } from '@/stores/categoria';
const categoriaStore = useCategoriaStore()

const filtro = ref('')

function buscarComFiltro() {
  categoriaStore.buscarCategorias(1, filtro.value)
}

function irParaPagina(pagina) {
  categoriaStore.buscarCategorias(pagina, filtro.value)
}

onMounted(() => {
  categoriaStore.buscarCategorias()
})
</script>

<template>
    <h1>Categorias</h1>
    <input type="text" v-model="filtro"> 
    <button @click="buscarComFiltro">Buscar</button>
    <ul>
      <li v-for="categoria in categoriaStore.categorias" :key="categoria.id"> 
        {{ categoria.descricao }} ({{ categoria.id }})
      </li>
    </ul>
    <div class="paginacao">
      <span 
        v-for="pagina in categoriaStore.meta.total_pages" 
        :key="pagina"
        @click="irParaPagina(pagina)"
        :class="pagina == categoriaStore.meta.page ?'selecionada' : ''"
      > 
        {{ pagina }}
      </span>
    </div>
</template>

<style scoped>
.paginacao {
  margin-left: 20px;
  display: flex;
  flex-direction: row;
  gap: 4px;

  & span {
    cursor: pointer;
  }
}

.selecionada {
  font-weight: bold;
  color: green;
}
</style>
