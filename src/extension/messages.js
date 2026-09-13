// Runtime message names shared by the app, background, and content scripts.
export const MESSAGE_TYPES = Object.freeze({
  GET_STORAGE: 'GET_STORAGE',
  SET_STORAGE: 'SET_STORAGE',
  REMOVE_STORAGE: 'REMOVE_STORAGE',
  GET_ACTIVE_TAB: 'GET_ACTIVE_TAB',
  PARSE_PAGE: 'PARSE_PAGE',
  GET_SELECTION: 'GET_SELECTION',
  PING: 'PING'
});