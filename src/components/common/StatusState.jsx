import "../../css/components/common/StatusState.css";

export default function StatusState({ type, message, onRetry }) {
  return (
    <div className={`status-state status-${type}`}>
      <p>{message}</p>
      {type === "error" && onRetry ? (
        <button type="button" onClick={onRetry} className="status-retry-btn">
          Retry
        </button>
      ) : null}
    </div>
  );
}
