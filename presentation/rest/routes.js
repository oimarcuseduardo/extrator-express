import { Router } from "express";
import { HttpStatusCode } from "axios";

import { health } from "../../application/usecase/health.usecase.js";
import { crawller } from "../../application/usecase/crawller.usecase.js";
import { send_stream } from "../../application/usecase/send_stream.usecase.js";

const routes = Router();

routes.get("/health", (_req, _res, _next) => {
  const response_data = {
    status: HttpStatusCode.Ok,
    data: health(),
  };
  return _res.status(HttpStatusCode.Ok).json(response_data);
});

routes.post("/crawling", async (_req, _res) => {
  try {
    const { url } = _req.body;
    const response = await crawller({
      url,
    });
    const response_data = {
      status: HttpStatusCode.Created,
      data: response,
    };
    return _res.status(HttpStatusCode.Created).json(response_data);
  } catch (error) {
    return _res
      .status(HttpStatusCode.InternalServerError)
      .json({ error: error.message });
  }
});

routes.get("/download/:file", async (_req, _res, _next) => {
  try {
    const { file } = _req.params;
    const filePath = await send_stream(file);
    _res.download(filePath, file, (err) => {
      if (err) {
        console.error("Erro ao enviar arquivo:", err);
        if (!_res.headersSent) {
          _res.status(500).send("Erro ao baixar o arquivo");
        }
      }
    });
    return _res.status(HttpStatusCode.Ok);
  } catch (error) {
    return _res
      .status(HttpStatusCode.InternalServerError)
      .json({ error: error.message });
  }
});

export { routes };
