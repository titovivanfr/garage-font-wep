export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.config.errorHandler = (error, instance, info) => {
    //TODO: Implement error handling logic here
  };

  nuxtApp.hook("vue:error", (error, instance, info) => {
    //TODO: Implement error handling logic here
  });
});
