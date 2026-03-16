import { writable } from 'svelte/store';
// import type { Writable } from 'svelte/store';

export const searchResults = writable([]);

export const location = writable(null);