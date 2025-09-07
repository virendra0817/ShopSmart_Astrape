import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, './data');

const files = {
  users: path.join(dataDir, 'users.json'),
  items: path.join(dataDir, 'items.json'),
  carts: path.join(dataDir, 'carts.json')
};

function read(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf-8'));
  } catch {
    return [];
  }
}

function write(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

export const db = {
  users: {
    all: () => read(files.users),
    save: (rows) => write(files.users, rows)
  },
  items: {
    all: () => read(files.items),
    save: (rows) => write(files.items, rows)
  },
  carts: {
    all: () => read(files.carts),
    save: (rows) => write(files.carts, rows)
  },
  files
};
