/* eslint-disable no-console */
import { testInstalledChromeBrowser, testInstalledFirefoxBrowser } from '@cityssm/puppeteer-launch';
try {
    const result = await testInstalledChromeBrowser(true);
    console.log(result.ranInstaller
        ? '✔️  Chrome browser installed successfully.'
        : '✔️  Chrome browser already installed.');
}
catch (chromeError) {
    console.error('❌  Error installing Chrome browser:', chromeError);
    try {
        const result = await testInstalledFirefoxBrowser(true);
        console.log(result.ranInstaller
            ? '✔️  Firefox browser installed successfully.'
            : '✔️  Firefox browser already installed.');
    }
    catch (firefoxError) {
        console.error('❌  Error installing Firefox browser:', firefoxError);
    }
}
