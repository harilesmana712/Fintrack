import test from 'node:test';
import assert from 'node:assert';
import { hashPassword, verifyPassword } from '../utils/password.js';

test('Password Utils', async (t) => {
  await t.test('should hash password and verify it successfully', async () => {
    const plainText = 'mySecurePassword123';
    const hash = await hashPassword(plainText);
    
    assert.notStrictEqual(plainText, hash, 'Hash should not match plain text');
    
    const isValid = await verifyPassword(plainText, hash);
    assert.strictEqual(isValid, true, 'Verification should return true for correct password');
  });

  await t.test('should fail verification for wrong password', async () => {
    const hash = await hashPassword('correctPassword');
    const isValid = await verifyPassword('wrongPassword', hash);
    
    assert.strictEqual(isValid, false, 'Verification should return false for wrong password');
  });
});
