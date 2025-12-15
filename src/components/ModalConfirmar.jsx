import styled from "styled-components";

function ModalConfirmar({ mensaje, onConfirmar, onCancelar }) {
  return (
    <Overlay>
      <Modal>
        <p>{mensaje}</p>

        <Botones>
          <button className="cancelar" onClick={onCancelar}>
            Cancelar
          </button>
          <button className="confirmar" onClick={onConfirmar}>
            Confirmar
          </button>
        </Botones>
      </Modal>
    </Overlay>
  );
}

export default ModalConfirmar;

/* ===== estilos ===== */

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Modal = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 6px;
  width: 300px;
  text-align: center;
`;

const Botones = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;

  .cancelar {
    background: #ccc;
  }

  .confirmar {
    background: #d32f2f;
    color: white;
  }
`;
