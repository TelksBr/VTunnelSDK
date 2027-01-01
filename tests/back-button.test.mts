import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import type { VTunnelSDK as SDK, VTunnelSDKOptions } from '../sdk/vtunnel-sdk.js';
import type { VTunnelSDKSimulatorController } from '../sdk/vtunnel-sdk.simulator.js';

const require = createRequire(import.meta.url);
const { VTunnelSDK } = require('../sdk/vtunnel-sdk.js') as { VTunnelSDK: new (options: VTunnelSDKOptions) => SDK };
const { installVTunnelSDKSimulator } = require('../sdk/vtunnel-sdk.simulator.js') as {
  installVTunnelSDKSimulator: (options: object) => VTunnelSDKSimulatorController;
};

test('backPressed executes listeners in LIFO order and returns true when consumed', () => {
  const host: Record<string, any> = {};
  const simulator = installVTunnelSDKSimulator({ window: host });
  const sdk = new VTunnelSDK({ window: host });

  const order: string[] = [];
  const offBase = sdk.onBackPressed(() => {
    order.push('base');
    return false;
  });
  const offModal = sdk.onBackPressed(() => {
    order.push('modal');
    return true;
  });

  assert.equal(simulator.triggerBackPressed(), true);
  assert.deepEqual(order, ['modal']);

  offModal();
  assert.equal(simulator.triggerBackPressed(), false);
  assert.deepEqual(order, ['modal', 'base']);

  offBase();
  sdk.destroy();
  simulator.uninstall();
});

test('backPressed supports event.preventDefault() and passes through when unhandled', () => {
  const host: Record<string, any> = {};
  const simulator = installVTunnelSDKSimulator({ window: host });
  const sdk = new VTunnelSDK({ window: host });

  let modalOpen = true;
  sdk.on('backPressed', (event) => {
    if (modalOpen) {
      modalOpen = false;
      event.preventDefault();
    }
  });

  assert.equal(simulator.triggerBackPressed(), true);
  assert.equal(modalOpen, false);

  assert.equal(simulator.triggerBackPressed(), false);
  assert.equal(simulator.getState().minimized, true);

  sdk.destroy();
  simulator.uninstall();
});

test('android.minimizeApp calls VtMinimizeApp and falls back to VtCloseApp on older APKs', () => {
  const host: Record<string, any> = {};
  const simulator = installVTunnelSDKSimulator({ window: host });
  const sdk = new VTunnelSDK({ window: host });

  sdk.android.minimizeApp();
  assert.equal(simulator.getState().minimized, true);

  delete host.VtMinimizeApp;
  delete host.DtMinimizeApp;
  sdk.android.minimizeApp();
  assert.equal(simulator.getState().closed, true);

  sdk.destroy();
  simulator.uninstall();
});
