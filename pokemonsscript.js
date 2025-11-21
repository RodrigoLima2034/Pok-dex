const input = document.getElementById('pokemonInput');
const button = document.getElementById('searchBtn');
const resultDiv = document.getElementById('pokemonResult');

button.addEventListener('click', () => {
  const query = input.value.trim().toLowerCase();
  if (!query) {
    alert('Por favor, digite um nome ou ID válido');
    return;
  }

  resultDiv.classList.remove('active');
  resultDiv.innerHTML = '<p>Carregando...</p>';
  resultDiv.classList.add('active');

  fetch(`https://pokeapi.co/api/v2/pokemon/${query}`)
    .then(res => {
      if (!res.ok) throw new Error('Pokémon não encontrado');
      return res.json();
    })
    .then(data => {
      const types = data.types.map(t => t.type.name).join(', ');
      resultDiv.innerHTML = `
        <img src="${data.sprites.front_default}" alt="${data.name}" />
        <h2>${data.name}</h2>
        <p><strong>Tipo:</strong> ${types}</p>
        <p><strong>Peso:</strong> ${data.weight / 10} kg</p>
        <p><strong>Altura:</strong> ${data.height / 10} m</p>
      `;
    })
    .catch(err => {
      resultDiv.innerHTML = `<p style="color: #ff6666;">${err.message}</p>`;
    });
});
