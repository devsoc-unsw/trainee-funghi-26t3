import fs from "fs";

export function getData() {
  return fs.readFile("data.json", (err, data) => {
    if (err) throw err;

    return JSON.parse(data);
  });
}

export function setData(data) {
  fs.writeFile("data.json", JSON.stringify(data), (err) => {
    if (err) throw err;
  });
}
