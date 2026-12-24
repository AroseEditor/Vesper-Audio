const { contextBridge, ipcRenderer } = require('electron')

const invokes = new Set([
  'settings:get',
  'settings:set',
  'devices:list',
  'device:volume',
  'device:mute',
  'device:listen',
  'device:sysfx',
  'system:gpus',
  'driver:status',
  'driver:install',
  'driver:brand',
  'update:status',
  'update:act',
  'driver:uninstall',
  'sounds:add',
  'sounds:remove',
  'diag:save',
  'diag:open',
  'app:relaunch',
  'app:settings',
  'system:restart',
  'model:ensure',
  'device:default',
  'app:info',
  'app:repo',
  'app:quit',
  'link:call',
  'link:available',
  'link:paired',
  'apk:start',
  'display:status',
  'display:monitors',
  'display:install',
  'display:uninstall',
  'display:mode',
  'display:attach',
  'display:detach',
  'firewall:status',
  'firewall:allow',
  'apk:stop',
  'app:link',
  'link:retry',
  'app:log'
])

const events = new Set(['driver:progress', 'model:progress', 'app:shown', 'app:hidden', 'update:status', 'app:wake', 'link:event', 'link:pcm', 'link:failed', 'display:progress'])

contextBridge.exposeInMainWorld('vesper', {
  invoke: (channel, ...args) =>
    invokes.has(channel) ? ipcRenderer.invoke(channel, ...args) : Promise.reject(new Error('blocked channel ' + channel)),
  on: (channel, cb) => {
    if (!events.has(channel)) throw new Error('blocked channel ' + channel)
    const fn = (_, payload) => cb(payload)
    ipcRenderer.on(channel, fn)
    return () => ipcRenderer.off(channel, fn)
  }
})
