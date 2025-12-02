import axios, { HttpStatusCode } from "axios";
import { join, resolve } from "node:path";
import fs from "node:fs";
import { pipeline } from "node:stream/promises";

/**
 * Download
 * @param {string} url_file url do arquivo
 * @param {string} fileName nome do arquivo
 * @returns {Promise<string>}
 */
const download_usecase = async (url_file, fileName) => {
  const destination = resolve(process.cwd(), "temp");
  const locale = join(destination, fileName);

  if (!fs.existsSync(destination)) {
    fs.mkdirSync(destination, { recursive: true });
  }

  try {
    const getFile = await axios.get(url_file, {
      responseType: "stream",
    });
    await pipeline(getFile.data, fs.createWriteStream(locale));

    return locale;
  } catch (error) {
    if (fs.existsSync(locale)) {
      fs.unlinkSync(locale);
    }
    throw new Error(`Fail to donwload file: ${error.message}`);
  }
};

export { download_usecase };
