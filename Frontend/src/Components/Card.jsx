function Card() {
  return (
    <div className="row">
      <div className="col-sm-6">
        <div className="card">
          <div className="card-body">
            <h5 className="card-title">Más allá de la sintaxis</h5>
            <p className="card-text">
              El juego enseña este cambio de paradigma a través de una narrativa
              tangible.
            </p>
          </div>
        </div>
      </div>
      <div className="col-sm-6">
        <div className="card">
          <div className="card-body">
            <h5 className="card-title">Aprendizaje activo</h5>
            <p className="card-text">
              El juego ofrece un entorno de codificación integrado y estable,
              para que puedas enfocarte 100% en el aprendizaje.
            </p>
          </div>
        </div>
      </div>
      <div className="col-sm-6">
        <div className="card">
          <div className="card-body">
            <h5 className="card-title">La narración es la clave</h5>
            <p className="card-text">
              Resuelve un problema del mundo real en el restaurante de gatos,
              como encontrar "todos los ingredientes con menos de 10 unidades de
              stock".
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardBody() {}

export default Card;
