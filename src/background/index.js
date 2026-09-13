// functions
import { onMessage } from '../extension/messaging.js';
import { routeMessage } from './router.js';

onMessage((message, sender) => routeMessage(message, sender));