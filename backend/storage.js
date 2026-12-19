import * as fs from 'node:fs/promises';

export async function getData() {
  const data = await fs.readFile("data.json", "utf-8");

  return JSON.parse(data);
}

export async function setData(data) {
  await fs.writeFile("data.json", JSON.stringify(data), "utf-8");
}
