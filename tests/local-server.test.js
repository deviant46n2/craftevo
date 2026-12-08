import test from 'node:test';
import assert from 'node:assert/strict';
import { createServerProperties, isSafeLocalProperties } from '../scripts/local-server.js';

test('generated server binds to loopback and disables remote services',()=>{
 const p=createServerProperties();
 assert.match(p,/^server-ip=127\.0\.0\.1$/m);
 assert.match(p,/^online-mode=false$/m);
 assert.match(p,/^enable-rcon=false$/m);
 assert.match(p,/^enable-query=false$/m);
 assert.equal(isSafeLocalProperties(p),true);
});
test('unsafe offline-mode network exposure is rejected',()=>{
 assert.equal(isSafeLocalProperties('server-ip=0.0.0.0\nonline-mode=false\nenable-rcon=false\nenable-query=false'),false);
 assert.equal(isSafeLocalProperties('server-ip=\nonline-mode=false\nenable-rcon=false\nenable-query=false'),false);
 assert.equal(isSafeLocalProperties('server-ip=127.0.0.1\nonline-mode=true\nenable-rcon=false\nenable-query=false'),false);
});
test('RCON and query endpoints must remain disabled',()=>{
 assert.equal(isSafeLocalProperties('server-ip=127.0.0.1\nonline-mode=false\nenable-rcon=true\nenable-query=false'),false);
 assert.equal(isSafeLocalProperties('server-ip=127.0.0.1\nonline-mode=false\nenable-rcon=false\nenable-query=true'),false);
});
