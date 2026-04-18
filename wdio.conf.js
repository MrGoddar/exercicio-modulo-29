import 'dotenv/config'

export const config = {
    user: process.env.SAUCE_USERNAME,
    key: process.env.SAUCE_ACCESS_KEY,
    region: 'us',
    services: ['sauce'],
    specs: ['./test/specs/**/*.js'],
    maxInstances: 1,
    capabilities: [{
        platformName: 'iOS',
        'appium:automationName': 'XCUITest',
        'appium:deviceName': 'iPhone.*',
        'appium:app': 'storage:filename=LojaEBAC.ipa',
        'sauce:options': {
            appiumVersion: 'latest',
            build: 'ebac-ios-m29',
            name: 'Fluxo de Compra - Entrega Final'
        }
    }],
    logLevel: 'error',
    waitforTimeout: 30000,
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 150000
    }
}