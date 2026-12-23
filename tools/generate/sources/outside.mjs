/** Writes the libraries of every system that isn't ours, from its description in `outside/`. */
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { adapterFiles } from './outside/adapter.mjs';
import { connectionFiles } from './outside/connection.mjs';

const systems = new Map();

async function systemOf(name, map) {
  if (!systems.has(name)) {
    const file = new URL(`./outside/${name}.mjs`, import.meta.url);
    const system = existsSync(fileURLToPath(file))
      ? (await import(file)).default
      : undefined;
    const provides = map.sources
      .find((one) => one.name === name)
      .provides.map((one) => one.split('/')[1]);
    systems.set(name, system && { ...system, provides });
  }
  return systems.get(name);
}

export async function outsideFiles(source, thing, { map }) {
  const system = await systemOf(source, map);
  if (!system) return {};
  if (thing === 'connection') return connectionFiles(system);
  const resource = system.resources?.find(({ entity }) => entity === thing);
  return resource ? adapterFiles(system, resource) : {};
}
