export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.config.errorHandler = (_error, _instance, _info) => {
    //TODO: Implement error handling logic here
  };

  nuxtApp.hook("vue:error", (_error, _instance, _info) => {
    //TODO: Implement error handling logic here
  });
});
