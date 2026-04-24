import 'dotenv/config'
import SauceService from '@wdio/sauce-service'

export const config = {
    user: process.env.SAUCE_USERNAME,
    key: process.env.SAUCE_ACCESS_KEY,
    region: 'us',

    // Definição das Specs 
    specs: [
        './test/specs/**/*.js'
    ],
    
    maxInstances: 1,

    // Configuração do Aparelho (Simulador para evitar erro de concorrência real)
    capabilities: [{
        platformName: 'iOS',
        'appium:deviceName': 'iPhone Simulator',
        'appium:platformVersion': '16.2', 
        'appium:automationName': 'XCUITest',
        'appium:app': 'storage:filename=LojaEBAC.ipa', 
        'sauce:options': {
            build: 'ebac-m30-ci-fix',
            name: 'Teste de Fluxo de Compra - Ajustado'
        }
    }],

    // Configuração do Serviço conforme feedback
    services: [
        [SauceService, {}]
    ],

    // Parâmetros de Log e Timeouts
    logLevel: 'error',
    waitforTimeout: 30000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    framework: 'mocha',
    reporters: ['spec'],

    mochaOpts: {
        ui: 'bdd',
        timeout: 150000 
    }
}