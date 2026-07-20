const getUrl = async () => {
  try {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10");

    if (!response.ok) {
      throw "Error get urls";
    }

    const { results } = await response.json();
    const urls = results.map((result) => result.url);

    return urls;
  } catch (error) {
    console.log(error);
  }
};

const getPokemonDetails = async () => {
  const urls = await getUrl();

  try {
    const responses = await Promise.all(urls.map((url) => fetch(url)));

    responses.map((response) => {
      if (!response.ok) {
        throw "Error get details...";
      }
    });

    const datas = await Promise.all(
      responses.map((response) => response.json()),
    );

    const results = datas.map((data) => {
      return {
        name: data.name,
        abilities: data.abilities.map(({ ability }) => ability.name),
      };
    });

    console.log(results);
    return results;
  } catch (error) {
    console.log(error);
  }
};

getPokemonDetails();
