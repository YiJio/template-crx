import { ext } from './browser.js';

export async function getStorage(key) {
  const result = await ext.storage.local.get(key);
  return result[key];
}

export async function getStorageMany(keys) {
  return ext.storage.local.get(keys);
}

export async function setStorage(key, value) {
  await ext.storage.local.set({ [key]: value });
}

export async function removeStorage(key) {
  await ext.storage.local.remove(key);
}