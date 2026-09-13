// messaging bridge

// config
import { ext } from './browser';

export function sendMessage(message) {
  return new Promise((resolve) => {
    ext.runtime.sendMessage(message, resolve);
  });
}