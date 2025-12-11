export default function ProgressBar({percentage}) {
        
    return (
    <div className="progress">
      <div
        className="progress-bar"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}