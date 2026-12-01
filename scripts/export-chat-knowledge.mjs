import {build} from 'esbuild';
await build({entryPoints:['scripts/export-chat-knowledge.ts'],outfile:'.chat-knowledge.mjs',bundle:true,platform:'node',format:'esm',packages:'external'});await import('../.chat-knowledge.mjs');
