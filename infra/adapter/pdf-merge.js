import PDFMerger from 'pdf-merger-js';
import path from 'node:path';

/**
 * Merge files
 * @param {string[]} files_paths path files to merge
 * @param {string} merged_name name file to merge
 * @returns {Promise<string>} 
 */
const merge_files = async (files_paths, merged_name) => {
    const merger = new PDFMerger();

    for (const file_path of files_paths) {
        await merger.add(file_path);
    }

    await merger.setMetadata({
        producer: 'marcuseduardo',
        author: 'Marcus Eduardo',
        creator: 'Marcus Eduardo',
        title: merged_name
    });

    const output_path = path.resolve(process.cwd(), 'temp', `${merged_name}.pdf`);

    await merger.save(output_path);

    // const output = output_path;

    return output_path;
}

export { merge_files };