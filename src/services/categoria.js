import axios from 'axios';

export class CategoriaService {
  async buscarCategorias(pagina, filtro) {
    const response = await axios.get(
      `categorias/?page=${pagina}&search=${filtro}`,
    );
    return response.data;
  }
  async salvar(categoria) {
    if (categoria.id) {
      return await axios.put(`categorias/${categoria.id}/`, categoria);
    } else {
      return await axios.post('categorias/', categoria);
    }
  }
}
