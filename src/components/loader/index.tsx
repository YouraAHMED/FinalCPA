import './loader.css';

// Loader component qui affiche une animation de chargement
const Loader = () => (
  <div className="lds-ellipsis">
    <div></div>
    <div></div>
    <div></div>
    <div></div>
  </div>
);

export default Loader;
