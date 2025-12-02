import { app } from "./infra/http/index.js";

export const PORT_APP = 5550;

const run = () => {
  app.listen(PORT_APP, () => {
    console.log(`running in port: {${PORT_APP}}`);
  });
};

run();
