import './MiBoton.css';

function MiBoton() {
  const descargarCV = () => {
    const urlPDF = '/cv_simple-Huancahuire.pdf';
    const enlace = document.createElement('a');
    enlace.href = urlPDF;
    enlace.download = 'CV-Huancahuire.pdf';
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
  };

  return (
    <button className="btn-descargar" onClick={descargarCV}>
      <i className="fas fa-download"></i>
      Descargar CV
    </button>
  );
}

export default MiBoton;
