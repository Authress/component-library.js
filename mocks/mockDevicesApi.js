const devices = [
  { deviceId: 'device_5kYw2nQe8ZpTq1xRb7LmA', name: 'MacBook Touch ID (post-quantum)', type: 'WebAuthN', webAuthnAlgorithm: 'ML-DSA-44', webAuthnCredentialId: 'cred-ml-dsa-44-3f9a', webAuthnAuthenticatorId: 'authn-5e1c' },
  { deviceId: 'device_9HcV4dTjU3sGm6yNf0KoE', name: 'YubiKey 5 Quantum Edition', type: 'WebAuthN', webAuthnAlgorithm: 'ML-DSA-87', webAuthnCredentialId: 'cred-ml-dsa-87-71bd', webAuthnAuthenticatorId: 'authn-a804' },
  { deviceId: 'device_2RzXb8LpC5vWn4qJd1TgS', name: 'Pixel 8 Fingerprint', type: 'WebAuthN', webAuthnAlgorithm: 'ES256', webAuthnCredentialId: 'cred-es256-c20e', webAuthnAuthenticatorId: 'authn-39f7' },
  { deviceId: 'device_7MuEa3YtK9hFo2sBw6VxN', name: 'Windows Hello', type: 'WebAuthN', webAuthnAlgorithm: 'EdDSA', webAuthnCredentialId: 'cred-eddsa-4d66', webAuthnAuthenticatorId: 'authn-b1d2' },
  { deviceId: 'device_4DgQj6NxP1cLr8zUy3IhT', name: 'Legacy Security Key', type: 'WebAuthN', webAuthnCredentialId: 'cred-legacy-8a35', webAuthnAuthenticatorId: 'authn-06ce' },
  { deviceId: 'device_8BfSk1WvO7eAm5gCt2XyR', name: 'Authy on iPhone', type: 'TOTP' }
];

export function registerMockDevicesApi(app) {
  // The login client calls {origin}/api/session/devices, the bare path is mocked as well in case another client version drops the /api prefix.
  app.get(['/api/session/devices', '/session/devices'], (request, response) => response.json({ devices }));
}
