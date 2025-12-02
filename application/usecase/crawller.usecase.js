import axios from "axios";
import { JSDOM } from "jsdom";

import { download_usecase } from "./download.usecase.js";

import { merge_files } from "../../infra/adapter/pdf-merge.js";

/**
 *
 * @param {{url: string}} params object params request
 * @returns {Promise<{all_files: Array<string>, merge: string}>} Return an object with all files and merged file
 */
const crawller = async ({ url: _url }) => {
  try {
    const getter_axios = await axios.get(_url);

    const dom = new JSDOM(String(getter_axios.data), {
      runScripts: "dangerously",
    });

    const elements = dom.window.document.querySelectorAll("a[href]");

    const urls = Array.from(elements).map((link) => link.href);

    let files_merge = [];

    for await (const file of urls) {
      const download = await download_usecase(`${_url}/${file}`, file);
      files_merge.push(download);
    }

    const file_merged_name = `merged-${new Date().getTime()}`;

    const merge = await merge_files(
      files_merge,
      file_merged_name
    );

    return {
      all_files: files_merge.map((item) => {
        const it = /\/temp\/(.*)/gm.exec(item);
        return `http://localhost:5550/download/${it[1]}`
      }),
      merge: `http://localhost:5550/download/${file_merged_name}.pdf`,
    };
  } catch (error) {
    throw new Error(error.message);
  }
};

export { crawller };
