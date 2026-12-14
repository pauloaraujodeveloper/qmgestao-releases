// Grava os "fusíveis" do Electron no binário empacotado (PRD §9.3): desliga recursos perigosos que o app não usa.
const { join } = require('node:path');
const { FuseV1Options, FuseVersion, flipFuses } = require('@electron/fuses');

exports.default = async function afterPack(context) {
  const name = context.packager.appInfo.productFilename;
  const target =
    context.electronPlatformName === 'darwin'
      ? join(context.appOutDir, `${name}.app`)
      : join(context.appOutDir, context.electronPlatformName === 'win32' ? `${name}.exe` : name);
  await flipFuses(target, {
    version: FuseVersion.V1,
    resetAdHocDarwinSignature: context.electronPlatformName === 'darwin',
    [FuseV1Options.RunAsNode]: false, // ELECTRON_RUN_AS_NODE não transforma o app em um Node qualquer
    [FuseV1Options.EnableCookieEncryption]: true,
    [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false, // NODE_OPTIONS ignorado
    [FuseV1Options.EnableNodeCliInspectArguments]: false, // --inspect desligado
    [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true, // app.asar adulterado não abre
    [FuseV1Options.OnlyLoadAppFromAsar]: true,
    [FuseV1Options.GrantFileProtocolExtraPrivileges]: false,
  });
  console.log(`  • fusíveis gravados em ${target}`);
};
