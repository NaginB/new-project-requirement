import PrimaryButton from "./base/PrimaryButton"

function ConfirmDialog({ title, description, confirmLabel, onConfirm, onCancel }) {
  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="confirm-panel" onClick={e => e.stopPropagation()}>
        <div className="confirm-header">
          <div className="confirm-title">{title}</div>
          <button className="modal-close" onClick={onCancel}>
            ×
          </button>
        </div>
        {description ? <div className="confirm-description">{description}</div> : null}
        <div className="confirm-actions">
          <PrimaryButton label="Cancel" tone="neutral" onClick={onCancel} />
          <PrimaryButton label={confirmLabel} tone="danger" onClick={onConfirm} />
        </div>
      </div>
    </div>
  )
}

export default ConfirmDialog


