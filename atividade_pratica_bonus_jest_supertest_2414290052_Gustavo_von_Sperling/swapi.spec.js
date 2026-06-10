const request = require("supertest");

jest.setTimeout(15000);

const api = request("https://swapi.info/api");

describe("API Star Wars", () => {
  test("deve retornar uma pessoa", async () => {
    const response = await api.get("/people/1");

    expect(response.status).toBe(200);
    expect(response.body.name).toBe("Luke Skywalker");
    expect(response.body.height).toBe("172");
    expect(response.body.vehicles).toHaveLength(2);
  });

  test("deve retornar 404 para pessoa inexistente", async () => {
    const response = await api.get("/people/999999");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({});
  });

  test("deve retornar o planeta Tatooine", async () => {
    const response = await api.get("/planets/1");

    expect(response.status).toBe(200);
    expect(response.body.name).toBe("Tatooine");
    expect(response.body.climate).toBe("arid");
    expect(response.body.terrain).toContain("desert");
  });

  test("deve retornar 404 para planeta inexistente", async () => {
    const response = await api.get("/planets/999999");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({});
  });

  test("deve retornar a nave Death Star", async () => {
    const response = await api.get("/starships/9");

    expect(response.status).toBe(200);
    expect(response.body.name).toBe("Death Star");
    expect(response.body.model).toBe("DS-1 Orbital Battle Station");
    expect(response.body.crew).toBe("342,953");
  });

  test("deve retornar 404 para nave inexistente", async () => {
    const response = await api.get("/starships/999999");

    expect(response.status).toBe(404);
  });

  test("deve retornar o filme Uma Nova Esperança", async () => {
    const response = await api.get("/films/1");

    expect(response.status).toBe(200);
    expect(response.body.title).toBe("A New Hope");
    expect(response.body.episode_id).toBe(4);
    expect(response.body.director).toBe("George Lucas");
  });

  test("deve retornar 404 para filme inexistente", async () => {
    const response = await api.get("/films/999999");

    expect(response.status).toBe(404);
  });

  test("deve retornar o veículo Sand Crawler", async () => {
    const response = await api.get("/vehicles/4");

    expect(response.status).toBe(200);
    expect(response.body.name).toBe("Sand Crawler");
    expect(response.body.model).toBe("Digger Crawler");
  });

  test("deve retornar a personagem Leia Organa", async () => {
    const response = await api.get("/people/5");

    expect(response.status).toBe(200);
    expect(response.body.name).toBe("Leia Organa");
    expect(response.body.gender).toBe("female");
  });

  test("deve retornar o planeta Alderaan", async () => {
    const response = await api.get("/planets/2");

    expect(response.status).toBe(200);
    expect(response.body.name).toBe("Alderaan");
    expect(response.body.climate).toBe("temperate");
  });

  test("deve retornar 404 para rota inexistente", async () => {
    const response = await api.get("/heroes");

    expect(response.status).toBe(404);
  });
});
