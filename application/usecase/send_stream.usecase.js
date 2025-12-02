import { join, resolve } from 'node:path'

/**
 * send_stream send file to donwload file
 * @param {string} file file name
 * @returns {string} return file merged download
 */
const send_stream = (file) => {
  try {
      const destination = resolve(process.cwd(), "temp");
     const filePath = join(destination, file);
     return filePath;
  } catch (error) {
    throw new Error(error.message)
  }
};

export { send_stream };
