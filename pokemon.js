const getPokemon = async () => {
  try {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10");

    if (!response.ok) {
      throw "Error get urls";
    }

    const { results } = await response.json();

    const resultPromise = results.map(async ({ url }) => {
      const response = await fetch(url);

      if (!response.ok) {
        throw "Error get data";
      }

      const datas = await response.json();

      return {
        name: datas.name,
        abilities: datas.abilities.map(({ ability }) => ability.name),
      };
    });

    const result = await Promise.all(resultPromise);

    console.log(result);
    return result;
  } catch (error) {
    console.log(error);
  }
};

getPokemon();
