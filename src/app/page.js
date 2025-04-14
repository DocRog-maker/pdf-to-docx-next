'use client';
import { useState, useEffect, useRef } from 'react';
import { convert2 } from './actions';
export default function HomePage() {

  const viewer = useRef(null);
  const [wvInst, setWvInst] = useState(null);

  useEffect(() => {
    import('@pdftron/webviewer').then(() => {
      WebViewer(
        {
          path: '/lib/webviewer',
          licenseKey: '[Your license key]', // sign up to get a key at https://dev.apryse.com 
        },
        viewer.current,
      ).then((instance) => {
        // you can now call WebViewer APIs here... 
        setWvInst(instance);
      });
    })
  }, []);

  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files?.length) {
      const f = e.target.files[0];
      setFile(f);
      wvInst.UI.loadDocument(f);
    }
  };

  function base64ToBlob(base64) {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; ++i) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return new Blob([bytes]);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a file.");
    const formData = new FormData();
    formData.append("file", file);
    const res = await convert2(formData); // Call the server action 
    wvInst.UI.loadDocument(base64ToBlob(res), { filename: 'myfile.docx', enableOfficeEditing: true })
  };

  return (
    <div className="MyComponent">
      <div id='button-div'>
        <input id="file-select" type="file" onChange={handleFileChange} />
        <button onClick={handleUpload}>Convert to DOCX</button>
      </div>
      <div className="webviewer" ref={viewer} style={{ height: "85vh" }}></div>
    </div>
  )
}; 