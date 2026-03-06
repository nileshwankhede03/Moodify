import { useEffect, useRef, useState } from 'react';
import { detect, init } from '../utils/utils.js';

export default function FaceExpression() {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const streamRef = useRef(null);

  const [expression, setExpression] = useState('Detecting...');

  useEffect(() => {
    init({landmarkerRef, videoRef, streamRef});

    return () => {

      if (landmarkerRef.current) {
        landmarkerRef.current.close();
      }

      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <div className="container">
      <div className="card">
        <video ref={videoRef} className="video" playsInline />
        <h2 className="expression">{expression}</h2>
        <button
          className="btn"
          onClick={() => {
            detect(landmarkerRef, videoRef, setExpression);
          }}
        >
          Detect Expression
        </button>
      </div>
    </div>
  );
}
