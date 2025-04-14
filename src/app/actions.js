"use server"
import { PDFNet } from '@pdftron/pdfnet-node';
import fs from 'fs'

export async function convert2(formData) {
    // Create a temporary filename - in this case we are using the time, but  
    // feel free to use an alternative method 
    const now = Date.now()
    const outputFileName = 'output' + String(now) + '.docx'

    // Get the file from the incoming formdata 
    const file = formData.get('file');

    // It's good practice to use runWithCleanUp, so while you could explicitly call PDFNet.Convert in the function 
    // that would not release the memory resources 
    await new Promise(async (resolve) => {
        async function main() {
            await PDFNet.addResourceSearchPath('./public/lib')
            // Create a PDFNet document object from a file 
            const mem = await file.arrayBuffer();
            const doc = await PDFNet.PDFDoc.createFromBuffer(mem);
            //There is no easy way to convert to word and not save it as a document 
            await PDFNet.Convert.toWord(doc, outputFileName);
        }

        PDFNet.runWithCleanup(main, '[Your license key]').catch(function (error) {
            console.log('Error: ' + JSON.stringify(error));
        }).then(function () {
        }).finally(resolve);
    })

    // Convert the save file into a base64 string 
    const base64Data = fs.readFileSync(outputFileName, { encoding: 'base64' });

    // Delete the output file (or keep them if you wish an archive) 
    fs.unlink(outputFileName, (err) => {
        if (err) {
            console.error(`Error removing file: ${err}`);
        }
    });

    return base64Data;
} 