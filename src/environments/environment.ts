// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

export const environment = {
  production: false,
};

export const SharedEnvironment = {
  // apiUrl: "https://spiritualtruthstudybackend.herokuapp.com/api/v1/",

  // apiUrl: "http://localhost:3000/api/v1/",
  apiUrl: "/assets",

  // tamilbiblestudybackend, for the admin portal and live topics. Empty = use
  // assets/json/topics.json only. Plain "ng build" also uses this file, so
  // localhost is only used when the site itself runs on this computer.
  backendUrl: ["localhost", "127.0.0.1"].includes(window.location.hostname)
    ? "http://localhost:3000/api/v1/"
    : "",

  // apiUrl: 'https://test1.upskill.researcher.life/api/',
  // stripeKey: 'pk_test_gsV0xMz9R860Xa8AiOpGjWBg00pj8zeQQf',
  // JWT_TOKEN: '_id_test1',
  // clevertapId: 'TEST-969-599-495Z',
  // skillUrl: 'http://local.upskillweb.researcher.life',
  // regUrl: 'http://test1.accounts.researcher.life/',
  // enableWebPushNotification: false,
  // paypalClientId: 'AaH8dI02DBuGMmpLy6-T9UIyJCV0di2NLMF1n0R3hdnE8eoW3p8fD8PvUHZW47xZ05p2NRUgVd8n3UEO',
  // slackWbhook: 'https://hooks.slack.com/services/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',
  // ampUrl: 'https://test1.upskill.researcher.life/amp',
  // googlePixelId: 'AW-791333324',
  // facebookPixelId: '199923051786407',
  // twitterPixelId: 'o3lvq',
};
